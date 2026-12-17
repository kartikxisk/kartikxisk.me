"use client";
import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/data/site";
import { useBrief } from "./brief-context";
import { BriefLine } from "./brief-line";

const fields = [
  { id: "business", label: "What does the business do?", long: true },
  { id: "when", label: "When do you need it?" },
  { id: "budget", label: "Budget, if you have one" },
  { id: "name", label: "Your name" },
] as const;

type Answers = Record<(typeof fields)[number]["id"], string>;

const compose = (sentence: string, a: Answers) =>
  [
    "Hi Kartik,",
    `${sentence}.`,
    a.business.trim() && `The business: ${a.business.trim()}`,
    a.when.trim() && `When: ${a.when.trim()}`,
    a.budget.trim() && `Budget: ${a.budget.trim()}`,
    a.name.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");

const contact = "inline-flex min-h-11 items-center underline decoration-chalk/30 underline-offset-4 transition-colors duration-150 hover:decoration-chalk";

/**
 * The same city with every project lit and one tower still dark. The picture is placed
 * so that tower always sits at 76% 42%, whatever shape the box is.
 */
const NextTower = () => (
  <figure className="relative h-[26rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
    <Image src="/city/night-all.webp" alt="" fill sizes="(min-width: 64rem) 100vw, 250vw" className="object-cover object-[76%_42%]" />
    <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_80%,var(--color-night)_100%)] lg:bg-[linear-gradient(180deg,transparent_80%,var(--color-night)_100%),linear-gradient(90deg,var(--color-night)_0%,rgb(11_16_20/0.94)_34%,rgb(11_16_20/0.5)_46%,transparent_58%)]" />
    <span aria-hidden className="absolute left-[76%] top-[42%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
      <span className="whitespace-nowrap rounded-lg bg-lamp px-3 py-1.5 font-medium text-lamp-ink">Your project</span>
      <span className="h-16 w-0.5 bg-lamp" />
      <span className="size-3 rounded-[3px] bg-lamp ring-[3px] ring-night" />
    </span>
    <figcaption className="absolute bottom-4 right-5 text-sm text-chalk-2 md:right-10 lg:bottom-8 xl:right-16">
      Each lit building stands for something I have built
    </figcaption>
  </figure>
);

/** Writes the email for the visitor. Nothing is stored or sent from this page. */
export const BriefForm = () => {
  const { sentence, kind } = useBrief();
  const [answers, setAnswers] = useState<Answers>({ business: "", when: "", budget: "", name: "" });
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");

  const message = compose(sentence, answers);
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Brief: ${kind.label}`)}&body=${encodeURIComponent(message)}`;

  const whatsapp = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <section id="brief" aria-labelledby="brief-title" className="relative isolate flex flex-col overflow-hidden bg-night">
      <div className="wrap order-2 pb-16 pt-12 lg:order-none lg:py-28">
        <form className="max-w-xl" onSubmit={(event) => event.preventDefault()}>
          <h2 id="brief-title" className="text-lg font-normal leading-7 text-chalk-2 font-sans">
            Send me your brief
          </h2>
          <BriefLine className="sentence-small relative z-20 mt-4" />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {fields.map((field) => {
              const shared = {
                id: field.id,
                name: field.id,
                value: answers[field.id],
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setAnswers((a) => ({ ...a, [field.id]: e.target.value }));
                  setCopied("no");
                },
                className:
                  "mt-2 w-full rounded-lg border border-chalk/20 bg-night-2 px-4 text-chalk transition-colors duration-150 hover:border-chalk/35 focus:border-chalk focus:outline-none",
              };
              const long = "long" in field;
              return (
                <div key={field.id} className={long || field.id === "name" ? "sm:col-span-2" : undefined}>
                  <label htmlFor={field.id} className="text-chalk-2">
                    {field.label}
                  </label>
                  {long ? (
                    <textarea {...shared} rows={3} className={`${shared.className} block py-3`} />
                  ) : (
                    <input {...shared} type="text" autoComplete={field.id === "name" ? "name" : "off"} className={`${shared.className} h-12`} />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center rounded-lg bg-chalk px-5 font-medium text-ink transition-colors duration-150 hover:bg-white"
            >
              Send on WhatsApp
              <span className="sr-only">, opens in a new tab</span>
            </a>
            <a
              href={mailto}
              className="flex h-12 items-center rounded-lg border border-chalk/10 bg-night-3 px-5 font-medium transition-colors duration-150 hover:bg-[#28333a]"
            >
              Send by email
            </a>
            <button
              type="button"
              onClick={copy}
              className="h-12 text-chalk-2 underline sm:px-2 decoration-chalk/30 underline-offset-4 transition-colors duration-150 hover:text-chalk hover:decoration-chalk"
            >
              {copied === "yes" ? "Copied" : "Copy the text"}
            </button>
          </div>
          <p role="status" className="mt-3 min-h-6 text-sm text-chalk-2">
            {copied === "yes" && "Paste it into any message to me"}
            {copied === "failed" && `Your browser blocked copying. Write to ${siteConfig.email} instead`}
          </p>
        </form>

        <address className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-chalk/10 pt-8 not-italic lg:max-w-xl">
          <p>
            <span className="block text-chalk-2">Email</span>
            <a href={`mailto:${siteConfig.email}`} className={contact}>
              {siteConfig.email}
            </a>
          </p>
          <p>
            <span className="block text-chalk-2">Phone and WhatsApp</span>
            <a href={`tel:${siteConfig.phoneRaw}`} className={contact}>
              {siteConfig.phone}
            </a>
          </p>
        </address>
      </div>

      <NextTower />
    </section>
  );
};
