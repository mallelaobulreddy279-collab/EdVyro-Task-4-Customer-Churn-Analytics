"""EdVyro Task 4 - executive analytics capstone: every number in the deck, PDF and dashboard comes from here.

    python src/analysis.py

Reads  data/raw/customer_churn_sample.csv  and  data/processed/customers_scored.csv (segments and risk score from Task 3)
Writes outputs/insights.json, outputs/impact_scenarios.csv, outputs/five_insights.csv and outputs/charts/*.png
"""
import json
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parent.parent
OUT, CH = ROOT / "outputs", ROOT / "outputs" / "charts"
OUT.mkdir(exist_ok=True); CH.mkdir(exist_ok=True)
BLUE, ORANGE, GREY = "#1F6FB2", "#E4572E", "#6B7280"

# ---------------------------------------------------------------- data
raw = pd.read_csv(ROOT / "data" / "raw" / "customer_churn_sample.csv")
sc = pd.read_csv(ROOT / "data" / "processed" / "customers_scored.csv")
df = raw.rename(columns=str.strip).copy()
df.columns = ["customer_id", "gender", "age", "tenure_months", "subscription_type", "monthly_charges", "total_charges",
              "contract_type", "support_tickets", "payment_method", "churn"]
df["churned"] = (df.churn == "Yes").astype(int)
df = df.merge(sc[["customer_id", "segment", "risk_score", "risk_band"]], on="customer_id", how="left")
assert len(df) == 15 and df.segment.notna().all()

def wilson(k, n, z=1.96):
    """95% Wilson score interval for a proportion k/n."""
    if n == 0: return (float("nan"), float("nan"))
    p = k / n; d = 1 + z * z / n
    c = (p + z * z / (2 * n)) / d; h = z * np.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return (max(0.0, c - h), min(1.0, c + h))

def rate(mask):
    g = df[mask]; k, n = int(g.churned.sum()), len(g); lo, hi = wilson(k, n)
    return {"n": n, "churned": k, "rate": k / n if n else None, "ci_low": lo, "ci_high": hi}

# ---------------------------------------------------------------- headline
N, K = len(df), int(df.churned.sum())
MRR, MRR_LOST = round(df.monthly_charges.sum(), 2), round(df[df.churned == 1].monthly_charges.sum(), 2)
ARR, ARR_LOST = round(MRR * 12, 2), round(MRR_LOST * 12, 2)
lo, hi = wilson(K, N)
head = {"customers": N, "churned": K, "churn_rate": K / N, "churn_ci": [lo, hi], "retained": N - K,
        "mrr": MRR, "mrr_lost": MRR_LOST, "revenue_lost_share": MRR_LOST / MRR, "arr": ARR, "arr_lost": ARR_LOST}

# ---------------------------------------------------------------- five insights
ins = {}
# 1 contract
mtm = rate(df.contract_type == "Month-to-Month"); comm = rate(df.contract_type != "Month-to-Month")
ins["contract"] = {"month_to_month": mtm, "committed": comm,
                   "by_type": {c: rate(df.contract_type == c) for c in ["Month-to-Month", "One Year", "Two Year"]}}
# 2 support tickets
hi_t, lo_t = rate(df.support_tickets >= 3), rate(df.support_tickets <= 2)
ins["tickets"] = {"three_plus": hi_t, "two_or_fewer": lo_t,
                  "avg_churned": round(df[df.churned == 1].support_tickets.mean(), 1), "avg_retained": round(df[df.churned == 0].support_tickets.mean(), 1),
                  "min_churned": int(df[df.churned == 1].support_tickets.min()), "max_retained": int(df[df.churned == 0].support_tickets.max())}
# 3 tenure
ch, rt = df[df.churned == 1], df[df.churned == 0]
ins["tenure"] = {"avg_churned": round(ch.tenure_months.mean(), 1), "avg_retained": round(rt.tenure_months.mean(), 1),
                 "max_churned": int(ch.tenure_months.max()), "min_retained": int(rt.tenure_months.min()),
                 "first_14_months": rate(df.tenure_months <= 14), "after_14_months": rate(df.tenure_months > 14)}
