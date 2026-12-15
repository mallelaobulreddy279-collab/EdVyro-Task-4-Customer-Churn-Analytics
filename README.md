# EdVyro Executive Analytics Capstone — Customer Churn

**Task 4 of EdVyro Data Analytics.** A short executive presentation that takes the churn analysis from problem to recommended action, with impact ranges, assumptions and limitations, for a non-technical decision-maker.

**Live dashboard:** https://mallelaobulreddy279-collab.github.io/EdVyro-Executive-Analytics-Capstone/
**Executive PDF:** [`Executive_Analytics_Capstone.pdf`](Executive_Analytics_Capstone.pdf) · **Slides:** [`presentation/Executive_Analytics_Capstone.pptx`](presentation/Executive_Analytics_Capstone.pptx) · **One-page brief:** [`docs/executive_brief.md`](docs/executive_brief.md)

![Executive dashboard](screenshots/dashboard_top.png)

## The answer

**Contact Month-to-Month customers first, and call anyone who reaches 3 support tickets.** In this sample all 7 Month-to-Month customers churned and none of the 8 customers on One or Two Year plans did.

## What is in this repository (task deliverables)

| Deliverable | Where |
|---|---|
| Dashboard link | Live page above (`index.html`), with a five-insight view, an impact explorer with adjustable assumptions, limitations and a who-to-call-first table |
| Executive PDF (8 slides) | [`Executive_Analytics_Capstone.pdf`](Executive_Analytics_Capstone.pdf) |
| Presentation recording (optional) | Script and recording steps in [`presentation/RECORDING_SCRIPT.md`](presentation/RECORDING_SCRIPT.md) · Recording link: *added after recording* |
| Five insights, impact ranges, assumptions, limitations | Slides 3 to 7, the dashboard and [`docs/executive_brief.md`](docs/executive_brief.md) |
| Reproducible analysis | [`src/analysis.py`](src/analysis.py), [`tests/test_numbers.py`](tests/test_numbers.py), [`outputs/`](outputs) |

## The story in five insights

| # | Insight | Evidence | Decision it changes |
|---|---|---|---|
| 1 | All churn sits in Month-to-Month plans | 7 of 7 vs 0 of 8 | Contact Month-to-Month customers first |
| 2 | Support tickets warn before cancellation | Every churner raised 3+ tickets; no retained customer more than 2 | Call at the third ticket |
| 3 | Customers leave in the first 14 months | Churned customers averaged 7.0 months, longest 14 | Focus onboarding and first renewal on months 1 to 14 |
| 4 | Five long-term customers carry over half the revenue | 53.5% of revenue, none churned | No retention discounts for them |
| 5 | Customer churn overstates revenue churn | 46.7% of customers but 32.3% of revenue | Size the budget on revenue at risk |

Insights 1 to 3 describe the same seven customers, so they are three alarms for one group, not three separate causes.

## Impact range (scenarios, not a forecast)

| Scenario | Revenue at risk | Kept by outreach | Discount | Protected per year |
|---|---|---|---|---|
| Cautious | 15% | 10% | 20% | ₹186 (1.2% of annual revenue) |
| Expected | 32% | 25% | 10% | ₹1,107 (7.3%) |
| Optimistic | 55% | 50% | 0% | ₹4,224 (27.7%) |

Revenue at risk is the share lost in the sample; the cautious and optimistic values are the 5th and 95th percentile of 10,000 resamples. Assumptions and the formula are on slide 6 and in the brief.

## Limitations

- Only 15 synthetic customers, in groups of 3 to 8. Plausible (95%) range for Month-to-Month churn: 65% to 100%; for committed plans: 0% to 32%.
- Contract, tickets and tenure overlap, so the data cannot show which matters most or that any causes churn.
- The risk score was set on the same rows and has not been tested on new customers.
- No dates or cost data, so timing of churn and the cost of offers are unknown.

## Recommended actions

1. Call Month-to-Month customers first, and anyone who reaches 3 support tickets.
2. Offer a One Year plan before the next billing date and ask why before discounting.
3. Do not discount the 5 long-term customers.
4. Pilot with a comparison group; track 90-day churn and plan conversion; collect 500+ customers with churn dates and test the score on 30% held out.

## Project structure

```
EdVyro-Executive-Analytics-Capstone/
├── index.html                          live executive dashboard (GitHub Pages root)
├── Executive_Analytics_Capstone.pdf    executive presentation, 8 slides
├── presentation/                       .pptx (with speaker notes) · RECORDING_SCRIPT.md
├── docs/                               executive_brief.md · SUBMISSION_GUIDE.md · task_checklist.md
├── data/raw/                           customer_churn_sample.csv (supplied dataset)
├── data/processed/                     customers_scored.csv (segments and risk score) · customers_enriched.csv
├── outputs/                            insights.json · five_insights.csv · impact_scenarios.csv · charts/
├── src/                                analysis.py · build_dashboard.py · build_deck.js · dashboard_template.html
├── tests/                              test_numbers.py
├── screenshots/
└── run_all.sh
```

## Reproduce

```bash
pip install -r requirements.txt
./run_all.sh          # analysis → dashboard → checks (or run the three python commands inside it)
```

To rebuild the slides: `npm install pptxgenjs && node src/build_deck.js`, then convert to PDF with LibreOffice.

## Related tasks

Task 2 and 3 work this builds on: [Customer Churn Analytics](https://github.com/mallelaobulreddy279-collab/EdVyro-Customer-Churn-Analytics) · [Segmentation and Risk Score](https://github.com/mallelaobulreddy279-collab/EdVyro-Churn-Segmentation-Risk-Score)

## Author

Mallela Obul Reddy — EdVyro Data Analytics
