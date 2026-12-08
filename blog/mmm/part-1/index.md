---
title: Getting started with a regression
description: Build an MMM from a linear regression, adding trend, seasonality, business events, and the effects of earlier advertising.
---

> “Half the money I spend on advertising is wasted. The trouble is I don’t know which half.”
>
> [Attributed to John Wanamaker](https://quoteinvestigator.com/2022/04/11/advertising/)

It’s the monthly marketing meeting. The click report gives Paid Search credit for a large share of sales. Someone from the brand team asks what TV is doing. A colleague in finance asks how many of those customers would have bought anyway. A customer who searched for your brand after seeing a TV ad may look the same in the click report as someone who first found you through Search.

A **marketing mix model** (MMM) relates a business outcome to marketing activity and other things that can move it. You start by choosing the outcome you want to understand. It could be orders, revenue, or new accounts. Here the **key performance indicator**, or KPI, is weekly sales revenue.

This is the guide I wish I’d had when I started working on MMMs. We’ll use two years of weekly data from a simulated online store. Start with two columns, TV spend and sales, and one row per week. What can we learn from just those two columns?

## A straight line from TV spend to sales

Call the sales we observed in week \(t\) \(y(t)\) and the TV spend that week \(x(t)\). Both are in thousands of dollars. Fit a straight line to get a prediction \(\hat y(t)\) for each week.

$$
\hat y(t) = \beta_0 + \beta x(t)
$$

The intercept \(\beta_0\) is where the line meets the sales axis, at zero TV spend. The coefficient \(\beta\) is the slope. If the slope were 2, the model would predict $2k more in weekly sales for another $1k of TV spend. That increase would be the same whether you went from $5k to $6k or from $25k to $26k.

To fit the line, compare its prediction with actual sales in each week. The difference \(y(t) - \hat y(t)\) is the **residual**. **Ordinary least squares** chooses the intercept and slope that minimize \(\sum_t [y(t) - \hat y(t)]^2\), the sum of those squared differences across the training weeks. If TV tends to run when the store is already busy, the fitted slope can reflect that timing too.

The store also advertises on Paid Social and Paid Search. Give each channel its own spend column \(x_j(t)\) and slope \(\beta_j\). The sum below runs over those three channels. Each slope describes how predicted sales change with that channel’s weekly spend when the other inputs are held fixed.

$$
\hat y(t) = \beta_0 + \sum_j \beta_j x_j(t)
$$

## Business events become control variables

Suppose we look at the store’s Black Friday week. Search spend goes up, and so do sales. The store is also offering discounts. With only spend columns, the model has no term for the sale itself. Start with the business calendar and turn the events you know about into weekly inputs.

For Black Friday, use separate inputs for the lead-up, the sale week, and the weeks after it. Some customers wait for the discounts, then buy earlier than they otherwise would. Separate inputs let the model represent a dip before the sale, a jump during it, and a dip afterward. For a product launch, use an indicator that is zero up to week 59 and one from week 60 onward. The launch coefficient is the change in predicted weekly sales when that indicator switches on, with the other inputs held fixed.

![The simulated Black Friday dip, spike, and dip alongside the sustained increase after the product launch](../figures/p1_intro_controls.png)

*Figure 1. The simulator gives Black Friday a short-lived effect and the product launch a sustained $24k increase in weekly sales from week 60.*

These inputs are **control variables**. Write \(c_k(t)\) for a control and \(\gamma_k\) for its fitted coefficient. Their contribution is \(C(t) = \sum_k \gamma_k c_k(t)\). Put it alongside media spend in the same regression.

$$
\hat y(t) = \beta_0 + C(t) + \sum_j \beta_j x_j(t)
$$

The same idea works with a weekly price series or an indicator for an outage. A campaign manager can often tell you which changes to look for and when they happened. Which variables you should account for also depends on the effect you want to estimate. [Part 2 explains why.](../part-2/)

## Adstock carries earlier advertising into this week

Now suppose the TV campaign goes quiet on Monday. Some people who saw it last week may still buy this week. The regression above looks only at this week’s spend, so the TV term would fall as soon as the campaign stops. **Adstock** gives the model a way to include past spend.

With **geometric adstock**, give this week a weight of 1, last week a weight of \(\alpha\), and the week before that a weight of \(\alpha^2\). The TV example continues the pattern back eight weeks. Divide by the sum of those weights to get a weighted average, \(A(t)\), still in thousands of dollars.

$$
A(t) = \frac{x(t) + \alpha x(t-1) + \cdots + \alpha^8 x(t-8)}
            {1 + \alpha + \cdots + \alpha^8}
$$

Try it with just two weeks. Suppose TV spent $30k last week and zero this week, with \(\alpha = 0.5\). The adstock is \(\frac{0 + 0.5 \times 30}{1 + 0.5} = \$10\text{k}\). At \(\alpha = 0\), only this week’s spend counts. Values closer to 1 give past spend more weight relative to this week. The simulated history assumes zero spend before its first week.

![Grey bars for weekly TV spending and a blue adstock line that remains elevated after the campaign ends](../figures/p1_intro_adstock.png)

*Figure 2. TV spend drops in week 18. The adstock line falls more gradually because it still includes the campaign weeks. The plot uses \(\alpha = 0.65\) and a nine-week window, including the current week.*

Apply the same calculation with each channel’s own decay setting. In the regression, each media term now uses its adstock \(A_j(t)\) in place of its raw spend \(x_j(t)\).

## Saturation changes what another dollar buys

Adstock changes **when** spending can contribute to sales. If we simply multiply adstock by a fixed slope, another $1k of adstock still adds the same amount at every point. Think about a campaign that has already reached much of its audience. Putting more money into it may show the ad to many of the same people. We can represent that with a response curve that flattens at higher levels.

For TV, take the adstock value \(a\) and pass it through a **Hill curve**. Its result \(H(a)\) is a fraction of the channel’s response ceiling.

$$
H(a) = \frac{a^s}{K^s + a^s}
$$

When adstock equals \(K\), the fraction is one half. That makes \(K\) the **half-saturation level**. The exponent \(s\) shapes the curve. The media term becomes \(\beta \times H(A(t))\). Since the curve returns a fraction, the fitted coefficient \(\beta\) now sets the scale of the contribution in weekly sales dollars. With a positive coefficient, it is the ceiling the response approaches at high adstock.

![A Hill response curve for TV with half-saturation at $16k adstock and an upper limit of $46k in modeled weekly sales](../figures/p1_intro_saturation.png)

*Figure 3. At $16k of TV adstock, the simulated contribution is half its $46k ceiling. A further $1k of adstock buys less on the flatter part of the curve.*

To estimate what another dollar buys, compare the modeled sales under the two spending plans, including later weeks affected by carryover. If historical spend stayed within a narrow range, the curve well outside that range depends heavily on your assumptions.

## Trend and seasonality give the model a moving baseline

The intercept has stayed constant through all these changes. But a store can grow from year to year, and a busy stretch can return at the same time each year. If you leave those patterns out, an advertising campaign that runs during the busy stretch may pick up some of the credit. Give the usual level of sales room to move even when the media and event inputs are zero.

Start with a **trend**, \(\beta_0 + \delta t\). It lets the usual level drift by \(\delta\) each week. Add **seasonality** to represent regular peaks and dips around that trend. The model uses a sine and cosine pair that repeats every 52 weeks and a second pair that repeats every 26 weeks. Write \(\omega = 2\pi / 52\).

$$
\begin{aligned}
B(t) &= \beta_0 + \delta t + a_1 \sin(\omega t) + b_1 \cos(\omega t) \\
     &\quad {}+ a_2 \sin(2\omega t) + b_2 \cos(2\omega t)
\end{aligned}
$$

The fitted coefficients on those repeating inputs determine the timing and size of the peaks and dips. Here **baseline** means the intercept, trend, and repeating seasonality. The product launch and Black Friday still have their own terms in \(C(t)\).

![The store’s slow upward trend and a baseline that rises and falls around it over two years](../figures/p1_intro_baseline.png)

*Figure 4. The dashed line shows the simulator’s trend. The blue curve adds the repeating seasonal pattern.*

## The full marketing mix model

Replace the constant intercept with the baseline \(B(t)\), keep the controls \(C(t)\), and apply each channel’s adstock and saturation settings to its spend. The fitted sales in a week add up to

$$
\hat y(t) = B(t) + C(t) + \sum_j \beta_j H_j(A_j(t))
$$

Once the adstock and saturation settings are fixed, each transformed spend column is known. We can estimate the baseline, control, and media coefficients with the same least-squares method as before. The equation is linear in those fitted coefficients, while spending more can change modeled sales nonlinearly. I used the simulator’s own transformation settings for this fit. In a real project those settings need to be chosen or estimated too.

Follow **week 18** down the three panels below. TV spends **$1.07k** that week. The campaign earlier in the month keeps adstock at **$17.77k**. With \(K = 16\) and \(s = 2.2\), the Hill curve gives about **56%** of TV’s **$46k** response ceiling. Using unrounded values, that comes to **$25.65k** in simulated TV sales. Add **$199.66k** from the baseline, events, and other channels to get **$225.31k** in expected sales that week. These are the simulator’s components, so we can follow the calculation before looking at what the regression estimates from the sales history.

![Three aligned plots showing TV spend and adstock, the response fraction, and expected sales before and after the TV contribution](../figures/p1_intro_tv_pipeline.png)

*Figure 5. Follow the dotted line through week 18. The gap between the lines in the bottom panel is the TV contribution in the simulation.*

## Reading the fitted sales breakdown

Fit the regression to all 104 weeks and look at how it accounts for each week’s sales. The filled areas show the terms we built up above. Paid media groups the contributions from TV, Social, and Search. Find the dotted line at week 99, after the second Black Friday sale.

![Stacked fill chart of fitted weekly sales from baseline, the product launch, paid media, and Black Friday, with observed sales overlaid](../figures/p1_fig1_ecosystem_fit.png)

*Figure 6. The black line shows observed sales in the simulation. The dashed blue line shows fitted sales. The dotted marker picks out week 99.*

The waterfall shows the arithmetic for that week. Start at the fitted baseline. Add the launch and media contributions, then subtract the dip the model associates with the end of the sale. The last bar is about **$221.9k** in fitted sales.

![Waterfall chart adding the product launch and paid media to baseline sales and subtracting the post-Black-Friday dip to reach fitted sales for week 99](../figures/p1_intro_contribution_waterfall.png)

*Figure 7. The post-promotion dip lowers fitted sales even while the model assigns positive contributions to media and the product launch.*

Now take out the promotion and launch controls and fit again to the same sales and spend history. Paid Search’s share of fitted sales rises from about **4% to 39%**. The store spent more on Search around Black Friday, and removing the event columns gives the model fewer ways to explain that extra revenue. This is why I’d bring the campaign and business calendars to the first model review. The people who ran the campaigns can tell you what else changed in the weeks that drive your results. [Comparison of the two fits](../figures/p1_fig2_missing_controls_bias.png)

For a budget decision, there is still an open question. If the store spent less on Search during a busy week, how much revenue would it lose? [Part 2 looks at what it takes to answer that question.](../part-2/)

[Series guide, reproduction instructions, and further examples](../reproducibility/)
