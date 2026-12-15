// Builds presentation/Executive_Analytics_Capstone.pptx from outputs/insights.json
// Run:  node src/build_deck.js   (needs pptxgenjs; the PDF is made from this file with LibreOffice)
const fs = require("fs"), path = require("path");
const pptxgen = require("pptxgenjs");
const SKILL = process.env.PPTX_SKILL_DIR || "/mnt/skills/public/pptx";
let applyTheme = null; try { applyTheme = require(path.join(SKILL, "scripts/apply_theme.js")).applyTheme; } catch (e) {}

const ROOT = path.resolve(__dirname, "..");
const D = JSON.parse(fs.readFileSync(path.join(ROOT, "outputs/insights.json"), "utf8"));
const H = D.headline, I = D.insights, S = D.scenarios;
const pct = (v, d = 1) => (v * 100).toFixed(d) + "%";
const inr = (v, d = 0) => "₹" + Number(v).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

const THEME = { name: "EdVyro Retention", headFontFace: "Cambria", bodyFontFace: "Calibri", colors: {
  dk1: "1B2A2F", lt1: "FFFFFF", dk2: "12343B", lt2: "EEF4F4", accent1: "E4572E", accent2: "2A9D8F", accent3: "12343B", accent4: "7A8B90", accent5: "F2A65A", accent6: "5B8E7D", hlink: "2A9D8F", folHlink: "7A8B90" } };
const HEX = { ink: "1B2A2F", deep: "12343B", tint: "EEF4F4", coral: "E4572E", teal: "2A9D8F", grey: "5E6E73", line: "C9D6D8", white: "FFFFFF" };

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "Executive Analytics Capstone - Customer Churn"; pres.author = "Mallela Obul Reddy"; pres.company = "EdVyro Data Analytics";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

pres.defineSlideMaster({ title: "CONTENT", background: { color: HEX.white }, margin: [0.5, 0.5, 0.55, 0.5],
  objects: [ { text: { text: "EdVyro Data Analytics · Executive capstone · illustrative sample of 15 customers", options: { x: 0.5, y: 5.2, w: 7.5, h: 0.25, fontSize: 10, color: HEX.grey, margin: 0 } } } ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.25, fontSize: 10, color: HEX.grey, align: "right" } ,
  placeholders: [ { options: { name: "title", type: "title", x: 0.5, y: 0.35, w: 9, h: 0.95, fontSize: 28, bold: true, color: C.text2, valign: "top", margin: 0 }, text: "" } ] });
pres.defineSlideMaster({ title: "DARK", background: { color: HEX.deep }, margin: [0.5, 0.6, 0.5, 0.6],
  placeholders: [ { options: { name: "title", type: "title", x: 0.6, y: 0.5, w: 8.8, h: 1.0, fontSize: 28, bold: true, color: C.background1, valign: "top", margin: 0 }, text: "" } ] });

const T = (slide, text, dark) => slide.addText(text, { placeholder: "title", x: 0.5, y: 0.35, w: 9, h: 0.95, fontFace: "Cambria", fontSize: 28, bold: true, color: dark ? C.background1 : C.text2, valign: "top", margin: 0, isTextBox: true });
const mk = (name, section) => pres.addSlide({ masterName: name, sectionTitle: section });

// ---------------------------------------------------------------- 1 title + answer
pres.addSection({ title: "Answer" });
let s = pres.addSlide({ masterName: "DARK", sectionTitle: "Answer" });
s.addText("Contact Month-to-Month customers first, before they raise a third support ticket", { x: 0.6, y: 0.9, w: 5.9, h: 2.1, fontFace: "Cambria", fontSize: 30, bold: true, color: C.background1, valign: "top", margin: 0, isTextBox: true, objectName: "Headline" });
s.addText("Executive analytics capstone · customer churn", { x: 0.6, y: 3.3, w: 5.9, h: 0.4, fontSize: 16, color: "CFE3E1", margin: 0, isTextBox: true });
s.addText("Mallela Obul Reddy · EdVyro Data Analytics", { x: 0.6, y: 3.75, w: 5.9, h: 0.35, fontSize: 14, color: "CFE3E1", margin: 0, isTextBox: true });
s.addText("Based on 15 synthetic customers: a pilot signal, not a forecast.", { x: 0.6, y: 4.6, w: 5.9, h: 0.35, fontSize: 12, italic: true, color: "A9C4C2", margin: 0, isTextBox: true });
s.addShape(pres.shapes.OVAL, { x: 6.95, y: 1.2, w: 2.5, h: 2.5, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: "Stat circle" });
s.addText([{ text: "7 of 7", options: { fontFace: "Cambria", fontSize: 40, bold: true, breakLine: true } }, { text: "Month-to-Month customers churned", options: { fontSize: 14 } }], { x: 7.1, y: 1.65, w: 2.2, h: 1.6, align: "center", valign: "middle", color: C.background1, margin: 0, isTextBox: true });
s.addText("None of the 8 customers on One or Two Year plans left.", { x: 6.7, y: 3.95, w: 3.0, h: 0.6, fontSize: 12, color: "CFE3E1", align: "center", margin: 0, isTextBox: true });
s.addNotes("Start with the answer. In this sample every customer on a Month-to-Month plan left, and none of the eight on annual or two-year plans did. My recommendation is to contact Month-to-Month customers first, and to do it before they reach three support tickets. The next seven slides show the evidence, how big the benefit could be, and how sure we can be.");

