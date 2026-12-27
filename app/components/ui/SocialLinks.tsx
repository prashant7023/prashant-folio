import type { SVGProps } from "react";
import { PiGithubLogo, PiXLogo } from "react-icons/pi";
import { profile } from "@/data/portfolio";

/** hugeicons:linkedin-01 */
function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" {...props}>
      <path d="M7 10v7m4-4v4m0-4a3 3 0 1 1 6 0v4m-6-4v-3M7.125 6.75H7m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0" />
      <path d="M3 12c0-4.243 0-6.364 1.318-7.682S7.758 3 12 3s6.364 0 7.682 1.318S21 7.758 21 12s0 6.364-1.318 7.682S16.242 21 12 21s-6.364 0-7.682-1.318S3 16.242 3 12" />
    </svg>
  );
}

/** akar-icons:receipt */
function ResumeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" {...props}>
      <path d="M19 21H7a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v13c0 1.657.343 3 2 3" />
      <path d="M21 10a2 2 0 0 0-2-2h-2v10.5c0 1.38.62 2.5 2 2.5s2-1.12 2-2.5z" />
      <path d="M13 11H7m6-4H7m3 8H7" />
    </svg>
  );
}

const links = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, Icon: PiGithubLogo },
  { label: "X", href: profile.x, Icon: PiXLogo },
  { label: "Résumé", href: profile.resume, Icon: ResumeIcon },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            data-blobity-radius="22"
            className="flex size-11 items-center justify-center rounded-full text-[22px] text-fg transition-colors duration-150 hover:text-sand"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
