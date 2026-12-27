import Image from "next/image";
import { PiDownloadSimple } from "react-icons/pi";
import { profile } from "@/data/portfolio";
import Section from "../ui/Section";
import HeroPhoto from "./HeroPhoto";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <Section
      id="home"
      className="shell grid min-h-[100dvh] items-center gap-14 pb-16 pt-32 md:grid-cols-[1.35fr_1fr] md:gap-10 lg:gap-16"
    >
      <div>
        <p className="enter flex items-center gap-3 text-xl text-muted lg:text-2xl">
          Hey, there
          <Image
            src="/hand-wave.svg"
            width={30}
            height={30}
            alt=""
            className="wave"
          />
        </p>

        <h1
          className="enter mt-4 font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em]"
          style={delay(60)}
        >
          I&apos;m <span className="text-sand">{profile.firstName}</span>, a{" "}
          {profile.role}
        </h1>

        <p
          className="enter mt-6 max-w-[36ch] text-xl leading-snug text-muted lg:text-2xl"
          style={delay(120)}
        >
          {profile.tagline}
        </p>

        <div
          className="enter mt-9 flex flex-wrap items-center gap-x-8 gap-y-5"
          style={delay(180)}
        >
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            data-blobity-radius="28"
            className="btn"
          >
            <PiDownloadSimple aria-hidden className="text-xl" />
            Download CV
          </a>
          <a href="#work" className="link py-2">
            View my work
          </a>
        </div>
      </div>

      <HeroPhoto />
    </Section>
  );
}