// ---------------------------------------------------------------- 2 problem and data
pres.addSection({ title: "Problem" });
s = mk("CONTENT", "Problem");
T(s, "A third of monthly revenue left with churned customers");
const cards = [[pct(H.churn_rate), "of customers churned", `${H.churned} of ${H.customers}; plausible range ${pct(H.churn_ci[0], 0)} to ${pct(H.churn_ci[1], 0)}`], [inr(H.mrr_lost, 2), "monthly revenue lost", `${pct(H.revenue_lost_share)} of ${inr(H.mrr, 2)} total monthly revenue`], [inr(H.arr_lost), "a year at that run-rate", "Arithmetic on today's prices, not a forecast"]];
cards.forEach((c, i) => { const x = 0.5 + i * 3.1;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.5, w: 2.9, h: 2.05, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: `Stat card ${i + 1}` });
  s.addText(c[0], { x: x + 0.2, y: 1.6, w: 2.5, h: 0.75, fontFace: "Cambria", fontSize: 36, bold: true, color: i === 2 ? C.text2 : C.accent1, margin: 0, isTextBox: true });
  s.addText(c[1], { x: x + 0.2, y: 2.35, w: 2.5, h: 0.35, fontSize: 16, bold: true, color: C.text1, margin: 0, isTextBox: true });
  s.addText(c[2], { x: x + 0.2, y: 2.75, w: 2.5, h: 0.7, fontSize: 12, color: HEX.grey, margin: 0, valign: "top", isTextBox: true }); });
s.addText([{ text: "Decision: ", options: { bold: true } }, { text: "which customers should the retention team contact first, and with what offer?", options: { breakLine: true } },
  { text: "Data: ", options: { bold: true } }, { text: "15 subscription customers, 11 fields. The audit found no missing, duplicate or impossible values, so nothing was removed." }],
  { x: 0.5, y: 3.85, w: 9, h: 1.0, fontSize: 14, color: C.text1, margin: 0, valign: "top", paraSpaceAfter: 6, isTextBox: true });
s.addNotes("The decision is simple: who should the retention team call first, and what should they offer. Seven of fifteen customers left. They took about 410 rupees of monthly revenue, which is 32 percent of the total, or roughly 4,900 rupees a year if nothing changes. The data is a small synthetic sample and it passed all quality checks, so nothing was removed.");

// ---------------------------------------------------------------- chart helper
const base = { catAxisLabelColor: HEX.ink, valAxisLabelColor: HEX.grey, catAxisLabelFontSize: 12, valAxisLabelFontSize: 11, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt",
  valGridLine: { color: "E3EAEB", size: 0.75 }, catGridLine: { style: "none" }, showLegend: false, showValue: true, dataLabelFontSize: 12, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink, dataLabelFontBold: true,
  showTitle: true, titleFontSize: 13, titleColor: HEX.ink, titleFontFace: "+mn-lt", barGapWidthPct: 60, valAxisMinVal: 0 };
const bar = (slide, title, labels, vals, colors, o) => slide.addChart(pres.charts.BAR, [{ name: title, labels, values: vals }],
  Object.assign({}, base, { barDir: o.dir || "col", title, chartColors: colors, dataLabelFormatCode: o.fmt || "0\"%\"", dataLabelPosition: "outEnd", valAxisMaxVal: o.max || 120, valAxisLabelFormatCode: o.axisFmt || "0\"%\"", valAxisMajorUnit: o.unit || 25 }, o.extra || {}, { x: o.x, y: o.y, w: o.w, h: o.h }));

