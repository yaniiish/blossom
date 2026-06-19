import { ReviewSlider } from "@/components/ui/ReviewSlider";
import { FloralDivider } from "@/components/ui/Flower";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="bg-off-white py-16 sm:py-20">
      <div className="container-blossom">
        <Reveal>
          <div className="text-center">
            <p
              id="reviews-title"
              className="font-body text-sm font-medium uppercase tracking-[0.2em] text-ink-soft"
            >
              Ils parlent de nous
            </p>
            <p className="mt-2 font-display text-lg text-pine">
              {site.google.rating} sur 5{" "}
              <span aria-hidden="true" className="text-mustard">
                ★
              </span>{" "}
              <span className="text-ink-soft">
                ({site.google.reviewsCount} avis Google)
              </span>
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <ReviewSlider />
        </div>

        <FloralDivider className="mt-14" />
      </div>
    </section>
  );
}
