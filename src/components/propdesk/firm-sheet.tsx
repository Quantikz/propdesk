import { useEffect, useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { FirmLogo } from "@/components/propdesk/firm-logo";
import { RuleCard } from "@/components/propdesk/rule-card";
import { catalogOverlay } from "@/lib/propdesk/catalog-cache";
import { getFirm, hasFirm } from "@/lib/propdesk/engine";
import { explainFirm, type RuleTopic } from "@/lib/propdesk/explain";
import { faqItems } from "@/lib/propdesk/faq";
import { firstPayout, plansFor, rulesAsOf } from "@/lib/propdesk/plans";
import { stamp } from "@/lib/propdesk/payouts";
import { useDeskStore } from "@/lib/propdesk/store";
import { firmValue } from "@/lib/propdesk/value";
import { getLiveRuleStamp, type LiveRuleStamp } from "@/lib/propdesk/live-rules";
import { cn } from "@/lib/utils";

const TABS: { id: RuleTopic | "faq" | "sheet"; label: string }[] = [
  { id: "sheet", label: "Overview" },
  { id: "rules", label: "Rules" },
  { id: "breaches", label: "Breaches" },
  { id: "payouts", label: "Payouts" },
  { id: "restrictions", label: "Trading restrictions" },
  { id: "faq", label: "FAQ" },
];

export function FirmSheet() {
  const params = useParams({ strict: false }) as { firmId?: string };
  if (params.firmId && !hasFirm(params.firmId)) return <FirmMissing loading={!catalogOverlay()} />;
  return <FirmSheetBody />;
}

function FirmMissing({ loading }: { loading: boolean }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 desk:px-8">
        {loading ? (
          <p className="text-sm text-muted">Loading firm…</p>
        ) : (
          <>
            <p className="font-display text-[11px] tracking-[0.14em] text-dim uppercase">Firm sheet</p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">Firm not found</h1>
            <p className="mt-2 text-sm text-muted">PropDesk doesn't cover this firm yet.</p>
            <Link to="/firms" className="mt-4 inline-block text-sm font-semibold underline">
              See all firms
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

function FirmSheetBody() {
  const params = useParams({ strict: false }) as { firmId?: string };
  const storeFirm = useDeskStore((s) => s.firmId);
  const setFirm = useDeskStore((s) => s.setFirm);
  const id = params.firmId || storeFirm;
  const firm = getFirm(id);
  const plans = plansFor(firm.id);
  const fp = firstPayout(firm.id);
  const value = firmValue(firm.id);
  const rulesAt = stamp(rulesAsOf(firm.id));
  const explained = explainFirm(firm.id);
  const faqs = faqItems(firm.id);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("sheet");
  const [live, setLive] = useState<LiveRuleStamp | null>(null);

  useEffect(() => {
    let on = true;
    setLive(null);
    void getLiveRuleStamp({ data: { firmId: firm.id } }).then((stamp) => {
      if (on) setLive(stamp);
    });
    return () => {
      on = false;
    };
  }, [firm.id]);

  useEffect(() => {
    if (params.firmId && hasFirm(params.firmId) && params.firmId !== storeFirm) setFirm(params.firmId);
  }, [params.firmId, storeFirm, setFirm]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div className="mx-auto w-full max-w-3xl px-4 py-5 desk:px-8 desk:py-7">
        <div className="flex items-center gap-3">
          <FirmLogo firm={firm} size={36} />
          <div>
            <p className="font-display text-[11px] tracking-[0.14em] text-dim uppercase">Firm sheet</p>
            <h1 className="font-display text-3xl font-bold tracking-tight">{firm.name}</h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-muted">Understand the rules before you trade.</p>
        <p className="mt-1 text-sm text-muted">{firm.notes}</p>
        <p className="mt-1 text-xs text-dim">Last verified {rulesAt}. Confirm checkout and the live terms.</p>
        <div className="mt-4 flex gap-1 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 font-display text-sm font-semibold",
                tab === t.id ? "bg-paper text-ink" : "text-muted hover:bg-hover hover:text-fg",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === "sheet" ? (
          <>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/desk" onClick={() => setFirm(firm.id)} className="inline-flex h-10 items-center rounded-md bg-paper px-4 font-display text-sm font-semibold text-ink">Ask this book</Link>
              <button type="button" onClick={() => setTab("rules")} className="inline-flex h-10 items-center rounded-md border border-line px-4 font-display text-sm font-semibold">Explain this rule</button>
              <Link to="/compare" className="inline-flex h-10 items-center rounded-md border border-line px-4 font-display text-sm font-semibold">Compare</Link>
              <a href={value.terms} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-md border border-line px-4 font-display text-sm font-semibold">Official terms</a>
            </div>
            <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ["Drawdown", firm.drawdown],
                ["Split", firm.profitSplit],
                ["Payout cycle", firm.payoutCycle],
                ["Fee", value.fee],
                ["Reset", value.reset],
                ["Time to funded", value.timeToFunded],
                ["Platforms", firm.platforms.join(", ")],
                ["News", firm.news],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md border border-line bg-elev px-3 py-3">
                  <dt className="font-display text-[11px] tracking-[0.12em] text-dim uppercase">{k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-8 font-display text-xl font-bold tracking-tight">Plans</h2>
            <p className="mt-1 text-xs text-dim">
              Desk notes stay labeled. Live lines are pulled from the official page and stamped.
              PropDesk does not rank firms.
            </p>
            {live ? (
              <div className="mt-3 rounded-md border border-line bg-elev px-3 py-3">
                <p className="font-display text-[11px] tracking-[0.12em] text-dim uppercase">
                  Official page · {stamp(live.checkedAt)}
                </p>
                {live.lines.length ? (
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {live.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    No target, daily, or day-count line parsed on this fetch. Desk notes below are not live numbers.
                  </p>
                )}
                <a href={live.source} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-muted underline-offset-2 hover:underline">
                  Source
                </a>
              </div>
            ) : (
              <p className="mt-3 text-xs text-dim">Checking the official page…</p>
            )}
            <div className="mt-3 grid gap-2">
              {plans.map((p) => (
                <div key={p.name} className="rounded-md border border-line bg-elev px-3 py-3">
                  <p className="font-display font-semibold tracking-tight">{p.name} <span className="text-xs font-normal text-dim">({p.kind})</span></p>
                  <p className="mt-1 text-sm text-muted">Desk note — target {p.target}. Daily {p.daily}. Max {p.max}.</p>
                  <p className="mt-1 text-xs text-dim">{p.note}</p>
                </div>
              ))}
            </div>
            <h2 className="mt-8 font-display text-xl font-bold tracking-tight">Challenge and funded</h2>
            <p className="mt-1 text-xs text-dim">These are not the same. A pass does not keep the challenge rules.</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-md border border-line bg-elev px-3 py-3">
                <p className="font-display text-[11px] tracking-[0.12em] text-dim uppercase">Challenge</p>
                <p className="mt-1 text-sm text-muted">{plans.map((p) => `${p.name}: target ${p.target}, daily ${p.daily}, max ${p.max}`).join(" ") || "See the official page."}</p>
              </div>
              <div className="rounded-md border border-line bg-elev px-3 py-3">
                <p className="font-display text-[11px] tracking-[0.12em] text-dim uppercase">Funded</p>
                <p className="mt-1 text-sm text-muted">{fp.consistency} {fp.news} {fp.minDays}</p>
              </div>
            </div>
            {live?.lines.length ? (
              <p className="mt-2 text-xs text-dim">Last official check {stamp(live.checkedAt)}. A changed line is logged on the admin desk.</p>
            ) : null}
            <h2 className="mt-8 font-display text-xl font-bold tracking-tight">First payout</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><span className="text-fg">KYC.</span> {fp.kyc}</li>
              <li><span className="text-fg">Days.</span> {fp.minDays}</li>
              <li><span className="text-fg">Consistency.</span> {fp.consistency}</li>
              <li><span className="text-fg">News.</span> {fp.news}</li>
              <li><span className="text-fg">Request.</span> {fp.request}</li>
            </ul>
          </>
        ) : tab === "faq" ? (
          <div className="mt-5 space-y-2">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-md border border-line bg-elev px-3 py-3">
                <p className="font-display text-sm font-semibold tracking-tight">{item.q}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 space-y-2">
            {tab === "payouts" ? (
              <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  ["Eligibility", fp.request],
                  ["Requirements", `KYC: ${fp.kyc} Days: ${fp.minDays}`],
                  ["Possible denial", fp.consistency],
                  ["Timing", firm.payoutCycle],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-md border border-line bg-elev px-3 py-3">
                    <p className="font-display text-[11px] tracking-[0.12em] text-dim uppercase">{k}</p>
                    <p className="mt-1 text-sm">{v}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {explained.filter((r) => r.topic === tab).map((r) => (
              <RuleCard key={r.id} rule={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