// ---------------------------------------------------------------- 3 insight 1
pres.addSection({ title: "Findings" });
s = mk("CONTENT", "Findings");
T(s, "Insight 1: every churned customer was on a Month-to-Month plan");
const bt = I.contract.by_type;
bar(s, "Churn rate by contract type", ["Month-to-Month (7)", "One Year (4)", "Two Year (4)"], [bt["Month-to-Month"].rate * 100, 0, 0], [HEX.coral, HEX.teal, HEX.teal], { x: 0.5, y: 1.45, w: 5.2, h: 3.5 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y: 1.5, w: 3.5, h: 3.4, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: "Insight panel" });
s.addText([{ text: "Why it matters", options: { bold: true, fontSize: 16, color: C.text2, breakLine: true } },
  { text: "Contract type is the one lever the business controls: offer a longer plan.", options: { breakLine: true } },
  { text: "How sure are we?", options: { bold: true, fontSize: 16, color: C.text2, breakLine: true } },
  { text: `Groups are tiny. Month-to-Month: ${pct(I.contract.month_to_month.ci_low, 0)} to 100% likely churn. Committed plans: 0% to ${pct(I.contract.committed.ci_high, 0)}.` }],
  { x: 6.2, y: 1.65, w: 3.1, h: 3.1, fontSize: 14, color: C.text1, valign: "top", margin: 0, paraSpaceAfter: 8, isTextBox: true });
s.addNotes("Insight one. All seven Month-to-Month customers churned and none of the eight committed customers did. This matters because contract type is something the business can change by offering a longer plan. The groups are small, so the plausible range for Month-to-Month churn is about 65 to 100 percent, and for committed plans 0 to 32 percent.");

// ---------------------------------------------------------------- 4 insights 2 + 3
s = mk("CONTENT", "Findings");
T(s, "Insights 2 and 3: support tickets and early tenure give the warning");
const TK = I.tickets, N3 = I.tenure;
bar(s, "Churn by support tickets", ["0 to 2 tickets (8)", "3 or more (7)"], [TK.two_or_fewer.rate * 100, TK.three_plus.rate * 100], [HEX.teal, HEX.coral], { x: 0.5, y: 1.4, w: 4.4, h: 2.7 });
bar(s, "Churn by months as a customer", ["15+ months (8)", "Up to 14 months (7)"], [N3.after_14_months.rate * 100, N3.first_14_months.rate * 100], [HEX.teal, HEX.coral], { x: 5.1, y: 1.4, w: 4.4, h: 2.7 });
s.addText(`Churned customers raised ${TK.avg_churned} tickets on average against ${TK.avg_retained.toFixed(1)} for retained ones; none of the retained raised more than ${TK.max_retained}.`, { x: 0.5, y: 4.15, w: 4.4, h: 0.65, fontSize: 12, color: C.text1, margin: 0, valign: "top", isTextBox: true });
s.addText(`Churned customers averaged ${N3.avg_churned} months and the longest stayed ${N3.max_churned}; the shortest retained customer had ${N3.min_retained}.`, { x: 5.1, y: 4.15, w: 4.4, h: 0.65, fontSize: 12, color: C.text1, margin: 0, valign: "top", isTextBox: true });
s.addNotes("Insights two and three. Every churned customer had raised three or more support tickets, and none of the retained customers had raised more than two. Every churned customer left within the first fourteen months. Important caution: contract type, tickets and tenure point to the same seven customers, so these are three alarms for one group, not three independent causes.");

