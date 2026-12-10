import ExternalLink from '@/components/ui/ExternalLink';
import { RECOMMENDATIONS_URL } from '@/content/recommendations';
import type { RecommendationCardProps } from '@/types';

/**
 * One recommendation. All cards share the same height; long texts fade out and the full
 * recommendation can be read on LinkedIn.
 */
export default function RecommendationCard({
  recommendation,
  index,
  count,
}: RecommendationCardProps) {
  const { name, url, headline, date, relation, text } = recommendation;
  return (
    <li
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}`}
      className="card flex h-[23rem] w-[88%] shrink-0 snap-start flex-col p-6 sm:h-[21rem] sm:p-7 md:w-[62%] lg:w-[46%]"
    >
      <header className="shrink-0 border-b border-line pb-4">
        <ExternalLink
          href={url}
          aria-label={`${name} on LinkedIn`}
          className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight transition-colors hover:text-accent sm:text-xl"
        >
          {name} <span aria-hidden="true">↗</span>
        </ExternalLink>
        <p className="mt-1 truncate text-sm text-muted">{headline}</p>
        <p className="mt-2 font-mono text-xs text-accent">
          {date} · {relation}
        </p>
      </header>

      {/* the last lines fade out, the full text is on LinkedIn */}
      <blockquote className="mt-4 min-h-0 flex-1 space-y-3 overflow-hidden text-[15px] leading-relaxed text-fg/85 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        {text.map(paragraph => (
          <p key={paragraph} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </blockquote>

      <div className="mt-3 flex shrink-0 items-end justify-between gap-4">
        <ExternalLink
          href={RECOMMENDATIONS_URL}
          className="font-mono text-xs tracking-[0.15em] text-fg uppercase underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
        >
          Read on LinkedIn <span aria-hidden="true">↗</span>
        </ExternalLink>
        <span
          aria-hidden="true"
          className="h-6 text-6xl leading-[0.75] font-semibold text-accent"
        >
          ”
        </span>
      </div>
    </li>
  );
}
