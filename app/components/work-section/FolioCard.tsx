import Image from "next/image";
import { PiArrowUpRight, PiGithubLogo } from "react-icons/pi";
import type { Project } from "@/data/portfolio";

export default function FolioCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const { title, about, stack, img, output, liveLink, gitLink } = project;

  return (
    <article
      className={`reveal group flex flex-col overflow-hidden rounded-card bg-surface ${
        featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.6fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative aspect-[16/9] overflow-hidden bg-raised ${
          featured ? "lg:my-6 lg:ml-6 lg:aspect-video lg:self-center lg:rounded-xl" : ""
        }`}
      >
        {img && (
          <Image
            src={img}
            alt={`Screenshot of ${title}`}
            fill
            sizes={
              featured
                ? "(min-width: 1160px) 680px, (min-width: 1024px) 60vw, 92vw"
                : "(min-width: 1160px) 540px, (min-width: 768px) 46vw, 92vw"
            }
            className="object-cover object-left-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        )}
        {!img && output && (
          <pre
            aria-label={`Sample output from ${title}`}
            className="h-full overflow-hidden p-5 font-mono text-[11px] leading-[1.45] text-sand sm:p-6 sm:text-[13px] md:text-[11px] lg:text-[13px]"
          >
            {output}
          </pre>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col p-6 sm:p-7 ${
          featured ? "lg:justify-center lg:p-9" : ""
        }`}
      >
        <h3
          className={`font-display font-bold leading-tight tracking-[-0.02em] ${
            featured ? "text-2xl sm:text-3xl" : "text-2xl"
          }`}
        >
          {title}
        </h3>
        <p className="mt-3 text-lg leading-relaxed text-muted">{about}</p>
        <ul
          aria-label="Built with"
          className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-medium text-fg"
        >
          {stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {(liveLink || gitLink) && (
          <div
            className={`flex flex-wrap gap-x-7 gap-y-2 pt-6 ${
              featured ? "" : "mt-auto"
            }`}
          >
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title} (opens in a new tab)`}
                className="link inline-flex items-center gap-1.5 py-2"
              >
                Visit site
                <PiArrowUpRight aria-hidden className="text-lg" />
              </a>
            )}
            {gitLink && (
              <a
                href={gitLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View code for ${title} (opens in a new tab)`}
                className="link inline-flex items-center gap-1.5 py-2"
              >
                View code
                <PiGithubLogo aria-hidden className="text-lg" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
