---
title: Using domain knowledge and experiments
description: Use prior knowledge and lift experiments to inform the model and see where uncertainty remains.
---

Say your first model gives Paid Search a return of about $3.60 in sales per extra dollar of spend. The Search lead thinks the number is too high. It includes a lot of people who were already looking for the brand. Finance wants to know what number to put in the budget.

Before changing the estimate, ask what the team knows and how it knows it. “People tend to search after they see a TV campaign” is a hypothesis about how demand moves through the business. “We previously varied Search spend and measured the change in sales” is evidence about a specific change in spend, for a specific group and period. Both can inform a model. They enter it in different ways.

## Put the assumption where it belongs

Some assumptions determine which paths the model allows. If TV creates demand and higher demand creates more paid-search opportunities, you can represent those links in a causal diagram. The arrows are useful in a stakeholder meeting because everyone can point to the exact part of the explanation they disagree with. They also tell you which variables may sit between a channel and sales. If you hold one of those variables fixed, you can remove part of the very effect you set out to measure.

Other assumptions concern the shape or timing of the response. You might expect a retargeting campaign to saturate quickly because it reaches a limited audience. You might allow TV to carry over for a few weeks while starting with a short or zero adstock for Branded Search. That last choice is worth checking with the Search team. Customers can take time to convert, and apparent carryover can also come from persistent demand. Try a plausible range when the choice affects the result.

![A proposed graph from TV to brand demand and Search, alongside two possible saturation curves](../figures/p3_fig1_domain_assumptions.png)

*Figure 1. The left panel lays out a possible direction of influence. The right panel shows what different saturation assumptions imply as spend rises.*

A **prior** describes which parameter values you consider plausible before fitting the current outcome data. For example, a nonnegative prior confines a channel’s coefficient to positive values or zero. That can be a reasonable simplifying assumption for an expected sales effect under a specified intervention. If harm is plausible at the relevant spend level, allow the model to express it. A sign constraint can prevent an unstable fit from assigning a negative effect. A positive estimate can still reflect confounding.

Be precise about what a prior applies to. In a linear spend model, a coefficient gives a constant sales change per dollar. Once you fit an adstock and saturation curve, the coefficient is generally a scale parameter. A prior on the extra sales from a $10k spend increase should be applied to the model’s answer to that same $10k scenario. Applying it directly to the curve’s scale can mean something quite different.

## What changes after the model sees the data?

A Bayesian model combines the prior with the **likelihood**, which describes how compatible the observed data are with different parameter values under the model. The resulting **posterior** is proportional to the prior times the likelihood. With useful independent variation in spend, many initially plausible values can become hard to reconcile with the observations. With a nearly flat budget, a wide range of effects can still explain the data. A narrow prior can make a posterior look precise in either case.

The animation uses **Markov chain Monte Carlo (MCMC)** to draw values from that posterior. The sampler moves through plausible combinations of channel effects, taking account of the fact that changing one effect can change what fits for another. The moving dots are draws from one chain after warm-up. The growing histogram shows where that chain spends its time. In the example, Search and TV have much more variation in spend than the Podcast channel, and their posterior ranges are much narrower.

![Animation of retained posterior draws for Paid Search, TV, and a nearly constant Podcast channel](../figures/p3_fig2_mcmc_sliders.gif)

*Figure 2. The dashed curve shows the prior. The histogram builds from 1,200 retained draws from one chain. Podcast remains far more uncertain than the other two channels.*

