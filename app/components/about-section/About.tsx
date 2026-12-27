import { PiArrowUpRight } from "react-icons/pi";
import { SiCodechef, SiCodeforces, SiLeetcode } from "react-icons/si";
import {
  about,
  achievements,
  codingProfiles,
  education,
  profile,
  skills,
} from "@/data/portfolio";
import Section from "../ui/Section";

const icons = {
  LeetCode: SiLeetcode,
  CodeChef: SiCodechef,
  Codeforces: SiCodeforces,
};

export default function About() {
  return (
    <Section id="about" className="shell pt-28 md:pt-40">
      <h2 className="section-title">About & skills</h2>

      <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="flex max-w-[62ch] flex-col gap-6 text-xl leading-relaxed md:text-[1.375rem]">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Want to learn more? Here&apos;s{" "}
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              my résumé
            </a>
            .
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {codingProfiles.map(({ site, note, href }) => {
            const Icon = icons[site];
            return (
              <li key={site}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-blobity-radius="24"
                  className="flex items-center gap-5 rounded-card bg-surface p-5 transition-colors duration-150 hover:bg-raised"
                >
                  <Icon aria-hidden className="shrink-0 text-3xl text-sand" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold">{site}</span>
                    <span className="block text-muted">{note}</span>
                  </span>
                  <PiArrowUpRight
                    aria-hidden
                    className="shrink-0 text-xl text-muted"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <dl className="mt-16 grid gap-x-10 gap-y-10 border-t border-line pt-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt className="font-display text-xl font-bold tracking-[-0.02em]">
              {group}
            </dt>
            <dd className="mt-3 text-lg leading-relaxed text-muted">
              {items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-6 md:mt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
        <div className="rounded-card bg-surface p-6 sm:p-9">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
            Achievements
          </h3>
          <ul className="mt-6 flex flex-col gap-6">
            {achievements.map(({ title, result }) => (
              <li key={title}>
                <p className="text-lg font-semibold">{title}</p>
                <p className="mt-1 text-lg text-muted">{result}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-card bg-surface p-6 sm:p-9">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
            Education
          </h3>
          <p className="mt-6 text-lg font-semibold">{education.school}</p>
          <p className="mt-1 text-lg text-muted">{education.degree}</p>
          <p className="mt-4 tabular-nums text-muted">{education.years}</p>
          <p className="tabular-nums text-muted">{education.grade}</p>
        </div>
      </div>
    </Section>
  );
}
