import Link from "next/link";
import { siteConfig } from "@/lib/data/site";

const links = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "Medium", href: siteConfig.medium },
];

export const Footer = () => (
  <footer className="bg-night text-chalk-3">
    <div className="wrap flex flex-col gap-4 border-t border-chalk/10 py-8 text-sm md:flex-row md:items-center md:justify-between">
      <p>
        {siteConfig.name}, {siteConfig.location}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-chalk">
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <Link href="/recruiters" className="transition-colors duration-150 hover:text-chalk">
            For recruiters
          </Link>
        </li>
      </ul>
    </div>
  </footer>
);
