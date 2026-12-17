import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { aboutFacts } from "@/lib/data/about";
import { certifications, educationData } from "@/lib/data/education";
import { experienceData } from "@/lib/data/experience";
import { siteConfig } from "@/lib/data/site";
import { skillCategories } from "@/lib/data/skills";
import { workSystems } from "@/lib/data/work";
import { articles } from "@/lib/data/writing";

export const metadata: Metadata = {
  title: "For recruiters",
  description: `${siteConfig.jobTitle} with ${siteConfig.experience} of React, Next.js, TypeScript and Node. Experience, systems, skills and education on one page.`,
  alternates: { canonical: "/recruiters" },
};

const Section = ({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) => (
  <section className="grid gap-x-12 gap-y-6 border-t border-ink/10 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
    <div>
      <h2 className="title-2">{title}</h2>
      {note && <p className="mt-3 max-w-[32ch] text-ink-2">{note}</p>}
    </div>
    <div>{children}</div>
  </section>
);

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center gap-1.5 underline decoration-ink/25 underline-offset-4 transition-colors duration-150 hover:decoration-ink"
  >
    {children}
    <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 shrink-0" />
    <span className="sr-only">, opens in a new tab</span>
  </a>
);

export default function Recruiters() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="bg-night">
          <div className="wrap pb-16 pt-36 md:pb-20 md:pt-44">
            <h1 className="title-1 max-w-[20ch]">{siteConfig.jobTitle}, frontend first, {siteConfig.experience} in</h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-7 text-chalk-2">
              I own features from the interface to the deploy. Most of my work is role-based permissions, SCORM playback, exports that do not
              time out and dashboards that stay fast as the data grows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("A role for you")}`}
                className="flex h-12 items-center rounded-lg bg-chalk px-5 font-medium text-ink transition-colors duration-150 hover:bg-white"
              >
                Email me about a role
              </a>
              <a
                href={siteConfig.resumeUrl || siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center rounded-lg border border-chalk/10 bg-night-3 px-5 font-medium transition-colors duration-150 hover:bg-[#28333a]"
              >
                {siteConfig.resumeUrl ? "Download résumé" : "See my LinkedIn"}
              </a>
            </div>
          </div>
        </div>

        <div className="bg-paper text-ink">
          <div className="wrap pb-12">
            <dl className="grid gap-x-12 py-14 sm:grid-cols-2 md:py-20">
              {aboutFacts.map((fact) => (
                <div key={fact.k} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 border-b border-ink/10 py-4">
                  <dt className="text-ink-3">{fact.k}</dt>
                  <dd>{fact.v}</dd>
                </div>
              ))}
            </dl>

            <Section title="Experience">
              <ol className="space-y-12">
                {experienceData.map((role) => (
                  <li key={role.title}>
                    <h3 className="title-3 font-medium">{role.title}</h3>
                    <p className="mt-1 text-ink-3">
                      {role.subtitle}
                      <br />
                      {role.date}
                    </p>
                    <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 text-ink-2 marker:text-ink/30">
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="Systems in production" note="Employer products I contributed to from 2022 to 2026. Commit counts are my own.">
              <ul className="-mt-6">
                {workSystems.map((system) => (
                  <li key={system.name} className="border-b border-ink/10 py-6 last:border-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="title-3 font-medium">{system.name}</h3>
                      <p className="tabular-nums text-ink-3">{system.commits.toLocaleString("en-IN")} commits</p>
                    </div>
                    <p className="mt-2 max-w-[68ch] text-ink-2">{system.summary}</p>
                    <p className="mt-2 text-sm text-ink-3">{system.stack.join(", ")}</p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Skills">
              <dl className="space-y-6">
                {skillCategories.map((category) => (
                  <div key={category.title} className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_minmax(0,1fr)]">
                    <dt className="text-ink-3">{category.title}</dt>
                    <dd className="max-w-[60ch]">{category.skills.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Education and certificates">
              <ul className="space-y-6">
                {educationData.map((item) => (
                  <li key={item.degree}>
                    <h3 className="font-medium">{item.degree}</h3>
                    <p className="text-ink-2">{item.institution}</p>
                    <p className="text-ink-3">
                      {item.period}, {item.percentage}
                    </p>
                  </li>
                ))}
                {certifications.map((item) => (
                  <li key={item.credentialId}>
                    <Out href={item.url}>{item.name}</Out>
                    <p className="text-ink-3">
                      {item.issuer}, {item.issued}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Writing">
              <ul className="space-y-4">
                {articles.map((article) => (
                  <li key={article.url}>
                    <Out href={article.url}>{article.title}</Out>
                    <p className="text-ink-3">{article.date}</p>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
