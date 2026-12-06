---
title: Choosing a model and deciding what to test
description: Compare flat and funnel models, test the assumptions behind a budget change, and decide what to measure next.
---

The first time you bring an MMM to a budget meeting, people will ask why it gives different answers from the reports they already use. The brand team may think it gives too much credit to Search. The Search team may point out that it often raises bids in response to a campaign running elsewhere. Finance may want to know whether any of these disagreements would change next quarter’s spending.

I’d bring two things to that meeting. First, a statement of how the model assigns credit, in terms that people who run the campaigns can challenge. Second, a short list of decisions that change when you make different plausible assumptions. A disagreement about a chart can turn into a concrete question about what to measure next.

## Take a funnel claim back to the data

Say the brand team thinks YouTube makes more people search for the company. Ask what would move first if that were true. Branded search activity or visits to a product page might respond before sales do. Find out how the measure is collected. Paid branded search impressions, for example, can change because bids or eligibility changed. Query volume can be closer to what you want if the question is how many people searched for the brand.

In a simulation, I compared two ways to predict branded search impressions. The first uses seasonality. The second also includes recent TV and YouTube spend, with older weeks given less weight. Both models learn from the first 78 weeks. In the final 26, the average absolute error goes from **9.65k to 3.57k impressions per week** when I add spend. The simulator was built with an effect of upper-funnel activity, so this tells us what a detectable pattern can look like when the relationship is present.

![Models with and without upper-funnel spend predict branded search impressions, with held-out weeks shaded](../figures/p4_fig1_proxy_validation.png)

*Figure 1. Both models were fitted before the shaded period. Compare the predictions with observed impressions when upper-funnel campaigns run in that period.*

In company data I would also ask whether the apparent response happens in the right order, whether it appears in more than one campaign, and whether the brand team raised spend ahead of sales it already expected. A weak result can mean that the proposed pathway is small, that the proxy is poor, or that different campaigns have been aggregated too heavily to separate them. The next step depends on which explanation is credible.

## Compare a flat model with a funnel model

A **flat additive model** gives each channel its own contribution to sales. It can be a useful starting point because the team can see which inputs drive each estimate. A **funnel model** explicitly represents an intermediate step, such as YouTube affecting brand interest before that interest affects sales. This makes an additional question possible: how much of the upper-funnel effect could travel through the intermediate step? It also introduces another relationship to estimate and defend.

Try three fits. Start with YouTube, Meta, and Search together. Refit without Search and see how the model redistributes credit. Then fit a version that links YouTube and Meta to a demand proxy and links the proxy and media spend to sales. Ask the channel teams which of those assumptions they recognize in how the campaigns actually ran.

I tried this on three simulated histories. In the first, YouTube and Meta build demand and Search responds to it. When Search comes out of the flat model, YouTube’s estimated return rises from **1.50 to 2.96**. In the second, Search follows its own calendar. Removing it barely moves YouTube, and the share assigned to baseline rises from about **67% to 81%**. In the third, we keep the channels’ underlying effects from the second case but put YouTube and Search on a common schedule. YouTube’s estimate jumps from **1.53 to 3.52** when Search is omitted, even though YouTube creates no Search demand in that simulation.

![Flat, Search-omitted, and funnel model estimates in three simulated worlds with demand mediation, independent schedules, or a shared campaign schedule](../figures/p4_fig2_flat_vs_funnel_ablation.png)

*Figure 2. The middle bar in each group shows what happens when Search is omitted. The dark ticks show the simulator’s effects with other channel spends fixed. In the first case, a decision that lets Search respond would include an additional pathway.*

