import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/business';

export const Reviews: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#0E1013] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Customer Feedback
            </p>
            <h2
              id="reviews-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              WHAT OUR CUSTOMERS SAY
            </h2>

            {/* Rating Summary */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px]">
              <span className="inline-flex items-center gap-1" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIndex) => (
                  <Star
                    key={starIndex}
                    className="h-4 w-4 fill-[#FF6A00] text-[#FF6A00]"
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span className="tabular-nums font-semibold text-[#F5F5F5]">
                {BUSINESS.rating} Google Rating
              </span>
              <span aria-hidden="true" className="text-[#BFC3C7]/45">
                |
              </span>
              <span className="tabular-nums text-[#BFC3C7]">
                {BUSINESS.reviewCount} Reviews
              </span>
            </div>
          </div>

          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-button inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#BFC3C7]/30 px-6 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32] whitespace-nowrap self-start md:self-auto"
          >
            <span>VIEW GOOGLE REVIEWS</span>
            <ExternalLink className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Exact Supplied Review Excerpts */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-sm border border-[#BFC3C7]/14 bg-[#121519] p-7"
            >
              <div>
                <div className="mb-4 flex items-center gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star
                      key={s}
                      className="h-3.5 w-3.5 fill-[#FF6A00] text-[#FF6A00]"
                    />
                  ))}
                </div>
                <blockquote className="text-[16px] leading-[1.65] text-[#F5F5F5]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-[#BFC3C7]/12 pt-4 text-[12px] tracking-[0.08em] text-[#BFC3C7] uppercase">
                {review.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