# 4 revenue concentration
seg = df.groupby("segment").agg(customers=("churned", "size"), churned=("churned", "sum"), mrr=("monthly_charges", "sum")).reset_index()
seg["mrr_share"] = seg.mrr / MRR; seg["churn_rate"] = seg.churned / seg.customers
lt = seg[seg.segment == "Committed Long-Term"].iloc[0]
ent = float(df[df.subscription_type == "Enterprise"].monthly_charges.iloc[0]); basic = float(df[df.subscription_type == "Basic"].monthly_charges.iloc[0])
ins["revenue_base"] = {"long_term_customers": int(lt.customers), "long_term_mrr": float(lt.mrr), "long_term_share": float(lt.mrr_share),
                       "long_term_churned": int(lt.churned), "enterprise_price": ent, "basic_price": basic,
                       "basic_per_enterprise": round(ent / basic, 1), "one_enterprise_share_of_mrr": ent / MRR}
# 5 customers vs revenue
ins["customers_vs_revenue"] = {"customer_churn": K / N, "revenue_churn": MRR_LOST / MRR,
                               "avg_price_churned": round(ch.monthly_charges.mean(), 2), "avg_price_retained": round(rt.monthly_charges.mean(), 2)}

# ---------------------------------------------------------------- uncertainty: bootstrap the revenue-lost share
rng = np.random.default_rng(2026)
share = []
for _ in range(10000):
    s = df.sample(N, replace=True, random_state=int(rng.integers(0, 2**31)))
    share.append(s[s.churned == 1].monthly_charges.sum() / s.monthly_charges.sum())
share = np.array(share)
p5, p50, p95 = (float(np.percentile(share, q)) for q in (5, 50, 95))
point = MRR_LOST / MRR
head["revenue_lost_share_bootstrap"] = {"p5": p5, "median": p50, "p95": p95}

# ---------------------------------------------------------------- impact scenarios (share of annual recurring revenue protected)
SAVE = {"low": 0.10, "base": 0.25, "high": 0.50}       # share of at-risk revenue that outreach keeps
DISC = {"low": 0.20, "base": 0.10, "high": 0.00}       # discount given to customers who are kept
RISK = {"low": p5, "base": point, "high": p95}         # revenue-lost share
rows = []
for sc_name in ["low", "base", "high"]:
    prot = RISK[sc_name] * SAVE[sc_name] * (1 - DISC[sc_name])
    rows.append({"scenario": sc_name, "revenue_lost_share": RISK[sc_name], "save_rate": SAVE[sc_name], "discount_given": DISC[sc_name],
                 "protected_pct_of_annual_revenue": prot * 100, "protected_inr_per_year": ARR * prot,
                 "customers_kept_of_7": K * SAVE[sc_name]})
imp = pd.DataFrame(rows); imp.to_csv(OUT / "impact_scenarios.csv", index=False)

# ---------------------------------------------------------------- table of the five insights
five = pd.DataFrame([
    {"#": 1, "insight": "All churn sits in Month-to-Month plans", "evidence": f"{mtm['churned']} of {mtm['n']} Month-to-Month churned vs {comm['churned']} of {comm['n']} on One/Two Year",
     "decision_it_changes": "Contact Month-to-Month customers first; do not discount committed customers"},
    {"#": 2, "insight": "Support tickets warn before cancellation", "evidence": f"Every churner raised 3+ tickets (avg {ins['tickets']['avg_churned']}); no retained customer raised more than {ins['tickets']['max_retained']}",
     "decision_it_changes": "Trigger outreach when a customer reaches 3 tickets"},
    {"#": 3, "insight": "Customers leave in the first 14 months", "evidence": f"Churned customers averaged {ins['tenure']['avg_churned']} months; longest was {ins['tenure']['max_churned']}; shortest retained customer was {ins['tenure']['min_retained']}",
     "decision_it_changes": "Focus onboarding and the first renewal decision on months 1-14"},
    {"#": 4, "insight": "Five long-term customers carry over half the revenue", "evidence": f"{ins['revenue_base']['long_term_customers']} customers = {ins['revenue_base']['long_term_share']*100:.1f}% of MRR, none churned; one Enterprise plan equals {ins['revenue_base']['basic_per_enterprise']:.0f} Basic plans",
     "decision_it_changes": "Protect this group; keep retention discounts away from it"},
    {"#": 5, "insight": "Customer churn overstates revenue churn", "evidence": f"{K/N*100:.1f}% of customers but {MRR_LOST/MRR*100:.1f}% of revenue left; churned plans averaged {ins['customers_vs_revenue']['avg_price_churned']} vs {ins['customers_vs_revenue']['avg_price_retained']} a month",
     "decision_it_changes": "Size the retention budget on revenue at risk, and report both measures"}])
five.to_csv(OUT / "five_insights.csv", index=False)

