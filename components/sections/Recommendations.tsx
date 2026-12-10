'use client';

import CarouselControls from '@/components/ui/CarouselControls';
import { recommendations, recommendationsSection } from '@/content/recommendations';
import { useCarousel } from '@/hooks/useCarousel';
import RecommendationCard from './RecommendationCard';
import Section from './Section';

const TRACK_ID = 'recommendations-track';

/** LinkedIn recommendations as a horizontal, swipeable carousel. */
export default function Recommendations() {
  const { ref, index, count, canPrev, canNext, prev, next } = useCarousel<HTMLUListElement>();

  return (
    <Section content={recommendationsSection} seed={21}>
      <div data-sketch="box">
        <ul
          id={TRACK_ID}
          ref={ref}
          tabIndex={0}
          aria-label="Recommendations, scroll sideways"
          aria-roledescription="carousel"
          className="scrollbar-none relative flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {recommendations.map((recommendation, i) => (
            <RecommendationCard
              key={recommendation.name}
              recommendation={recommendation}
              index={i}
              count={recommendations.length}
            />
          ))}
        </ul>
        <CarouselControls
          index={index}
          count={count}
          canPrev={canPrev}
          canNext={canNext}
          onPrev={prev}
          onNext={next}
          controls={TRACK_ID}
        />
      </div>
    </Section>
  );
}
