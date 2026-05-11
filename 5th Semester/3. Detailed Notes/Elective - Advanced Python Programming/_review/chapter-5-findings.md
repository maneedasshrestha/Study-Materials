# Chapter 5 Review — Data Visualization and Storytelling

**Mark weight:** 9 | **Questions answered:** 7/7 (Q7 has 3 sub-parts) | **File:** `Solutions/Chapter-5-Data-Visualization-and-Storytelling.md`

Cleanest chapter so far in terms of code correctness. All visualization-library examples are valid. Q3 (Plotly dashboard) and Q5 (matplotlib KPI dashboard) are particularly well-structured. Issues are limited to the recurring trailing-stub artifact, one seaborn deprecation that will surface in current versions, and a couple of polish items. Heatmap (syllabus 5.3) is well-covered in Q6 even though no question forces it.

---

## 🔴 Errors

### E1. Stray "Chapter 6" header at end of file (lines 918–922)

```
# Chapter 6: Data Engineering and Automation

---
```

Same recurring artifact as Ch3 and Ch4. Delete lines 917–922 (including the *"End of Chapter 5"* italic line at 915, which is also unnecessary — Ch1–Ch4 don't have one and the convention should match across chapters).

### E2. Q6 — `sns.boxplot(... palette=...)` without `hue` triggers FutureWarning in seaborn 0.13+

`Chapter-5-Data-Visualization-and-Storytelling.md:679–680`:

```python
sns.boxplot(data=severity_data, x="Junction", y="Severity",
            palette="RdYlGn_r", ax=axes[1, 1])
```

In seaborn 0.13+ (current default), passing `palette` without `hue` produces:

> `FutureWarning: Passing 'palette' without assigning 'hue' is deprecated and will be removed in v0.14.0. Assign the 'x' variable to 'hue' and set 'legend=False' for the same effect.`

Not a runtime error, but it will spam warnings. **Fix:**

```python
sns.boxplot(data=severity_data, x="Junction", y="Severity",
            hue="Junction", palette="RdYlGn_r", legend=False, ax=axes[1, 1])
```

Same pattern occurs in Q2's box plot (line 108) — that one *does* use `hue="sex"`, so it's fine. Only Q6 needs the fix.

---

## 🟡 Gaps

### G1. Syllabus 5.3 — Heat map is well-covered; scatter plot less so

Q6's heatmap is the centerpiece for "high-risk zones / peak hours" — that satisfies syllabus 5.3 (`heat map`). But syllabus 5.2 also explicitly lists **scatter** plots, and the answer file never demonstrates a Seaborn or matplotlib scatter plot directly (Q2 shows `pairplot` which contains scatter sub-plots, but that's indirect). No bank question forces it. **Recommend:** Inside Q7c's "Visualization-Driven Insight Generation" example, the existing `sns.scatterplot(data=df, x="total_bill", y="tip", hue="time")` already covers it — make sure the PDF preserves that. No new content needed; just verify.

### G2. Q3 — Plotly dashboard doesn't demonstrate `plotly.express`

The dashboard uses `plotly.graph_objects` + `make_subplots` exclusively. The syllabus mention of Plotly (5.4) doesn't distinguish between the two APIs, but `plotly.express` is the more concise, beginner-friendly entry point and is what most exam answers will lean on. Add a 5-line preamble showing the same data plotted with `px.line()` and a one-line note: *"Plotly Express (`px`) is the high-level, concise API; `graph_objects` (`go`) gives finer control. The dashboard below uses `go` because subplot composition is cleaner with `go`."*

### G3. Q5 — Notebook dashboard uses Matplotlib, not Plotly

Q5 asks for a notebook dashboard with KPIs/trends/comparisons, and the answer correctly uses Matplotlib + GridSpec — that's a perfectly valid choice. But given that Q3 already established Plotly as the dashboarding tool, a one-line note in Q5 acknowledging the trade-off helps: *"For interactive notebook dashboards, Plotly is preferable; we use Matplotlib here for static, print-ready output as is typical for management reports."* Otherwise an examiner may ask why the chapter covers Plotly twice (Q3, Q4) but pivots to Matplotlib for the dashboard.

### G4. Q1 — Tufte's principle is named, but not the famous diagram

The Data-Ink Ratio principle (5.1) cites Tufte but doesn't show the canonical "remove non-data ink" before/after example. Optional, but a tiny ASCII before/after of bar chart with vs without gridlines and 3D effects would make the principle concrete. Low priority.

---

