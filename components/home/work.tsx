import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { otherWork, projectById, projects, type Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const OutLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-150 hover:decoration-ink"
  >
    {children}
    <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4" />
    <span className="sr-only">, opens in a new tab</span>
  </a>
);

const Entry = ({ project, sizes, beside = false, className }: { project: Project; sizes: string; beside?: boolean; className?: string }) => {
  const { image } = project;
  return (
    <article
      id={project.id}
      className={cn("scroll-mt-8", beside && "lg:grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-end lg:gap-12", className)}
    >
      {image && (
        <figure>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            className="w-full rounded-xl border border-ink/10"
          />
          {project.imageNote && <figcaption className="mt-3 text-sm leading-5 text-ink-3">{project.imageNote}</figcaption>}
        </figure>
      )}
      <div className={cn("mt-6", beside && "lg:mt-0")}>
        <p className="text-ink-3">
          <span className="font-medium text-ink">{project.name}</span>, {project.line.charAt(0).toLowerCase() + project.line.slice(1)}
        </p>
        <h3 className="title-2 mt-2">{project.title}</h3>
        <p className="mt-3 max-w-[60ch] text-ink-2">{project.story}</p>
        <p className="mt-3 text-sm text-ink-3">Built with {project.stack.join(", ")}</p>
        <div className="mt-1 flex gap-6">
          {project.url && <OutLink href={project.url}>Visit {host(project.url)}</OutLink>}
          {project.source && <OutLink href={project.source}>Read the code</OutLink>}
        </div>
      </div>
    </article>
  );
};

const half = "(min-width: 1024px) 50vw, 92vw";

export const Work = () => (
  <section id="work" aria-labelledby="work-title" className="bg-paper text-ink">
    <div className="wrap py-20 md:py-32">
      <h2 id="work-title" className="title-1 max-w-[16ch]">
        What I have built for businesses
      </h2>

      <Entry project={projectById.crysta} beside sizes="(min-width: 1024px) 64vw, 92vw" className="mt-12 md:mt-16" />

      <div className="mt-20 grid gap-x-12 gap-y-20 md:mt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-y-28">
        <Entry project={projectById.vedang} sizes={half} />
        <Entry project={projectById.lastclicks} sizes={half} />
      </div>
      <div className="mt-20 grid gap-x-12 gap-y-20 md:mt-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Entry project={projectById.vmd} sizes={half} />
        <Entry project={projectById.evaluation} sizes={half} />
      </div>
      <div className="mt-20 grid gap-x-12 gap-y-20 md:mt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Entry project={projectById.tkexcel} sizes={half} />
        <Entry project={projectById.sudoedits} sizes={half} />
      </div>

      <ul className="mt-20 border-t border-ink/10 md:mt-28">
        {otherWork.map((item) => (
          <li key={item.name} className="flex min-h-16 flex-wrap items-center gap-x-6 border-b border-ink/10 py-2 md:grid md:grid-cols-[14rem_1fr_auto]">
            <span className="font-medium">{item.name}</span>
            <span className="order-last w-full text-ink-2 md:order-none md:w-auto">{item.line}</span>
            {item.url && <OutLink href={item.url}>Visit</OutLink>}
          </li>
        ))}
      </ul>
    </div>

    <div className="bg-paper-3">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className="title-1 max-w-[13ch]">Four years building software people learn on</h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-7 text-ink-2">
            In my day job I build cybersecurity learning products: a suite for individual learners, security training for companies and
            learning platforms for colleges. They belong to my employer, so I describe them instead of showing them.
          </p>
        </div>
        <div className="border-t border-ink/15">
          {projects
            .filter((p) => p.group === "employer")
            .map((p) => (
              <article key={p.id} id={p.id} className="scroll-mt-8 border-b border-ink/15 py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="title-3 font-medium">{p.name}</h3>
                  {p.url && (
                    <span className="-my-3">
                      <OutLink href={p.url}>Visit {host(p.url)}</OutLink>
                    </span>
                  )}
                </div>
                <p className="text-ink-3">{p.line}</p>
                <p className="mt-3 max-w-[60ch] text-ink-2">{p.story}</p>
              </article>
            ))}
        </div>
      </div>
    </div>

    <div className="wrap py-20 md:py-32">
      <h2 className="title-1 max-w-[14ch]">Two products of my own</h2>
      <div className="mt-12 grid gap-x-12 gap-y-20 md:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Entry project={projectById.delhiverse} sizes={half} />
        <Entry project={projectById.groupsgyani} sizes={half} />
      </div>
    </div>
  </section>
);
