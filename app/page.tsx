/* eslint react/no-array-index-key: 0 */
"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { generatePromotionPlan, AgentInput, AgentResponse } from "@/lib/agent";
import { PromotionCard } from "@/components/promotion-card";

type FormState = {
  occasion: string;
  preferredCuisine: string;
  budget: "budget" | "mid" | "premium" | "any";
  vibe: string;
  partySize: string;
  day: string;
  specialNotes: string;
};

const DEFAULT_FORM: FormState = {
  occasion: "",
  preferredCuisine: "",
  budget: "any",
  vibe: "",
  partySize: "",
  day: "",
  specialNotes: ""
};

const parsePartySize = (value: string) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const Page = () => {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [plan, setPlan] = useState<AgentResponse | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (key: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setForm((prev) => ({
        ...prev,
        [key]: value
      }));
  };

  const handleBudgetChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setForm((prev) => ({
      ...prev,
      budget: value as FormState["budget"]
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    const payload: AgentInput = {
      occasion: form.occasion,
      preferredCuisine: form.preferredCuisine,
      budget: form.budget,
      vibe: form.vibe,
      partySize: parsePartySize(form.partySize),
      day: form.day,
      specialNotes: form.specialNotes
    };

    const response = generatePromotionPlan(payload);
    setPlan(response);
  };

  const showEmptyState = useMemo(() => submitted && !plan, [plan, submitted]);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-4 pb-20 pt-16 sm:px-8">
      <header className="space-y-4 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
          <span>PromoPulse Agent</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Restaurant Intel</span>
        </div>
        <h1 className="text-balance text-4xl font-semibold leading-tight text-white md:text-5xl">
          Curate the restaurant promos that actually fit your night.
        </h1>
        <p className="mx-auto max-w-2xl text-balance text-lg text-slate-300">
          Feed the agent a quick briefing. It blends trends, promo mechanics, and vibe matching to surface a lineup you can act on right now.
        </p>
      </header>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
        <form
          className="sticky top-8 space-y-6 rounded-3xl border border-slate-800/60 bg-slate-900/60 p-8 shadow-[0_0_50px_rgba(15,23,42,0.45)] backdrop-blur"
          onSubmit={handleSubmit}
        >
          <div className="space-y-1">
            <label htmlFor="occasion" className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
              Occasion Blueprint
            </label>
            <input
              id="occasion"
              name="occasion"
              placeholder="Example: Birthday dinner with two close friends"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
              value={form.occasion}
              onChange={handleChange("occasion")}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor="cuisine" className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
                Preferred Cuisine
              </label>
              <input
                id="cuisine"
                name="cuisine"
                placeholder="Mediterranean, sushi, chef's counter..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                value={form.preferredCuisine}
                onChange={handleChange("preferredCuisine")}
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="day" className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
                Timing
              </label>
              <input
                id="day"
                name="day"
                placeholder="Friday night, Saturday brunch, tonight..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                value={form.day}
                onChange={handleChange("day")}
              />
            </div>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
              Budget Signal
            </legend>
            <div className="grid gap-2 sm:grid-cols-4">
              {(["budget", "mid", "premium", "any"] as const).map((value) => (
                <label
                  key={value}
                  className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.3em] transition ${
                    form.budget === value
                      ? "border-emerald-400 bg-emerald-500/10 text-emerald-200"
                      : "border-slate-700 bg-slate-900 text-slate-300 hover:border-emerald-500/40"
                  }`}
                >
                  <input
                    type="radio"
                    className="sr-only"
                    name="budget"
                    value={value}
                    checked={form.budget === value}
                    onChange={handleBudgetChange}
                  />
                  {value === "budget" && "$"}
                  {value === "mid" && "$$"}
                  {value === "premium" && "$$$"}
                  {value === "any" && "Wild Card"}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="space-y-1">
            <label htmlFor="vibe" className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
              Vibe Keywords
            </label>
            <input
              id="vibe"
              name="vibe"
              placeholder="Live music, patio, late-night, chef's table..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
              value={form.vibe}
              onChange={handleChange("vibe")}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor="partySize" className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
                Party Size
              </label>
              <input
                id="partySize"
                name="partySize"
                placeholder="e.g., 4"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                value={form.partySize}
                onChange={handleChange("partySize")}
                inputMode="numeric"
                pattern="[0-9]*"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="specialNotes" className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/70">
                Edge Cases
              </label>
              <input
                id="specialNotes"
                name="specialNotes"
                placeholder="Gluten-free, dancing, quiet corner..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                value={form.specialNotes}
                onChange={handleChange("specialNotes")}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-950 transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/50"
          >
            Spin Up Recommendations
          </button>
        </form>

        <section className="space-y-6">
          {plan ? (
            <div className="space-y-8">
              <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 shadow-[0_0_40px_rgba(16,185,129,0.35)]">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-200/80">
                  Agent Signal
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-emerald-100">
                  {plan.headline}
                </h2>
                <p className="mt-3 text-base text-emerald-50/90">{plan.rationale}</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {plan.picks.map((recommendation, index) => (
                  <PromotionCard key={recommendation.promotion.id} recommendation={recommendation} index={index} />
                ))}
              </div>

              <div className="rounded-3xl border border-slate-800/60 bg-slate-900/60 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                  Next Moves
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {plan.followUp.map((item, index) => (
                    <li key={`${item}-${index}`} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {showEmptyState ? (
            <div className="rounded-3xl border border-slate-800/60 bg-slate-900/40 p-8 text-center text-slate-300">
              <p className="text-lg font-semibold text-slate-200">
                I&apos;ll curate promos once you feed me a little more detail.
              </p>
            </div>
          ) : null}

          {!submitted && !plan ? (
            <div className="rounded-3xl border border-slate-800/60 bg-slate-900/40 p-8 text-slate-300">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Live Intel Flash</p>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-300">
                <li>
                  - Highlight your vibe keywords - rooftop, live music, chef&apos;s counter - so the agent can match promo energy.
                </li>
                <li>
                  - Budget signals help balance luxe tasting menus versus high-ROI happy hours.
                </li>
                <li>- Add edge cases like dietary needs or entertainment requests for sharper matches.</li>
              </ul>
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
};

export default Page;
