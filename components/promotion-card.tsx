import { PromotionRecommendation } from "@/lib/agent";

type PromotionCardProps = {
  recommendation: PromotionRecommendation;
  index: number;
};

export const PromotionCard = ({ recommendation, index }: PromotionCardProps) => {
  const { promotion, score, reasons } = recommendation;

  return (
    <article className="rounded-3xl border border-slate-800/50 bg-slate-900/60 p-6 shadow-[0_0_40px_rgba(15,23,42,0.35)] backdrop-blur">
      <div className="flex items-baseline justify-between gap-3">
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300/70">
          Pick #{index + 1}
        </span>
        <span className="text-xs font-semibold text-emerald-300/90">
          Match score {(score * 100).toFixed(0)}%
        </span>
      </div>
      <h3 className="mt-4 text-2xl font-semibold text-white">{promotion.name}</h3>
      <p className="text-sm uppercase tracking-[0.25em] text-emerald-200/80">
        {promotion.cuisine} · {promotion.location}
      </p>
      <p className="mt-3 text-base leading-relaxed text-slate-200">{promotion.description}</p>
      <div className="mt-5 grid gap-2 text-sm text-slate-300">
        <div>
          <span className="font-semibold text-emerald-300">Promo</span>{" "}
          {promotion.discount}
        </div>
        <div>
          <span className="font-semibold text-emerald-300">Highlight</span>{" "}
          {promotion.highlight}
        </div>
        <div>
          <span className="font-semibold text-emerald-300">Perks</span>{" "}
          {promotion.perks.join(" · ")}
        </div>
      </div>
      {reasons.length ? (
        <ul className="mt-5 list-inside space-y-2 text-sm text-slate-400">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        {promotion.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-wide text-emerald-200/90"
          >
            {tag.replace(/-/g, " ")}
          </span>
        ))}
      </div>
    </article>
  );
};
