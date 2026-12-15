"""Checks that the headline numbers are right. Run:  python tests/test_numbers.py"""
import json
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
raw = pd.read_csv(ROOT / "data" / "raw" / "customer_churn_sample.csv")
d = json.loads((ROOT / "outputs" / "insights.json").read_text())
H, I = d["headline"], d["insights"]
churn = raw.Churn == "Yes"

def close(a, b, tol=0.01): return abs(a - b) <= tol
checks = [
    ("15 customers, 7 churned", len(raw) == 15 and int(churn.sum()) == 7 and H["churned"] == 7),
    ("MRR lost = 409.93", close(raw[churn].MonthlyCharges.sum(), 409.93) and close(H["mrr_lost"], 409.93)),
    ("MRR = 1269.85", close(raw.MonthlyCharges.sum(), 1269.85) and close(H["mrr"], 1269.85)),
    ("every Month-to-Month customer churned", bool(churn[raw.ContractType == "Month-to-Month"].all()) and (raw.ContractType == "Month-to-Month").sum() == 7),
    ("no committed customer churned", not churn[raw.ContractType != "Month-to-Month"].any()),
    ("every churner has 3+ tickets, no retained has more than 2", raw[churn].SupportTickets.min() >= 3 and raw[~churn].SupportTickets.max() <= 2),
    ("every churner left within 14 months; retained have 15+", raw[churn].TenureMonths.max() <= 14 and raw[~churn].TenureMonths.min() >= 15),
    ("long-term segment share of MRR = 53.5%", close(I["revenue_base"]["long_term_share"], 0.5355, 0.001)),
    ("scenario ordering low < base < high", d["scenarios"][0]["protected_pct_of_annual_revenue"] < d["scenarios"][1]["protected_pct_of_annual_revenue"] < d["scenarios"][2]["protected_pct_of_annual_revenue"]),
    ("base scenario = 32.3% x 25% x 90% of annual revenue", close(d["scenarios"][1]["protected_pct_of_annual_revenue"], 0.3228 * 0.25 * 0.9 * 100, 0.01)),
]
bad = [n for n, ok in checks if not ok]
for n, ok in checks: print("PASS" if ok else "FAIL", n)
raise SystemExit(1 if bad else 0)
