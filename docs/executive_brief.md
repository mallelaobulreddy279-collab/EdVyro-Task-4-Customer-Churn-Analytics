# Executive brief: customer churn

**Audience:** head of customer retention · **Decision:** which customers to contact first, and with what offer.

## Answer
Contact **Month-to-Month customers first**, and call anyone who reaches **3 support tickets**. In this sample all 7 Month-to-Month customers churned and none of the 8 One Year or Two Year customers did.

## The problem in numbers
7 of 15 customers churned (46.7%; plausible range 25% to 70%). They took ₹409.93 of ₹1,269.85 monthly revenue (32.3%), about ₹4,919 a year at that run-rate.

## Five insights that change the decision
| # | Insight | Evidence | Decision |
|---|---|---|---|
| 1 | All churn sits in Month-to-Month plans | 7 of 7 vs 0 of 8 | Contact Month-to-Month customers first |
| 2 | Support tickets warn before cancellation | Every churner raised 3+ tickets (average 4.3); no retained customer raised more than 2 | Call at the third ticket |
| 3 | Customers leave in the first 14 months | Churned customers averaged 7.0 months, longest 14; shortest retained had 15 | Focus onboarding and first renewal on months 1 to 14 |
| 4 | Five long-term customers carry over half the revenue | 53.5% of revenue, none churned; one Enterprise plan equals 3 Basic plans | No retention discounts for this group |
| 5 | Customer churn overstates revenue churn | 46.7% of customers but 32.3% of revenue; lost plans averaged ₹58.56 against ₹107.49 | Size the budget on revenue at risk |

Insights 1 to 3 describe the same seven customers, so they are three alarms for one group, not three separate causes.

## Expected impact (scenarios, not a forecast)
| Scenario | Revenue at risk | Kept by outreach | Discount to kept customers | Protected per year |
|---|---|---|---|---|
| Cautious | 15% | 10% | 20% | ₹186 (1.2% of annual revenue) |
| Expected | 32% | 25% | 10% | ₹1,107 (7.3%) |
| Optimistic | 55% | 50% | 0% | ₹4,224 (27.7%) |

Revenue at risk is the share of revenue lost in the sample; the cautious and optimistic values are the 5th and 95th percentile of 10,000 resamples of the 15 customers. Annual revenue is ₹15,238 (monthly revenue × 12). In customer terms, the cautious case keeps less than one of the seven customers and the optimistic case keeps three to four, which is why the range is wide.

## Assumptions
Prices stay as today; currency is assumed to be INR; "kept" customers stay for the full year; the discount applies to every kept customer; revenue lost in the sample is a fair guide to revenue at risk next year.

## Limitations
- Only 15 synthetic customers; groups have 3 to 8 people. The plausible (95%) range for Month-to-Month churn is 65% to 100%, and for committed plans 0% to 32%.
- Contract, tickets and tenure point to the same seven customers, so the data cannot say which one matters most, or that any of them causes churn.
- The risk score was set on these same 15 rows and has not been tested on new customers.
- The file has no dates, so we do not know when customers left, and no cost data for offers.
- Committed customers may leave at a later renewal; this sample cannot show that.

## Recommended actions
1. Call Month-to-Month customers first, and anyone who reaches 3 support tickets.
2. Offer a One Year plan before the next billing date, and ask why before discounting.
3. Do not discount the 5 long-term customers.
4. Score current customers weekly and review everyone scoring 60 or more.

## Next measurement
Pilot an annual-plan offer on new Month-to-Month customers and keep a similar group as comparison. Track 90-day churn and the share who move to an annual plan. In parallel, collect at least 500 customers with churn dates; fit the score on 70% and test it on the other 30%.
