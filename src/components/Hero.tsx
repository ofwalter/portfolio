import { profile, site } from "@/content";
import { LinkArrow } from "./ArrowUpRight";
import { SmartLink } from "./SmartLink";

export function Hero() {
  const links = [
    { label: site.quickLinks.resume, href: profile.links.resume },
    { label: site.quickLinks.github, href: profile.links.github },
    { label: site.quickLinks.linkedin, href: profile.links.linkedin },
    { label: site.quickLinks.contact, href: profile.email && "/#contact" },
  ].filter((link) => link.href);

  return (
    <section className="flex flex-col gap-x-12 gap-y-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="font-serif text-5xl leading-none text-accent sm:text-7xl">{profile.name}</h1>
        <p className="mt-5 text-[19px] leading-snug font-medium text-heading">{profile.role}</p>
      </div>
      <ul className="flex flex-wrap gap-x-6 font-mono text-sm lg:-mb-2.5 lg:shrink-0">
        {links.map(({ label, href }) => (
          <li key={label}>
            <SmartLink href={href} className="text-link inline-flex min-h-11 items-center gap-2">
              <LinkArrow href={href} />
              {label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
