"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { City, CityView } from "./engine";

const PAGE: [number, number, number] = [11 / 255, 16 / 255, 20 / 255];

interface Props {
  view: CityView;
  /** The element the lit building should sit under. */
  anchorRef: React.RefObject<HTMLElement | null>;
}

/**
 * The live city, faded in over a still picture once it is ready. If WebGL2 is missing,
 * the visitor is saving data, or the download fails, the still picture simply stays.
 */
export const CityCanvas = ({ view, anchorRef }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cityRef = useRef<City | null>(null);
  const viewRef = useRef(view);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    viewRef.current = view;
    cityRef.current?.show(view, !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [view]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!canvas || connection?.saveData) return;

    const abort = new AbortController();
    const place = () => {
      const box = canvas.getBoundingClientRect();
      const pin = anchorRef.current?.getBoundingClientRect();
      if (!pin || !box.width || !box.height) return;
      cityRef.current?.resize();
      cityRef.current?.setAnchor((pin.left + pin.width / 2 - box.left) / box.width, (pin.top + pin.height / 2 - box.top) / box.height);
    };
    const observer = new ResizeObserver(place);

    const start = async () => {
      try {
        const { createCity } = await import("./engine");
        const city = await createCity(canvas, "/city/delhi.bin", PAGE, abort.signal);
        if (!city || abort.signal.aborted) return;
        cityRef.current = city;
        city.show(viewRef.current, false);
        place();
        observer.observe(canvas);
        setReady(true);
      } catch {
        // The still picture is already on screen, so there is nothing to recover.
      }
    };
    const timer = window.setTimeout(start, 200);

    return () => {
      window.clearTimeout(timer);
      abort.abort();
      observer.disconnect();
      cityRef.current?.destroy();
      cityRef.current = null;
    };
  }, [anchorRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("absolute inset-0 size-full transition-opacity duration-500 ease-settle", ready ? "opacity-100" : "opacity-0")}
    />
  );
};
