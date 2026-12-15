"""Embeds the analysis results into index.html (works offline, from a double-click, and on GitHub Pages).

    python src/build_dashboard.py      # run src/analysis.py first
"""
import json
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
d = json.loads((ROOT / "outputs" / "insights.json").read_text())
cust = pd.read_csv(ROOT / "data" / "processed" / "customers_scored.csv")
d["customers"] = cust[["customer_id", "segment", "contract_type", "tenure_months", "support_tickets", "monthly_charges", "risk_score", "risk_band", "contact_priority", "churn"]].to_dict("records")
tpl = (ROOT / "src" / "dashboard_template.html").read_text(encoding="utf-8")
assert "/*DATA*/null" in tpl
html = tpl.replace("/*DATA*/null", json.dumps(d).replace("</", "<\\/"))
(ROOT / "index.html").write_text(html, encoding="utf-8")
print("Built index.html with", len(d["customers"]), "customers")