For an analysis you intend to use, inspect traces across chains and use diagnostics such as rank-normalized \(\hat R\) and effective sample size. Those checks help you tell whether the sampler explored its target distribution. To assess the target itself, look at the model assumptions, the fit to relevant features of the data, and how the estimates respond to plausible alternatives. [MCMC diagnostics and rank-normalized \(\hat R\)](https://arxiv.org/abs/1903.08008)

## What can an experiment tell the MMM?

Start with the exact change the experiment measured. Which campaign changed, by how much, in which audience or market, and over what period? A geo test that cuts Search spend by 20% estimates the effect of that cut in the tested markets. An MMM might be asked to estimate sales if Search went to zero nationwide. Connecting the two requires assumptions about the response at other spend levels and about how well the test travels across markets and time. Give the calibration enough uncertainty to reflect those assumptions. Reserve a separate experiment for validation when you have one. [Meridian’s guide to calibrating treatment priors](https://developers.google.com/meridian/docs/advanced-modeling/roi-priors-and-calibration)

Here are four designs I’d discuss with the teams who can change the campaigns.

- **Randomized lift test.** Assign eligible users or markets to different ad conditions and compare their outcomes. Randomization makes the groups comparable in expectation. Check that the campaign change actually reaches the assigned group and that spillovers between groups are small enough for the intended comparison.
- **Geo holdout with difference-in-differences.** Compare how sales changed in the treated market with how they changed in a comparison market. The central assumption is that, absent the intervention, their outcomes would have changed in parallel. In the simulated example, taking the difference between markets week by week removes the shock they share. The interval assumes the resulting weekly gaps are independent. Real market data often calls for inference that respects serial dependence and how markets were assigned or selected.
- **Synthetic control.** When no single comparison market is suitable, combine several untreated markets with weights chosen to match the treated market before the intervention. A good match gives you a candidate comparison. Check whether it tracks the treated market in a reserved pre-period, whether the donor markets were exposed, and whether the same procedure finds apparent effects in placebo markets.
- **Interrupted time series.** When the whole market changes at once, use the pre-change relationship with an unaffected benchmark to forecast what sales would have been without the change. The estimate depends on that relationship carrying forward and on the absence of another change at the same time that the model fails to account for. This is especially important when the budget change coincides with a product launch or promotion.

[Serial dependence in difference-in-differences](https://academic.oup.com/qje/article-abstract/119/1/249/1876068) · [Randomized paired geo experiments](https://research.google/pubs/robust-causal-inference-for-incremental-return-on-ad-spend-with-randomized-paired-geo-experiments/)

![Simulated difference-in-differences and synthetic-control comparisons showing estimated changes relative to comparison series](../figures/p3_fig4_did_and_synthetic_control.png)

*Figure 3. In the first example, the treated market gains $18.79k per week relative to its comparison. The approximate 95% interval is $16.37k to $21.21k. In the second, the estimated sales loss after pausing out-of-home advertising is $21.78k per week relative to the weighted donor markets.*

![A forecast of sales after an intervention from a model fitted to pre-intervention data](../figures/p3_fig5_bayesian_its.png)

*Figure 4. The interrupted time-series example estimates $211.1k in cumulative extra sales, with a 95% credible interval of $175.5k to $248.2k. The simulator added $198k. The band describes uncertainty under the assumed counterfactual model.*

## What if the experiment and the MMM disagree?

In a simulated sales history, high demand pushes up both Search spend and sales. Paid Social spending also influences Search spending. A regression that omits demand gives Search a slope of about **3.60** and gives Social much less credit than its known effect with Search spending held fixed. A weak nonnegative prior barely changes the results.

I then give Search a hypothetical experiment-informed prior centered at **1.50**, with a standard deviation of **0.09**, leaving the other priors unchanged. The effect I’m comparing is extra sales per extra dollar of a single channel with the other channel spends fixed. This matters for Social because allowing Search to respond would bring an additional pathway into the comparison. The Search prior is an input to the simulation example. The three intervention examples above illustrate designs that could produce calibration evidence for an actual business.

![A nonnegative prior and a comparison of the Search prior, historical regression approximation, and sampled posterior](../figures/p3_fig3_bayesian_updating.png)

*Figure 5. The left panel shows the effect of truncating a normal prior at zero. The right compares the illustrative Search prior with a normal approximation around the unadjusted regression estimate and the sampled posterior from the full model.*

Search’s posterior mean falls to **1.90**. Social’s rises from **0.76 to 1.52**, although its own prior stays the same. The same sales now need to be explained with less credit assigned to Search. Across the three channels, mean absolute error against the simulator’s fixed-spend slopes falls from **1.20 to 0.35**. Yet Search’s 90% credible interval, **1.75 to 2.06**, still misses the true value of **1.45**. The prior has reduced a problem that the likelihood still contains.

![Estimated channel effects before and after Search calibration plotted against the simulator's effects and intervals](../figures/p3_fig6_calibrated_mmm_recovery.png)

*Figure 6. The dark diamonds mark the simulator’s effects with other channel spends fixed. Compare each diamond with its blue posterior interval to see what the calibration leaves unresolved.*

In a project review, I’d put the experiment and the historical model side by side before combining them. Did they measure the same population and spend change? Does the model leave out a demand driver? How much does the budget recommendation move if the experimental evidence gets less weight? Those are more productive questions than whether the posterior looks reasonable in isolation.

[Part 2: What can we learn from past spending?](../part-2/) · [Part 4: Choosing a model and deciding what to test](../part-4/)