json.dump({"headline": head, "insights": ins, "segments": seg.round(4).to_dict("records"),
           "scenarios": rows, "assumptions": {"save_rate": SAVE, "discount": DISC, "revenue_lost_share": RISK}},
          open(OUT / "insights.json", "w"), indent=2, default=float)
df.to_csv(ROOT / "data" / "processed" / "customers_enriched.csv", index=False)

# ---------------------------------------------------------------- charts
plt.rcParams.update({"font.size": 10, "axes.spines.top": False, "axes.spines.right": False, "axes.titleweight": "bold"})
def bars(labels, vals, ns, title, fname, ylab="Churn rate (%)"):
    fig, ax = plt.subplots(figsize=(5.2, 3.4)); b = ax.bar(labels, vals, color=[ORANGE if v >= 50 else BLUE for v in vals])
    for r, v, n in zip(b, vals, ns): ax.text(r.get_x() + r.get_width() / 2, v + 2, f"{v:.0f}%\n(n={n})", ha="center", fontsize=9)
    ax.set_ylim(0, 125); ax.set_ylabel(ylab); ax.set_title(title); fig.tight_layout(); fig.savefig(CH / fname, dpi=150); plt.close(fig)
c = ins["contract"]["by_type"]
bars(list(c), [v["rate"] * 100 for v in c.values()], [v["n"] for v in c.values()], "Churn by contract type", "01_churn_by_contract.png")
bars(["0-2 tickets", "3+ tickets"], [lo_t["rate"] * 100, hi_t["rate"] * 100], [lo_t["n"], hi_t["n"]], "Churn by support tickets", "02_churn_by_tickets.png")
bars(["Up to 14 months", "Over 14 months"], [ins["tenure"]["first_14_months"]["rate"] * 100, ins["tenure"]["after_14_months"]["rate"] * 100],
     [ins["tenure"]["first_14_months"]["n"], ins["tenure"]["after_14_months"]["n"]], "Churn by customer tenure", "03_churn_by_tenure.png")
fig, ax = plt.subplots(figsize=(5.6, 3.4)); s = seg.sort_values("mrr", ascending=True)
ax.barh(s.segment, s.mrr, color=[BLUE if x == 0 else ORANGE for x in s.churned])
for i, (m, sh) in enumerate(zip(s.mrr, s.mrr_share)): ax.text(m + 8, i, f"₹{m:,.0f} ({sh*100:.0f}%)", va="center", fontsize=9)
ax.set_xlim(0, s.mrr.max() * 1.35); ax.set_xlabel("Monthly recurring revenue (₹)"); ax.set_title("Revenue by segment (orange = lost customers)")
fig.tight_layout(); fig.savefig(CH / "04_revenue_by_segment.png", dpi=150); plt.close(fig)
fig, ax = plt.subplots(figsize=(5.2, 3.4)); ax.bar(["Customers lost", "Revenue lost"], [K / N * 100, MRR_LOST / MRR * 100], color=[ORANGE, BLUE])
for i, v in enumerate([K / N * 100, MRR_LOST / MRR * 100]): ax.text(i, v + 1.5, f"{v:.1f}%", ha="center", fontweight="bold")
ax.set_ylim(0, 60); ax.set_ylabel("Share of total (%)"); ax.set_title("Customer churn vs revenue churn"); fig.tight_layout(); fig.savefig(CH / "05_customers_vs_revenue.png", dpi=150); plt.close(fig)
fig, ax = plt.subplots(figsize=(6.2, 3.4)); x = np.arange(3)
ax.bar(x, imp.protected_pct_of_annual_revenue, color=[GREY, BLUE, ORANGE])
for i, r in imp.iterrows(): ax.text(i, r.protected_pct_of_annual_revenue + 0.15, f"{r.protected_pct_of_annual_revenue:.1f}%", ha="center", fontweight="bold")
ax.set_xticks(x, ["Cautious", "Expected", "Optimistic"]); ax.set_ylabel("Annual revenue protected (%)"); ax.set_title("Impact range (share of annual revenue)")
fig.tight_layout(); fig.savefig(CH / "06_impact_range.png", dpi=150); plt.close(fig)

print(json.dumps(head, indent=1, default=float)); print(five.to_string(index=False)); print(imp.round(3).to_string(index=False)); print(seg.round(3).to_string(index=False))
print("tickets", ins["tickets"]); print("tenure", ins["tenure"]); print("revbase", ins["revenue_base"]); print("c-vs-r", ins["customers_vs_revenue"]); print("contract", ins["contract"])