## 🟢 Polish

### P1. Q6 question wording — preserve "cccident" verbatim per CLAUDE.md style

The bank reads `... hourly traffic volume, cccident count, accident severity, location ...` (typo: `cccident` with three c's, then `accident` correctly). The answer heading reads `... hourly traffic volume, accident count, accident severity, location ...` — silently corrected. Same recurring issue across Ch1 Q7, Ch2 Q1, Ch3 Q2, Ch4 Q1. Restore the heading to verbatim wording.

### P2. Q3 — Pie+xy mixed `specs` could collide on small notebooks

`Chapter-5-Data-Visualization-and-Storytelling.md:209–212`:

```python
specs=[
    [{"type": "xy"}, {"type": "pie"}],
    [{"type": "xy"}, {"type": "xy"}]
]
```

This is correct, but pie subplots in Plotly do not respect `update_xaxes`/`update_yaxes` calls aimed at row 1, col 2 (which the code correctly avoids). Worth a one-line comment: *"Note: Pie subplots do not have x/y axes — `update_xaxes`/`update_yaxes` calls below skip row 1, col 2 intentionally."*

### P3. Q5 — KPI card deltas are fabricated

`Chapter-5-Data-Visualization-and-Storytelling.md:472–477`:

```python
kpi_data = [
    ("Total Revenue", f"${total_revenue}K", "+12.3%", "green"),
    ...
    ("Churn Rate", f"{current_churn}%", "-2.4pp", "red"),
]
```

The deltas (+12.3%, +8.2pp, +78, -2.4pp) are hardcoded rather than computed from data. For a teaching example that's fine, but if the answer is shown as production-quality, recommend deriving them: *e.g., delta = `f"{((revenue[-1] - revenue[-13]) / revenue[-13] * 100):+.1f}%"`* (year-over-year). Not blocking.

### P4. Q5 — Last KPI card uses `red` to mean "good direction"

`Churn Rate` shows `-2.4pp` (a *decrease* in churn — good news) but is colored **red**. The arrow logic at line 496 (`"▲" if color == "green" else "▼"`) would render this as `▼`. Conceptually fine, but a reader could misread red = bad. Add a comment in the data tuple: *"Churn going down is good — but colored red to flag the metric category, not the trend direction."* Or, more cleanly, decouple the color into two fields: `direction_color` and `arrow`.

### P5. Q6 — Severity scale uses 1=Minor to 5=Fatal but boxplot caption flips it

`Chapter-5-Data-Visualization-and-Storytelling.md:682`: `"Severity (1=Minor, 5=Fatal)"`. The legend label is correct, but using `palette="RdYlGn_r"` (reversed) means high-severity (5) maps to red, low-severity (1) to green — which matches intuition. Just verify on render. Trivial.

### P6. Q7a — "Subplots" answer trims `plt.subplots()` row counts

`Chapter-5-Data-Visualization-and-Storytelling.md:752`: `fig, axes = plt.subplots(1, 3, figsize=(15, 5))`. Fine. But the "When to Use Each Chart" table is generic and could be tightened — line, bar, histogram are basic enough that one-liners suffice. Not an issue.

### P7. Italic footer at line 915

`*End of Chapter 5: Data Visualization and Storytelling*` — none of the other chapters end with this. Either add it consistently across all six chapter files or remove it from this one. Probably remove (per "less is more").

---

## ✅ Notable strengths

- Q1's 10 principles cover Tufte (data-ink ratio), Gestalt, and pre-attentive attributes — that's textbook depth for 9 marks.
- Q3's interactive Plotly dashboard with hovertemplate, custom dash patterns, and a derived profit chart is well-engineered.
- Q5's `GridSpec`-based KPI dashboard with reference lines, conditional formatting, and ▲/▼ deltas is closer to a real BI tool than most coursework.
- Q6 is exemplary — diagnoses the city-traffic problem, recommends heatmap as primary, supplements with line/bar/box, and gives a pros/cons table. This is the heaviest design question and it lands.

---

## Summary

| Severity | Count |
|---|---|
| 🔴 Errors | 2 (stray Ch6 stub; seaborn `palette`-without-`hue` deprecation in Q6) |
| 🟡 Gaps | 4 (Plotly Express not shown, Plotly-vs-Matplotlib justification in Q5, scatter plot, Tufte demo) |
| 🟢 Polish | 7 |

Coverage of the question bank: **100%** (7/7 with sub-parts). For 9 marks this is more than enough — depth, breadth, and design quality are all strong.
