---
title: Further examples and reproducibility
description: Additional simulations, saved results, and instructions to reproduce the figures in the MMM series.
---

## Further examples from the Part 1 simulation

- **Omitting business events.** The simulated store spent more on Paid Search around Black Friday and more on Paid Social after the product launch. When the regression omits those events, its estimate of media’s share of sales rises from 20.9% to 72.6%. The simulator’s share is 24.4% of expected sales. This comparison shows what can happen when spending and business events move together. [Contribution estimates with and without the controls](../figures/p1_fig2_missing_controls_bias.png)
- **Seeing seasonality and carryover in more detail.** The simulation’s annual pattern combines a 52-week cycle and a 26-week cycle. Geometric adstock gives the current week the most weight, while the illustrated Weibull weights let the response to a campaign peak later. The response curves also show how a concave logistic curve differs from a Hill curve with an initially rising slope. [Seasonal components](../figures/p1_fig3_seasonality_fourier.png) · [Carryover and saturation alternatives](../figures/p1_fig4_adstock_saturation.png)
- **Checking predictions on later weeks.** The full regression has an in-sample \(R^2\) of 0.96 and a mean absolute error of $5.33k per week. Fitting on the first 78 weeks and predicting the final 26, with their actual spend and event calendar supplied, gives a mean absolute error of $6.98k. This checks predictions conditional on those inputs. A budget change raises the separate question of what spending would cause. [Simulation metrics](./metrics.json)
- **Comparing weekly allocations.** The simulated sales response curves favor shifting part of a fixed $43.8k weekly budget into TV. They project $59.24k in weekly media-driven revenue, up from $48.17k. Both allocations are held constant long enough for earlier spending to fade from the adstock calculation. This is a scenario under the supplied curves and channel bounds. [Steady-state budget comparison](../figures/p1_fig5_budget_reallocation.png)

## Reproduce the examples

The figures and metrics were generated with Python 3.11.4, NumPy 1.26.2, Matplotlib 3.8.2, and Pillow 10.4.0. Download and extract the [simulation source and saved results](./mmm-reproduction.zip). From the extracted `mmm-reproduction` directory, run:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy==1.26.2 matplotlib==3.8.2 Pillow==10.4.0
MPLBACKEND=Agg python scripts/run_all.py
MPLBACKEND=Agg python scripts/audit_series.py
```

The runner writes 26 PNGs, one GIF, and [the simulation metrics](./metrics.json). Each example uses fixed simulation settings. The audit regenerates results in a temporary directory, compares the metrics, checks the saved assets and relative links, and verifies budget and accounting invariants. It leaves the series files untouched.

The `src/mmm_series/` directory in the download contains one module per part. The shared modules implement adstock and saturation, the constrained budget optimizer, a Gibbs sampler for linear Bayesian MMMs, and the intervention examples. The animation shows retained draws after warm-up. The supplied sampler reports classical split \(\hat R\), which is a check on the chains under the specified model.
