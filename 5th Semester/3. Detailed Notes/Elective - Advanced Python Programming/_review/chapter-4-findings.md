# Chapter 4 Review — Applied Statistics and Exploratory Analysis

**Mark weight:** 10 | **Questions answered:** 4/4 (Q4 has 4 sub-parts) | **File:** `Solutions/Chapter-4-Statistics-and-Exploratory-Analysis.md`

Coverage of the question bank is complete. All four short-note sub-parts in Q4 are present. Both major algorithmic libraries the syllabus calls out (`scipy.stats`, `statsmodels`) appear by name. The largest issue is fabricated sample-output numbers in Q1 — the claimed covariance and correlation don't match what the code actually produces. Stray Ch5 stub at the bottom matches the recurring artifact pattern from Ch3.

---

## 🔴 Errors

### E1. Stray "Chapter 5" header at end of file (lines 884–888)

```
# Chapter 5: Data Visualization and Storytelling

---
```

Same artifact as Ch3. Ch5 has its own file. Delete the trailing block (lines 883–889). Identical fix needed in Ch5 (which has a Ch6 stub).

### E2. Q1 — Sample output numbers don't match the actual code (lines 131–138)

The sample-output block claims:

```
Covariance between Study Hours and Exam Scores: 87.94
Pearson Correlation: 0.9968
```

Hand-checking with the data given (`study_hours = [2,3,5,7,8,10,12,14,15,18]`, `exam_scores = [45,50,55,65,70,78,85,88,92,96]`):

- mean(X) = 9.4, mean(Y) = 72.4
- Σ(xᵢ − x̄)(yᵢ − ȳ) = 864.40
- pandas `cov()` uses `ddof=1` → covariance = 864.40 / 9 ≈ **96.04**
- σ_X ≈ 5.337, σ_Y ≈ 18.228 → r ≈ 96.04 / (5.337 × 18.228) ≈ **0.987**

Neither claimed number (87.94 / 0.9968) is what the code prints. The example was either typed from memory or copy-pasted from another dataset. **Fix:** Run the cell and replace the sample output with the actual values. If you want a correlation closer to 0.997, change one or two y-values to make the linear fit tighter (or reduce the noise term entirely).

The skewness/kurtosis numbers are written as approximations (`~0.0`, `~3.5`) so they don't have the same problem, but the precise covariance/correlation lines do.

---

## 🟡 Gaps

### G1. Syllabus 4.2 — Probability review and sampling are not directly addressed

Syllabus 4.2 reads "**Probability review, sampling, and hypothesis testing**." The answer file covers hypothesis testing thoroughly (Q4d), but probability and sampling are absent. No question in the bank forces this, but a viva examiner reading from the syllabus may ask:

- *"What is sampling? Name and contrast SRS, stratified, and cluster sampling."*
- *"Define a probability distribution. What's the difference between PDF and PMF?"*

**Recommend:** Add a brief subsection at the top of Q4d titled **"Probability and Sampling Recap"** (~20 lines) — a one-paragraph definition of probability distributions (discrete vs continuous, PMF vs PDF), a 4-row table contrasting sampling methods (SRS / stratified / cluster / systematic), and a one-line note that hypothesis testing builds on these foundations. This satisfies the syllabus point without inventing a new question.

### G2. Q2 — `AutoEDA.normality_test()` should annotate sample-size limit

`Chapter-4-Statistics-and-Exploratory-Analysis.md:349–350`:

```python
if len(sample) > 5000:
    sample = sample.sample(5000, random_state=42)
```

The Shapiro-Wilk test becomes unreliable for `n > 5000` (and `scipy` warns). The code subsamples — good — but doesn't tell the reader why. Add a one-line comment: *"Shapiro-Wilk's p-value becomes unreliable beyond ~5000 samples — subsample for stability."* For `n > 5000`, the **Anderson-Darling** or **Kolmogorov-Smirnov** test is generally preferred; mentioning that as an alternative would round out the answer.

### G3. Q4a — Linear Regression assumptions list is fine; missing a residual diagnostic plot

The answer enumerates the five OLS assumptions correctly (linearity, independence, homoscedasticity, normality of residuals, no multicollinearity) — but doesn't show how to *check* them. For a 10-mark chapter, this is a low-effort, high-value addition: 5–10 lines plotting `model.resid` against fitted values (homoscedasticity check) and a Q-Q plot (`sm.qqplot(model.resid, line='s')`) for residual normality. The `statsmodels` import is already there.

### G4. Q4b — Trend Analysis lacks ADF / KPSS stationarity test