// ---------------------------------------------------------------- 5 insights 4 + 5
s = mk("CONTENT", "Findings");
T(s, "Insights 4 and 5: protect the long-term base and size the budget on revenue");
const seg = D.segments.slice().sort((a, b) => b.mrr - a.mrr);
const short = { "Committed Long-Term": "Long-term (5)", "Committed Mid-Term": "Mid-term (3)", "Established Month-to-Month": "Established Month-to-Month (3)", "New & High-Friction": "New, high-friction (4)" };
bar(s, "Monthly revenue by segment (₹)", seg.slice().reverse().map(x => short[x.segment]), seg.slice().reverse().map(x => x.mrr), seg.slice().reverse().map(x => x.churned === 0 ? HEX.teal : HEX.coral), { x: 0.5, y: 1.4, w: 5.2, h: 2.85, fmt: "#,##0", axisFmt: "#,##0", max: 900, unit: 300, dir: "bar" });
bar(s, "Share lost (%)", ["Customers", "Revenue"], [I.customers_vs_revenue.customer_churn * 100, I.customers_vs_revenue.revenue_churn * 100], [HEX.coral, HEX.deep], { x: 5.9, y: 1.4, w: 3.6, h: 2.85, fmt: "0.0\"%\"", max: 60, unit: 20 });
s.addText(`The ${I.revenue_base.long_term_customers} long-term customers bring ${pct(I.revenue_base.long_term_share)} of revenue and none left. One Enterprise plan equals ${I.revenue_base.basic_per_enterprise.toFixed(0)} Basic plans.`, { x: 0.5, y: 4.3, w: 5.2, h: 0.75, fontSize: 12, color: C.text1, margin: 0, valign: "top", isTextBox: true });
s.addText(`Lost customers paid ${inr(I.customers_vs_revenue.avg_price_churned, 2)} a month against ${inr(I.customers_vs_revenue.avg_price_retained, 2)} for retained ones, so revenue churn is lower than customer churn.`, { x: 5.9, y: 4.3, w: 3.6, h: 0.75, fontSize: 12, color: C.text1, margin: 0, valign: "top", isTextBox: true });
s.addNotes("Insights four and five. First, five long-term customers bring more than half of monthly revenue and none left, so the retention budget should not be spent discounting them. Second, 47 percent of customers left but only 32 percent of revenue, because lost customers were on cheaper plans. Size the budget on revenue at risk and report both measures.");

// ---------------------------------------------------------------- 6 impact
pres.addSection({ title: "Impact" });
s = mk("CONTENT", "Impact");
T(s, "Expected impact: about 7% of annual revenue, within a wide range");
bar(s, "Annual revenue protected (%)", ["Cautious", "Expected", "Optimistic"], S.map(r => +r.protected_pct_of_annual_revenue.toFixed(1)), [HEX.grey, HEX.teal, HEX.coral], { x: 0.5, y: 1.4, w: 3.9, h: 3.0, fmt: "0.0\"%\"", axisFmt: "0\"%\"", max: 35, unit: 10 });
const hdr = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text2 }, fontSize: 12, align: "center", valign: "middle" } });
const cell = (t, o) => ({ text: t, options: Object.assign({ fontSize: 12, color: C.text1, align: "center", valign: "middle" }, o || {}) });
const rows = [[hdr(""), hdr("Revenue at risk"), hdr("Kept by outreach"), hdr("Discount"), hdr("Protected a year")]];
["low", "base", "high"].forEach((k, i) => { const r = S[i]; rows.push([cell(["Cautious", "Expected", "Optimistic"][i], { bold: true, align: "left" }), cell(pct(r.revenue_lost_share, 0)), cell(pct(r.save_rate, 0)), cell(pct(r.discount_given, 0)), cell(`${inr(r.protected_inr_per_year)} (${r.protected_pct_of_annual_revenue.toFixed(1)}%)`, { bold: true })]); });
s.addTable(rows, { x: 4.6, y: 1.5, w: 4.9, colW: [0.95, 0.85, 0.85, 0.75, 1.5], rowH: 0.5, border: { type: "solid", pt: 0.75, color: HEX.line }, fill: { color: C.background1 }, margin: [0.04, 0.06, 0.04, 0.06] });
s.addText("Assumptions: prices stay as today; revenue at risk is the share lost in this sample (cautious and optimistic are the 5th and 95th percentile of 10,000 resamples); \"kept\" is the share of at-risk revenue that outreach saves; the discount is given to every kept customer. These are scenarios to test in a pilot, not predictions.", { x: 4.6, y: 3.65, w: 4.9, h: 1.3, fontSize: 12, color: HEX.grey, margin: 0, valign: "top", isTextBox: true });
s.addText(`On this sample that is ${inr(S[0].protected_inr_per_year)} to ${inr(S[2].protected_inr_per_year)} a year; the expected case is ${inr(S[1].protected_inr_per_year)}.`, { x: 0.5, y: 4.5, w: 3.9, h: 0.55, fontSize: 12, bold: true, color: C.text2, margin: 0, valign: "top", isTextBox: true });
s.addNotes("Now the impact. I use three scenarios. The expected case protects about seven percent of annual revenue, about 1,100 rupees on this sample. The cautious case is about 1.2 percent and the optimistic case is about 28 percent. The range is wide because the sample is tiny, so treat these as scenarios to test in a pilot and not as a forecast. Assumptions are listed on the slide.");