That third case is why I’d use the comparison to start a conversation. A gain in upper-funnel credit is consistent with mediation, and it can also come from shared timing. A gain in baseline tells you that the intercept and other non-media terms can absorb the omitted activity in that comparison. Look at the actual schedules, the proxy, and the proposed action. If plausible flat and funnel models lead to the same budget decision, I’d keep the flat one. It is easier to explain, debug, and maintain. If the decisions differ, identify which pathway or assumption makes them differ and look for evidence that bears on it. [Meridian’s guide to control variables and funnel models](https://developers.google.com/meridian/docs/advanced-modeling/control-variables)

## How much of the answer came from the prior?

A stakeholder may see a careful decomposition of sales and ask how much of it really belongs in baseline. A steady channel illustrates the problem. If Podcast spends roughly the same amount every week, you can assign it a larger contribution and lower the baseline by a similar amount while still fitting much the same sales history. A prior can favor one of those decompositions. The fitted total alone gives you little reason to choose it.

In a four-channel simulation, I fitted saturating response curves with fixed shapes and changed only the prior location for Podcast. The mean estimates for Social barely moved. The Podcast estimate of **marginal ROAS**, the sales from one more dollar at its historical mean spend, ranged from **1.31 to 2.41**. The implied share of historical sales assigned to all media ranged from **45.5% to 53.1%**. Using those same response curves to allocate a **$52k weekly budget** moved the proposed Podcast allocation from **$12.5k to $18.9k per week**. Much of that proposed increase would take the channel above the spend levels that informed the fit.

![Three Podcast prior assumptions produce different marginal return estimates and model-based budget allocations](../figures/p4_fig3_prior_sensitivity.png)

*Figure 3. The left panel compares how much the inferred returns move for Social and Podcast. The right translates that uncertainty into three different allocations under the same spending constraints.*

This is the comparison I’d bring to finance. If plausible assumptions produce materially different actions, check four things. **Omitted confounders** can affect spend and the outcome together. **Model specification** matters when the baseline, carryover window, or saturation curve has to account for patterns it was never designed to represent. **Data granularity** can hide useful differences between markets or campaigns. **Limited identification** means the available data barely distinguishes competing explanations even after those checks. Each points to a different remedy.

If the recommendation holds across the credible models, report the range of channel estimates and the assumptions that matter for it. You can proceed more comfortably on the shared recommendation while planning future tests for uncertainties that would affect a larger or different decision.

### When an important driver is missing

Start with the decision the company made at the time. For example, if the team increased bids when it expected demand to rise, ask what it looked at before it set those bids. A planning forecast, search-query measure, or promotion calendar can sometimes approximate the missing information. Check whether the candidate signal could itself be affected by the media you want to measure.

You can also ask how strong the omitted relationship would have to be to change the decision. Refit under a plausible range of relationships between the missing driver, spend, and sales, and report when the recommendation flips. A flexible baseline can absorb some unmeasured changes, but how much it absorbs affects the estimated media shares. A latent component can represent a pattern you do not observe directly. Giving it a name such as “demand” takes additional information or assumptions that connect it to demand.

## Use uncertainty to decide what to measure

One useful diagnostic is **prior-to-posterior contraction**, the reduction in variance between the prior and the fitted distribution. In the linear example below, Search’s variance shrinks by about **99%**, while Display’s shrinks by about **22%**. Display usually runs alongside Social, giving the model less independent variation to work with. A large reduction tells you that the data narrowed the estimate under this specification. Search makes the limit concrete: its tight 90% interval of **0.52 to 0.79** still misses the simulated true value of **0.85**.

![Prior and posterior intervals for four channels alongside a plot of estimated return and uncertainty](../figures/p4_fig4_identifiability_matrix.png)

*Figure 4. The left panel compares the actual prior and posterior intervals. The right panel combines estimated return with uncertainty using illustrative thresholds. Set real thresholds with finance using margins, costs, and the size of the decision.*

For Podcast, I’d ask whether the team can keep the same quarterly budget and arrange weeks with distinctly different spend. In the simulation, one schedule spends **$12k each week**. The other alternates blocks at **$20k and $4k**, with a **$12k** balancing week in each quarter. Both spend **$312k over 26 weeks**. The other channels and outcome shocks are shared in the two simulated cases. By the end, the width of the **90% interval** is **0.50** with the pulsed schedule and **2.29** with the flat one, a **78% reduction** in this example. The model was correctly specified for a linear response in this simulation. In a real test, timing, carryover, saturation, and other campaigns can change what the comparison tells you.

![Posterior interval widths over two quarters of equal-budget constant or pulsed Podcast spend](../figures/p4_fig5_active_learning_loop.png)

*Figure 5. The experiment gives both schedules the same total spend in each quarter. The lines show how much uncertainty remains as new weeks are added.*

This is a fixed test schedule. You can turn it into an ongoing learning process by using each result to choose the next test. For a nearly flat channel, plan a spend contrast. For channels that always launch together, try staggering them or use a geo holdout. Decide with the channel lead what can realistically change without disrupting the rest of the plan.

## End the review with an agreement

I’d leave the meeting with a decision and a measurement plan. For the decision, write down the proposed change, what it depends on, and where the team sees meaningful disagreement. For the test, record who owns it, the spend contrast, the comparison group or schedule, the outcome, the period over which you’ll measure it, and which result would trigger a budget change. Bring the results back before the next allocation. If the model or the campaign plan changes, revisit the assumptions with the same people.

This is why stakeholder involvement matters from the start. The people who ran the campaigns can tell you why spend changed. The people responsible for the budget can tell you what they would need to see to change it. The model gives them a shared place to examine the assumptions, decide what the data support today, and agree on what evidence to collect next.

[Part 3: Using domain knowledge and experiments](../part-3/) · [Series guide and reproduction instructions](../reproducibility/)
