# Chapter 3 Review — Advanced Data Wrangling and Transformation

**Mark weight:** 12 (HEAVIEST chapter) | **Questions answered:** 7/7 | **File:** `Solutions/Chapter-3-Data-Wrangling-and-Transformation.md`

Strong technical content. One file-level artifact (stray Ch4 header at the bottom) needs deletion. A few pandas API calls use deprecated arguments that will throw `FutureWarning` in current pandas. Q6 (the reusable pipeline class — highest-stakes question of the chapter) is solid but has a couple of correctness/robustness wrinkles in the demo trace.

---

## 🔴 Errors

### E1. Stray "Chapter 4" header at end of file (lines 1486–1488)

```
# Chapter 4: Applied Statistics and Exploratory Analysis

---
```

Ch4 has its own file (`Chapter-4-Statistics-and-Exploratory-Analysis.md`). This stub is leftover from an aborted concatenation or split. **Delete lines 1485–1489** entirely. Otherwise the exported PDF will end with a misleading section header that has no content.

### E2. Q2 — `fillna(method='ffill'/'bfill')` is deprecated

`Chapter-3-Data-Wrangling-and-Transformation.md:298, 301`:

```python
df['age'] = df['age'].fillna(method='ffill')   # DeprecationWarning in pandas 2.1+
df['age'] = df['age'].fillna(method='bfill')
```

In pandas 2.1+ this emits `FutureWarning: DataFrame.fillna with 'method' is deprecated and will raise in a future version. Use ... ffill() / bfill() instead.` Replace with:

```python
df['age'] = df['age'].ffill()
df['age'] = df['age'].bfill()
```

Not a runtime error today but will become one. Same fix recommended in Q5 (line 884) which uses `mode()[0]` patterns — those are fine, just the `method=` kwarg is the issue.

### E3. Q3 — Resample frequency aliases `'M'`, `'W'` are deprecated

`Chapter-3-Data-Wrangling-and-Transformation.md:511, 515, 519`:

```python
monthly = daily_sales.resample('M').sum()    # FutureWarning
weekly_avg = daily_sales.resample('W').mean()
pd.date_range('2025-01-01', periods=3, freq='M')
```

In pandas 2.2+, `'M'` is deprecated in favor of `'ME'` (month-end), and `'W'` is fine but should be explicit (`'W-SUN'`). Replace `'M'` with `'ME'` throughout. Same in `pd.date_range(... freq='M')`.

---

## 🟡 Gaps

### G1. Q1 — `concat()` is missing

Q1 covers merge, join, reshape (melt/stack/unstack), and pivot, but the question's title concept *Merging* is a superset that in real-world pandas almost always also pulls in `pd.concat()`. McKinney's book treats `concat` and `merge` as siblings. Add a short subsection between sections 1 and 2:

```python
# Concatenation: stack DataFrames vertically (axis=0) or horizontally (axis=1)
top = pd.DataFrame({'a': [1, 2], 'b': [3, 4]})
bottom = pd.DataFrame({'a': [5, 6], 'b': [7, 8]})
pd.concat([top, bottom], ignore_index=True)
# axis=1 places them side by side
```

20 lines is enough.

### G2. Q3 — Time-series question is heavier than categorical, but timezone/DST handling is one line

Q3 has solid time-series coverage but the timezone subsection (line 552) is two lines. For a 12-mark chapter, add one example that demonstrates DST-aware behavior or `pd.Timestamp.now(tz=...)`. Optional.

### G3. Q5 — Validation step doesn't reference `pandera` or `great_expectations`

The question asks about *components* of a cleaning pipeline, and the answer covers all 10 generic components correctly. But a one-line "for production-grade validation, libraries like `pandera` or `great_expectations` codify these rules" would round out component 9 (Validation). Optional, but adds maturity.

### G4. Syllabus 3.6 ("pipeline components: ingestion, transformation, storage") — touched but not labeled

Q5 covers ingestion, transformation/cleaning, and storage, but the explicit three-stage labels (ingestion → transformation → storage) only appear once at the bottom (line 1020 in the flow diagram). Add a sentence at the top of Q5 mapping each numbered component to one of the three stages, e.g., **"Components 1 = Ingestion; 2–9 = Transformation; 10 = Storage."** Helps an examiner tick the syllabus point.

---