// ---------------------------------------------------------------- 7 limitations
pres.addSection({ title: "Limits" });
s = mk("CONTENT", "Limits");
T(s, "What this data can and cannot tell us");
const col = (x, head, color, items) => { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.4, w: 4.4, h: 2.85, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: head });
  s.addText(head, { x: x + 0.25, y: 1.5, w: 3.9, h: 0.4, fontSize: 18, bold: true, color, margin: 0, isTextBox: true });
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })), { x: x + 0.25, y: 2.0, w: 3.95, h: 2.2, fontSize: 14, color: C.text1, margin: 0, valign: "top", paraSpaceAfter: 6, isTextBox: true }); };
col(0.5, "It can support", HEX.teal, ["Who to contact first in a pilot", "That committed customers are the revenue base", "Rough, assumption-based impact ranges"]);
col(5.1, "It cannot show", HEX.coral, ["Cause: contract, tickets and tenure overlap", "A forecast: only 15 synthetic customers, groups of 3 to 8", "That the risk score works on new customers: it was set on these same rows", "When customers left, or what an offer costs"]);
s.addText("Use this analysis to choose who to call in a pilot, then measure the result before scaling.", { x: 0.5, y: 4.45, w: 9, h: 0.5, fontSize: 16, bold: true, color: C.text2, margin: 0, isTextBox: true });
s.addNotes("Limitations. The data supports a decision about who to contact first in a pilot. It does not show cause, because contract, tickets and tenure overlap. It is not a forecast: fifteen synthetic customers in groups of three to eight. The risk score was set on the same rows, so it is not validated. And we do not know when customers left or what an offer would cost.");

// ---------------------------------------------------------------- 8 recommendations
pres.addSection({ title: "Action" });
s = pres.addSlide({ masterName: "DARK", sectionTitle: "Action" });
T(s, "Recommended actions, and the pilot that tests them", true);
const acts = [["Call first", "Month-to-Month customers, and anyone who reaches 3 support tickets."], ["Offer a plan, not a discount", "Offer a One Year plan before the next billing date and ask why they want to leave."], ["Protect the base", "No retention discounts for the 5 long-term customers."]];
acts.forEach((a, i) => { const y = 1.55 + i * 1.12;
  s.addShape(pres.shapes.OVAL, { x: 0.6, y: y + 0.05, w: 0.55, h: 0.55, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: `Step ${i + 1}` });
  s.addText(String(i + 1), { x: 0.6, y: y + 0.05, w: 0.55, h: 0.55, align: "center", valign: "middle", fontSize: 18, bold: true, color: C.background1, margin: 0, isTextBox: true });
  s.addText([{ text: a[0], options: { bold: true, fontSize: 18, breakLine: true } }, { text: a[1], options: { fontSize: 14 } }], { x: 1.35, y, w: 4.5, h: 0.95, color: C.background1, margin: 0, valign: "top", isTextBox: true }); });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.2, y: 1.5, w: 3.2, h: 3.4, rectRadius: 0.08, fill: { color: "1D4A52" }, line: { color: "1D4A52" }, objectName: "Pilot panel" });
s.addText([{ text: "Next measurement", options: { bold: true, fontSize: 18, breakLine: true } },
  { text: "Pilot an annual-plan offer on new Month-to-Month customers, with a similar group left alone.", options: { breakLine: true } },
  { text: "Track 90-day churn and the share who move to an annual plan.", options: { breakLine: true } },
  { text: "Collect 500+ customers with churn dates; fit on 70%, test on 30%." }],
  { x: 6.4, y: 1.65, w: 2.8, h: 3.1, fontSize: 14, color: C.background1, margin: 0, valign: "top", paraSpaceAfter: 8, isTextBox: true });
s.addNotes("Recommendations. One: call Month-to-Month customers first, and anyone who reaches three tickets. Two: offer a one-year plan before the next billing date and ask why before discounting. Three: do not discount the five long-term customers. Then measure: run a pilot with a comparison group, track ninety-day churn and plan conversion, and collect at least five hundred customers with churn dates so the score can be tested properly. Thank you.");

(async () => { const out = path.join(ROOT, "presentation/Executive_Analytics_Capstone.pptx");
  await pres.writeFile({ fileName: out }); if (applyTheme) await applyTheme(out, THEME); console.log("wrote", out); })();
