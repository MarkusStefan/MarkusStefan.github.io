---
title: Getting started with a regression
description: Build an MMM from a linear regression, adding trend, seasonality, business events, and the effects of earlier advertising.
---

> “Half the money I spend on advertising is wasted. The trouble is I don’t know which half.”
>
> [Attributed to John Wanamaker](https://quoteinvestigator.com/2022/04/11/advertising/)

It’s the monthly marketing meeting. The report gives Paid Search credit for a large share of sales. Someone from the brand team asks what TV is doing. A colleague in finance asks how many of those customers would have bought anyway.

The click report tells you which ads customers clicked before buying. It’s harder to see what happened before those clicks. A customer who searched for your brand after seeing a TV campaign may already have been on their way to buying. Another may have found you because the Search ad appeared. Both purchases can look the same in a click report. Meanwhile, a promotion or a change in price can move sales and ad spending in the same week.

A **marketing mix model**, or MMM, takes the weekly sales history as its starting point. For each week, it estimates how much of the total comes from the usual level of business, how much is associated with events like promotions, and how much it assigns to advertising. Once you understand how it puts those pieces together, you can ask what might happen with a different advertising budget. That takes assumptions about cause and effect, which we’ll get to in [Part 2](../part-2/).

This is the guide I wish I’d had when I started working on MMMs. We’ll use two years of weekly sales from a simulated online store. It runs TV, Paid Social, and Paid Search, holds a Black Friday sale each year, and introduces a new product in its second year. I fitted an MMM to that history. The first chart shows how the fitted model divides weekly sales among the different components. Each band shows the amount assigned to one component that week. Near the end of the second year, the model assigns both a burst of sales to Black Friday and a dip to the week after.

![Stacked fill chart of fitted weekly sales from baseline, the product launch, paid media, and Black Friday, with observed sales overlaid](../figures/p1_fig1_ecosystem_fit.png)

*Figure 1. The black line shows observed sales in the simulation. The dashed blue line shows fitted sales, and the dotted marker identifies week 99.*

Zoom in on week 99, just after the second Black Friday sale. The waterfall starts at the fitted baseline. It adds the contributions assigned to the product launch and paid media, then subtracts the drop the model associates with the end of the sale. The last bar is the model’s estimate of total sales for that week.

![Waterfall chart adding the product launch and paid media to baseline sales and subtracting the post-Black-Friday dip to reach fitted sales for week 99](../figures/p1_intro_contribution_waterfall.png)

*Figure 2. Each floating bar changes the running total. The downward step is the fitted dip after the promotion.*

## A regression with one input

Start with TV. Let *y(t)* be the sales we observed in week *t* and *x(t)* be what we spent on TV that week. Both are in thousands of dollars. A straight-line model gives us a prediction *ŷ(t)* for each week.

**ŷ(t) = β₀ + βx(t)**

The intercept *β₀* is the model’s prediction at zero TV spend. The coefficient *β* is the slope of the line. If *β* is 2, the model predicts $2k more in weekly sales for each additional $1k of TV spend, wherever you start on the line.

How do we choose the intercept and slope? Each week gives us a prediction and a **residual**, the difference *y(t) − ŷ(t)*. In **ordinary least squares**, we choose the coefficients that make the sum of squared residuals, **∑ₜ [y(t) − ŷ(t)]²**, as small as possible across the weeks we fit. A good line can summarize how spend and sales move together. If the store tends to run TV in its busiest weeks, some of the slope may reflect when the ads ran.

## Baseline and seasonality

A business usually has some sales to start with. Customers return, people find the store, and existing products keep selling. That usual level can drift upward as the business grows. The part that drifts is the **trend**. The part that returns at similar times of year is **seasonality**. In our store, the two together form the **baseline**.

![The store’s slow upward trend and a baseline that rises and falls around it over two years](../figures/p1_intro_baseline.png)

*Figure 3. The dashed line shows the underlying trend. The blue curve adds the repeating seasonal pattern. Both are components specified in the simulation.*

To let the baseline change over time, add a trend and two repeating patterns to the intercept. Write *B(t)* for the baseline and set *ω = 2π / 52* so that the first pattern completes a cycle every 52 weeks.

**B(t) = β₀ + δt + a₁ sin(ωt) + b₁ cos(ωt) + a₂ sin(2ωt) + b₂ cos(2ωt)**

The term *δt* lets the usual level of sales rise or fall by a fixed amount each week. The first sine and cosine pair repeats every year. The second repeats every 26 weeks, giving the model more flexibility within each year. Fitting the coefficients *a₁, b₁, a₂,* and *b₂* lets the data determine when the seasonal peaks and dips occur and how large they are.

Some MMM reports use *baseline* for all non-media sales. Here I use it for the trend and repeating seasonality, and show specific business events separately. That makes it easier to see why a single week can depart sharply from the usual pattern.

## Business events and controls

Think about the store’s Black Friday sale. Some customers delay their purchases until the discounts begin. Sales jump in the promotion week, then fall because some customers have already bought what they needed. A new product can change sales in a different way. If the store keeps selling it after launch, the increase can persist from that week onward.

![The simulated Black Friday dip, spike, and dip alongside the sustained increase after the product launch](../figures/p1_intro_controls.png)

*Figure 4. Each panel shows a change to the baseline. Black Friday affects a handful of weeks. The launch adds $24k per week in the simulation from week 60 onward.*

We give each event a **control variable** *cₖ(t)* and a coefficient *γₖ*. The launch variable is zero before the product goes on sale and one from week 60 onward. Its coefficient is the change in predicted weekly sales when that indicator switches on, with the other inputs held fixed. Black Friday gets separate inputs for the weeks before, during, and after the sale. The pre-sale and post-sale inputs are stronger in the week closest to the promotion and zero outside their windows.

Together those variables contribute **C(t) = ∑ₖ γₖ cₖ(t)**, where the sum runs over the business controls. The model’s non-media component is *B(t) + C(t)*. The same setup can represent a price change or an outage. This is where the business calendar matters. The regression needs a column for each event you want it to account for explicitly.

## A regression with several media channels

Give TV, Paid Social, and Paid Search a spend column each. Write *xⱼ(t)* for the spend on channel *j* in week *t*. Predicted sales now include the baseline, the controls, and one spend term per channel.

**ŷ(t) = B(t) + C(t) + ∑ⱼ βⱼ xⱼ(t)**

We still fit the coefficients together by least squares. Each *βⱼ* gives the modeled change in sales per extra dollar on that channel, holding the other inputs fixed. Last week’s ads may help sell something this week, and another $1k may matter more at a low spend level than at a high one. Both cases call for a different media term.

## Adstock makes earlier weeks count

A TV campaign goes quiet on Monday. Some people who saw it last week may still buy this week. A model that uses only this week’s spend would give those earlier ads no weight in this week’s prediction.

**Adstock** carries part of that activity forward. In **geometric adstock**, each week back gets a fraction *α* of the weight of the week before it. For one channel, start with a weight of 1 for the current week, *α* for the previous week, and *α²* for the week before that. Continue the pattern eight weeks back to get the adstock value *A(t)*.

**A(t) = [x(t) + αx(t − 1) + … + α⁸x(t − 8)] / [1 + α + … + α⁸]**

The denominator makes the weights add to one, so adstock is still measured in thousands of dollars. We assume zero spend before the start of the simulated history. A value of *α* closer to 1 gives older weeks more weight. At *α = 0*, adstock is just this week’s spend.

![Grey bars for weekly TV spending and a blue adstock line that remains elevated after the campaign ends](../figures/p1_intro_adstock.png)

*Figure 5. TV spending rises during a campaign in weeks 14–17 and drops in week 18. The adstock comes down more gradually because the earlier weeks still carry weight.*

For a calculation with just two weeks, suppose we spent $30k last week and zero this week. If last week gets half the current week’s weight, the weighted average is **(0 + 0.5 × 30) ÷ (1 + 0.5) = $10k**. The plotted example uses nine weeks and *α = 0.65*.

## Saturation changes what another dollar buys

A campaign that reaches people for the first time may add a lot of sales. As you reach more of the audience, additional spending may mostly reach people who have already seen the ad. A **saturation curve** lets the model represent a response that flattens at higher levels.

The TV example uses a **Hill curve**. For an adstock value *a*, the function *H(a)* gives a fraction of the channel’s response ceiling.

**H(a) = aˢ / (Kˢ + aˢ)**

At *a = K*, the numerator is half the denominator, so *K* is the **half-saturation level**. The exponent *s* shapes the curve. The TV term in the regression becomes **β × H(A(t))**. Since *H(A(t))* is a fraction, *β* now has units of weekly sales. It gives the contribution the curve approaches at very high adstock. To estimate what another dollar buys, compare the modeled sales under the two spend plans, including any weeks affected by carryover.

![A Hill response curve for TV with half-saturation at $16k adstock and an upper limit of $46k in modeled weekly sales](../figures/p1_intro_saturation.png)

*Figure 6. At $16k in adstock, the simulated TV contribution is half its $46k ceiling. A $1k increase in adstock adds less on the flatter part of the curve than on its steepest part.*

The curve expresses an assumption about the relationship between advertising and sales. If the store always spent close to the same amount, the observed history would give us little information about the curve far from that range.

## From the TV budget to weekly sales

Look at **week 18** in the three panels below. TV spend has fallen to **$1.07k**. After weighting the preceding campaign weeks, TV adstock is still **$17.77k**. With *K = 16* and *s = 2.2*, the Hill curve gives about **56%** of TV’s **$46k** response ceiling. Using the unrounded values, that comes to **$25.65k** in modeled TV sales. Add **$199.66k** from the baseline, business events, and other channels to get **$225.31k** in expected sales that week.

![Three aligned plots showing TV spend and adstock, the response fraction, and expected sales before and after the TV contribution](../figures/p1_intro_tv_pipeline.png)

*Figure 7. Follow the dotted line through week 18. In the bottom panel, the space between the two sales lines is the TV contribution. The plots use the simulator’s inputs and parameters for this example.*

## The full marketing mix model

Return to the regression with three spend columns. Replace each raw spend value *xⱼ(t)* with *Hⱼ(Aⱼ(t))*, the result of applying that channel’s adstock and saturation settings. Those transformed columns are the media terms in the model behind the opening charts.

**ŷ(t) = B(t) + C(t) + ∑ⱼ βⱼ Hⱼ(Aⱼ(t))**

Adstock spreads the modeled response to a spend change over several weeks. The Hill curve makes that response nonlinear in raw spend, so the size of the response depends on where the channel is on its curve. Once the adstock and saturation settings are fixed, each transformed spend column is known. The equation is still linear in the coefficients we fit, so ordinary least squares works just as it did for the first line. I supplied the simulator’s own transformation settings for this fit. With company data, those settings are themselves uncertain and need to be chosen or estimated.

The business controls make a visible difference. In this simulation, Paid Search spend rises around Black Friday. Fit the model without the promotion and launch terms and it assigns Search about **39% of fitted sales**. Put those terms back and Search’s share drops to **4%**. The sales and spend history are the same in both fits. The event columns give the model another way to account for the weeks when Search spend and sales rose together. [Comparison of the two fits](../figures/p1_fig2_missing_controls_bias.png)

The fit gives us something concrete to review with the people who know the business. On a first project, I’d bring one KPI, a weekly spend history, and a calendar of campaigns and major business changes. I’d ask whether the model has a sensible account of what happened in the weeks everyone remembers.

A historical fit also leaves a question open. If Search spend and sales both rise during a busy week, how much of that increase would disappear if the store spent less on Search? [Part 2 looks at what it takes to answer that question.](../part-2/)

[Series guide, reproduction instructions, and further examples](../reproducibility/)