Trend analysis on time series typically pairs trend identification with a **stationarity test**. The current answer shows decomposition but doesn't reach for the Augmented Dickey-Fuller (`statsmodels.tsa.stattools.adfuller`) or KPSS test. One 6-line snippet on ADF would round it out — and time-series stationarity is a frequent viva topic.

---

## 🟢 Polish

### P1. Q1 question wording — preserve "skweness" verbatim per CLAUDE.md style

The bank reads `Explain covariance, skweness, correlation and kurtosis with example. (Use necessary python package)` (typo: `skweness`, lowercase `python`). The answer heading reads `## Q1. Explain covariance, skewness, correlation and kurtosis with example. (Use necessary Python package)` — typo and casing silently corrected. Same recurring style issue as Ch1 Q7, Ch2 Q1, Ch3 Q2. Restore to verbatim and explain in the body.

### P2. Q1 — Excess kurtosis vs Fisher kurtosis

`Chapter-4-Statistics-and-Exploratory-Analysis.md:62–66` lists "kurtosis ≈ 3" for mesokurtic but the code at line 121 uses `stats.kurtosis(...)` which returns **excess kurtosis** (≈ 0 for normal). The note at line 66 acknowledges this, but the table (lines 142–148) says `Kurtosis: -∞ to +∞ ... 0 (excess) = normal` — the wording mixes the two scales. Recommend: rename the column header explicitly to "**Excess Kurtosis**" or add a parenthetical "*(excess kurtosis convention used in scipy)*" once and use it consistently throughout.

### P3. Q2 — Subplot layout when only 1 numeric column exists

`Chapter-4-Statistics-and-Exploratory-Analysis.md:259–264`:

```python
fig, axes = plt.subplots(nrows=(n + 2) // 3, ncols=3, figsize=(15, 4 * ((n + 2) // 3)))
axes = axes.flatten() if n > 1 else [axes]
```

When `n == 1`, `plt.subplots(nrows=1, ncols=3)` returns a 1-D array of 3 Axes (not a single Axes), so the `axes = [axes]` branch is wrong — `axes` is already iterable. The harmless effect is that the next loop only writes to `axes[0]` and the other two stay empty (then are set invisible). Cosmetic; consider just always doing `axes = np.ravel(axes)` and dropping the conditional.

### P4. Q3 — `dataprep` is listed but not contrasted

The Auto-EDA library list at line 422 names `dataprep` and `autoviz` alongside the two main libraries the question asks about. They're never mentioned again — fine, since the question only asks about ydata-profiling vs sweetviz. Just delete `dataprep` and `autoviz` from the list (lines 426–427) so the reader doesn't expect coverage that isn't there.

### P5. Q4d — Output for paired t-test is impossibly precise

`Chapter-4-Statistics-and-Exploratory-Analysis.md:864–865`:

```
3. Paired t-test
   t-statistic: -12.0000, p-value: 0.0000
```

`-12.0000` exactly is suspicious — paired t with the given data should produce a non-round value. The actual paired t-statistic for `before=[68,72,65,70,75,80,69,71,73,77]` vs `after=[72,76,69,74,79,85,73,75,78,82]` (each of the 10 pairs has `after - before` close to 5) is large in magnitude (the differences are tightly clustered around +5), but unlikely to land on exactly -12.0000. Like Q1, run the code and replace with the actual output.

### P6. Q4a — `model.params[1]` access is positional

`Chapter-4-Statistics-and-Exploratory-Analysis.md:667`:

```python
print(f"Trend Slope: {model.params[1]:.4f} (per day)")
```

Works, but more readable as `model.params['x1']` (after using `sm.add_constant(...)` with a DataFrame) or `model.params.iloc[1]`. Trivial.

---

## ✅ Notable strengths

- Q4a uses *both* sklearn and statsmodels — exactly what the syllabus expects ("regression and trend analysis using stats models" — point 4.3).
- Q4d covers all five major tests (one-sample / two-sample / paired t-test, chi-square, ANOVA) with H₀/H₁ stated explicitly. This is exam-grade.
- Q3's ydata-profiling vs sweetviz comparison table (15 rows) is more complete than what most textbooks offer.
- Q2's `AutoEDA` class is well-structured — keep the master `run_full_eda()` orchestrator pattern.

---

## Summary

| Severity | Count |
|---|---|
| 🔴 Errors | 2 (stray Ch5 stub; Q1 sample-output numbers don't match the code) |
| 🟡 Gaps | 4 (probability/sampling 4.2, normality-test caveat, residual diagnostics, ADF for trend) |
| 🟢 Polish | 6 |

Coverage of the question bank: **100%** (4/4 with all sub-parts). Depth is appropriate for 10 marks; Q2's automated EDA workflow is the centerpiece and lands well. The fabricated outputs in Q1 and Q4d are easy fixes — just run the cells.