## 🟢 Polish

### P1. Q2 question wording — preserve "in in python" verbatim

The bank reads `How do you handle missing values in in python ?` (typo: doubled "in", trailing space before `?`). The answer heading reads `## Q2. How do you handle missing values in Python?` — silently corrected. Restore to verbatim per CLAUDE.md style. Same recurring issue across Ch1 Q7 and Ch2 Q1.

### P2. Q6 — DataCleaningPipeline robustness wrinkles

`Chapter-3-Data-Wrangling-and-Transformation.md:1090–1097` (`handle_missing` with `strategy='auto'`):

```python
if self.df[col].dtype in ['float64', 'int64']:
```

This won't catch downcasted ints (`int8`, `int16`, `int32`) or non-default floats (`float32`). Use `pd.api.types.is_numeric_dtype(self.df[col])` instead:

```python
if pd.api.types.is_numeric_dtype(self.df[col]):
    self.df[col] = self.df[col].fillna(self.df[col].median())
else:
    self.df[col] = self.df[col].fillna(self.df[col].mode()[0])
```

Same point shows up in `optimize_dataframe()` in Q7 — the `select_dtypes(include=['int'])` pattern is fine there, but for consistency the pipeline should follow the same idiom.

### P3. Q6 — Demo's `mode()` on `name` is undefined behavior

The raw_data has `name = [' alice ', 'BOB', 'charlie', None, 'eve', 'alice ']`. After dropping the `None`, no value repeats — `mode()` returns *all* of them. `.mode()[0]` then picks the first alphabetically (`' alice '`). This works but is incidental. To make the demo deterministic, either:

- (a) Make `'alice '` actually appear twice in the raw data (it does after stripping, but `handle_missing` runs before `clean_text`), or
- (b) Add a comment in the example: *"Note: `mode()` is non-deterministic when no value is unique; use a fixed fill value (e.g., `'Unknown'`) when determinism matters."*

Option (b) is one line and instructive.

### P4. Q6 — `seen` should be a set (cross-chapter consistency)

Same `seen = []` vs `seen = set()` issue as Ch1 Q15. Doesn't appear in Q6 directly, but if you fix Q15 in Ch1, mention the same idiom in the cleaning-pipeline narrative for consistency.

### P5. Q4 — LabelEncoder example annotation order

`Chapter-3-Data-Wrangling-and-Transformation.md:670–678`:

```
size  size_encoded
Small             2
Medium            1
Large             0
```

The output is correct (LabelEncoder sorts alphabetically: Large=0, Medium=1, Small=2), but a reader could misread it as imposing the intuitive Small < Medium < Large order. Add an explicit note: **"LabelEncoder assigns codes in alphabetical order — `Large=0, Medium=1, Small=2`. This is why ordinal data should use `OrdinalEncoder` with explicit categories instead, as shown next."**

### P6. Q7 — `df.select_dtypes('object')` vs `include='object'`

`Chapter-3-Data-Wrangling-and-Transformation.md:1364, 1467`:

```python
for col in df.select_dtypes(include='object').columns:
```

Works correctly. Cosmetic: many style guides prefer the list form `include=['object']` for forward-compatibility. Trivial.

### P7. Q7 — Memory comparison numbers are illustrative, label them

`Chapter-3-Data-Wrangling-and-Transformation.md:1357–1361`:

```python
print(df['name'].memory_usage(deep=True))  # ~64 MB for 1M rows
# After:
# ~1 MB for 1M rows
```

Real numbers will vary by string length and Python version. Add: *"Approximate values; exact memory depends on string length and Python version."* Avoids confusion when a student runs it and gets ~50 MB instead of 64 MB.

---

## Summary

| Severity | Count |
|---|---|
| 🔴 Errors | 3 (stray Ch4 header, deprecated `fillna(method=)`, deprecated `'M'`/`'W'` resample aliases) |
| 🟡 Gaps | 4 (no `concat`, light DST, no `pandera` mention, syllabus 3.6 not labeled) |
| 🟢 Polish | 7 |

Coverage of the question bank: **100%** (7/7). For a 12-mark chapter the depth is appropriate — Q6's pipeline class hits all the design principles the rubric flagged. The deprecated pandas APIs are the most urgent fixes; they'll generate noisy `FutureWarning`s if a student runs the code today.
