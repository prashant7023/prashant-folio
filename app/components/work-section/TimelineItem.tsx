import Image from "next/image";
import type { Job } from "@/data/portfolio";

export default function TimelineItem({ job }: { job: Job }) {
  return (
    <li className="relative grid gap-x-10 gap-y-4 pl-20 md:grid-cols-[1fr_1.4fr] md:pl-24">
      <Image
        src={job.logo}
        width={56}
        height={56}
        alt=""
        className="absolute left-0 top-0 size-14 rounded-xl bg-white object-contain outline outline-8 outline-ink"
      />
      <div>
        <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em]">
          {job.title}
        </h3>
        <p className="mt-2 text-lg font-semibold">{job.company}</p>
        <p className="text-muted">{job.type}</p>
        <p className="mt-1 tabular-nums text-muted">{job.duration}</p>
      </div>
      <ul className="flex max-w-[60ch] list-disc flex-col gap-3 pl-5 text-lg leading-relaxed text-muted marker:text-sand">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  );
}
