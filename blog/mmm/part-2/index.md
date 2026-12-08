---
title: What can we learn from past spending?
description: See what demand, overlapping campaigns, and nearly constant budgets can hide in historical data.
---

If Search spending rises whenever sales rise, should you give Search more money? It depends on why the spending went up. The team may have chosen to spend more and brought in extra customers. Or customers may already have been more likely to buy, and the team spent more because more of them were searching. Both stories can produce the same pattern in a weekly report.

This is where learning about causality can make a first MMM feel harder to start. You can still build a regression and learn a lot from it. Start by asking what each result would have to mean for the decision you want to make. An **incremental effect** is the extra outcome caused by a change in activity, compared with what would have happened under a specified alternative. That alternative might be a smaller budget, a paused campaign, or a different allocation. Each is a different question.

## A third variable can drive both sides

On hot days people buy more ice cream and go swimming more often. If you only record ice cream sales and drowning incidents, you might find a strong association. Temperature explains why the two rise together. It is a **confounder** in the comparison because it influences both the input you are studying and the outcome.

In the toy example below, I generated 120 days in which temperature drives both variables. In a second simulation I assigned ice cream sales independently of temperature, leaving temperature to drive drownings as before. Causal inference texts use the **do operator** to indicate this kind of intervention. We replace the rule that determines a variable. A real price increase could lower sales while warm days still sell more ice cream, so the simulated assignment is a simpler intervention.

![Scatterplots of simulated ice cream sales and drowning incidents under temperature-driven and independent sales assignment](../figures/p2_fig1_ice_cream_intervention.png)

*Figure 1. The sample correlation falls from 0.85 to 0.17 when ice cream sales are assigned independently of temperature. In both cases the simulator gives ice cream sales zero effect on drownings.*

## Search can capture demand that another channel created

The same pattern can arise when more people are looking for your product. Their interest can increase sales and create more paid-search opportunities. If bids or budgets respond to that interest, Search spending rises too. In that case underlying demand confounds the relationship between Search spend and sales.

Now add TV to the picture. If TV increases demand, part of its effect on sales may travel through demand and part of that increase may travel through Paid Search. We call a variable a **mediator** when it sits on a path through which an effect is transmitted. Notice how the role depends on the question. Demand confounds the Search-to-sales relationship and mediates part of the TV-to-sales relationship. Controlling for demand can address one question while removing part of the effect you wanted to measure in the other.

![Causal diagrams showing temperature as a common cause and demand as both a common cause and a mediator in marketing](../figures/p2_fig2_causal_graphs.png)

*Figure 2. An arrow describes an assumption about what changes when its source changes. The marketing graph makes it possible to trace which paths remain open under different budget decisions.*

In 156 simulated weeks, I fitted sales on TV and Paid Search, with demand omitted. The regression explained **84% of the historical variation**. It attributed **$6.77 in sales to an extra Search dollar**, though Search actually adds **$0.85** in the simulator. The regression rewards Search for tracking the weeks when people were already more likely to buy.

![Historical regression slopes compared with simulated sales changes when other channel spending is held fixed](../figures/p2_fig3_search_bias.png)

*Figure 3. The simulator benchmarks hold the other channel’s spending fixed. The TV benchmark still includes sales that flow directly through newly created demand.*

Holding Search fixed is a business choice about what you plan to do. When I add $1k of TV spend in the simulator and hold Search fixed, sales rise by about **$3.92k**. If Search instead follows its usual bidding rule, it spends about **$0.56k more** on average and sales rise by **$4.39k**. The second number is sales per extra TV investment before counting the induced Search cost. In a fixed-budget reallocation, you would have to account for that cost and specify where the money comes from.

In another run of the same simulated system, I assigned Search spend independently of demand over 60 weeks. The raw correlation with sales fell to **−0.05**. The estimated sales effect was **−0.63 per extra dollar**, with an approximate 95% interval of **−4.10 to 2.83**. The simulator’s true value of **+0.85** is inside that interval. Random assignment gives the comparison a causal interpretation in expectation. With only 60 weeks, there is still considerable noise from all the other changes in sales. That’s a reason to consider the size of the spend contrast, the duration, and the source of outcome noise when you design a real test.

## Can the model tell the channels apart?

Sometimes you can account for the major demand drivers and still have trouble separating two channels. If YouTube and Paid Search always ramp up together, a model can explain a busy week with a large YouTube effect and a small Search effect, or the other way around. The forecasts can look similar for the combinations you’ve seen. A proposal to move money between the two exposes the difference.

Start with a correlation matrix. It shows which pairs of channels move together. Then look for overlap across several inputs at once. The **variance inflation factor**, or VIF, does this by predicting one input from the others. The calculation is \(\frac{1}{1 - R^2}\) for that prediction. If the others explain 80% of the input’s variation, its VIF is 5. Under the standard linear model, that corresponds to a fivefold increase in coefficient variance relative to an otherwise comparable design with uncorrelated predictors. Treat values such as 5 and 10 as prompts to investigate. For an MMM, inspect the transformed spend columns and relevant controls too. Adstock and common trends can change the overlap that the regression actually sees.

![Spend correlations and variance inflation factors for TV, Paid Social, YouTube, and Search](../figures/p2_fig4_collinearity_corr_vif.png)

*Figure 4. In this simulated design YouTube and Search have a correlation of 0.96 and VIFs of about 14. TV and Social have much less overlap with the other columns.*

With this spend schedule held fixed, I simulated 250 independent sales-noise draws. The fitted YouTube effect was negative in 10% of them despite a positive true effect. A conversation about staggering campaigns may be more valuable here than another round of tuning. Ask whether the teams can vary one channel while keeping the other on its usual schedule.

## Has this channel ever spent at a different level?

A channel can also be hard to estimate on its own. If it always spends exactly $20k a week, its weekly contribution under a linear model is a constant. The regression can shift that amount between the channel and baseline without changing a single prediction. Small deviations from a flat budget provide some information, although they may be tiny relative to normal sales noise.

![Width of the middle 95 percent of simulated return estimates as spend becomes flatter](../figures/p2_fig5_constant_spend.png)

*Figure 5. Each point summarizes 250 simulated fits at the stated level of spend variation. The vertical axis measures the spread of those estimates across simulations.*

Here, the middle 95% of fitted slopes spans **0.27** sales dollars per spend dollar at 45% relative variation and **4.21** at 3%. These are repeated-simulation spreads under a particular noise level. In practice I’d ask whether the company can learn from a past spend change, stagger campaigns in different markets, or arrange a short test. A channel can be valuable and still offer very little variation with which to estimate its value.

For a first MMM, I’d take these findings back to the people who set the budgets. Ask what they knew when they changed spend, what the model can reasonably assume, and whether a different estimate would change the next decision. That gives you a place to start while the strongest causal claims are still open.

[Part 1: Getting started with a regression](../part-1/) · [Part 3: Using domain knowledge and experiments](../part-3/)
