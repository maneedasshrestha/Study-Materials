# Consolidated Punch List — All Six Chapters

Built from `_review/chapter-{1..6}-findings.md`. Deduplicated, prioritized for an undergraduate end-semester exam, and ordered by **impact-vs-effort**. Cross-chapter patterns (issues that recur in multiple files) are called out in the **§Recurring Patterns** section so you can fix them in a single sweep instead of six separate edits.

> **How to read this:** **Tier 1** items are exam-critical — fix these first. **Tier 2** are silent code bugs that an examiner *might* catch if they trace the code (some exams do). **Tier 3** are deprecation warnings — only matter if someone runs the code today. **Tier 4** are visible artifacts in the exported PDF. **Tier 5** are syllabus-completeness items that matter for a viva more than a written exam.

---

## Tier 1 — Exam-critical (fix before the exam)

These are places where the **answer doesn't fully satisfy the question wording**. An examiner reading the question alongside your answer will notice these.

| # | Chapter | Question | Issue | Fix effort |
|---|---|---|---|---|
| 1.1 | Ch6 | Q6 | Question explicitly asks for **"daily and monthly"** reports. Pipeline only schedules daily; no `period` parameter; no monthly trigger. | ~30 min — add `report_type` arg to `run()`, filter by date, add monthly schedule. See `chapter-6-findings.md` E1 for the patch. |
| 1.2 | Ch6 | Q1 | Question says **"design and implement ETL pipeline of your own"**. The transform step uses placeholder columns (`numeric_column`, `categorical_column`, `value`) — reads as a generic template, not a designed pipeline. | ~15 min — pick a concrete domain (e-commerce orders is the easiest), rewrite ~10 column references. Q6's student/test/revenue model is a good template to mirror. |
| 1.3 | Ch6 | Q6 | Heading paraphrases the question: `## Q6. Case Study: Automated Analytics Pipeline...`. Per CLAUDE.md style + question-bank fidelity, restore the verbatim wording. | 2 min — rename heading, then collapse the redundant "Problem Statement" subsection. |

---

## Tier 2 — Silent code bugs (the examiner may or may not notice)

These are places where the code as written **will not produce the claimed output** if a student copy-pastes and runs it. Some are real `TypeError`s; others are output mismatches that suggest the cell was never executed.

| # | Chapter | Question | Issue | Fix effort |
|---|---|---|---|---|
| 2.1 | Ch1 | Q7 | Diamond-problem `WorkingStudent` example raises `TypeError` at runtime. The shown "output" is fabricated. | ~10 min — rewrite using cooperative `**kwargs` super-chain. Patch in `chapter-1-findings.md` E1. |
| 2.2 | Ch1 | Q10 | `HybridCar` example has the **same** bug. Truncated `# ...` output is the giveaway. | ~10 min — same fix pattern as 2.1. |
| 2.3 | Ch4 | Q1 | Sample output claims `Covariance: 87.94, Correlation: 0.9968`. Hand-checked actual values: `cov ≈ 96.04, r ≈ 0.987`. Output never run. | 2 min — run the cell, paste real numbers. |
| 2.4 | Ch4 | Q4d | Paired t-test claims `t = -12.0000` exactly. Suspiciously precise — likely also fabricated. | 2 min — same fix as 2.3. |

---

## Tier 3 — Deprecation warnings & API hygiene

The code runs correctly today but emits `FutureWarning` or `DeprecationWarning` on current library versions. A student running the code will see noisy warnings that obscure real output. Fixing each is a 1-line change.

| # | Chapter | Question | Old | New |
|---|---|---|---|---|
| 3.1 | Ch3 | Q2 | `df['age'].fillna(method='ffill')` | `df['age'].ffill()` |
| 3.2 | Ch3 | Q2 | `df['age'].fillna(method='bfill')` | `df['age'].bfill()` |
| 3.3 | Ch3 | Q3 | `daily_sales.resample('M').sum()` | `daily_sales.resample('ME').sum()` |
| 3.4 | Ch3 | Q3 | `pd.date_range(... freq='M')` | `pd.date_range(... freq='ME')` |
| 3.5 | Ch5 | Q6 | `sns.boxplot(... palette='RdYlGn_r', ax=...)` | `sns.boxplot(... hue='Junction', palette='RdYlGn_r', legend=False, ax=...)` |
| 3.6 | Ch6 | Q4 | `DAG(... schedule_interval='0 6 * * *', ...)` | `DAG(... schedule='0 6 * * *', ...)` |

---

## Tier 4 — Visible PDF artifacts

These show up as junk in the exported PDFs. Pure deletion / one-line fixes.

| # | Chapter | Lines | Issue | Fix |
|---|---|---|---|---|
| 4.1 | Ch3 | ~1486–1488 | Stray `# Chapter 4: Applied Statistics and Exploratory Analysis` header at end of file | Delete the trailing block |
| 4.2 | Ch4 | ~884–888 | Stray `# Chapter 5: Data Visualization and Storytelling` header at end | Delete |
| 4.3 | Ch5 | ~918–922 | Stray `# Chapter 6: Data Engineering and Automation` header at end | Delete |
| 4.4 | Ch5 | 915 | Stray italic footer `*End of Chapter 5...*` — none of the other chapters have one | Delete (or add to all 6 for consistency; deletion is simpler) |

> **Single-pass fix:** open each of Ch3/Ch4/Ch5 and trim everything after the last real `---` separator following the last Q answer. Do this once before re-exporting.

---

## Tier 5 — Syllabus completeness (matters in viva > written exam)

These are topics the syllabus calls out but that no question forces. A viva examiner reading from the syllabus may probe; a written-exam examiner won't. Address these only if you have time after Tiers 1–4.

| # | Chapter | Syllabus point | Gap | Where to address |
|---|---|---|---|---|
| 5.1 | Ch1 | 1.1 (PEP8 / coding conventions) | Not mentioned anywhere | Add a short PEP8 paragraph to Q16's "Modules and packages" subsection |
| 5.2 | Ch1 | 1.2 (`collections` module) | `Counter`/`defaultdict`/`deque`/`namedtuple` absent | Add to Q3 (decorators+generators) or as a new Q16 sub-note |
| 5.3 | Ch2 | 2.1 (CSV / JSON / text read-write) | Question Q2 only asks PDF+Excel | Add a 5-line CSV/JSON snippet inside Q1's "Structured Data" subsection |
| 5.4 | Ch3 | 3.1 (concat) | Q1 covers merge/join/reshape/pivot but not `pd.concat()` | Add a 20-line concat subsection between sections 1 and 2 of Q1 |
| 5.5 | Ch4 | 4.2 (probability, sampling) | Only hypothesis testing covered | Add ~20-line "Probability and Sampling Recap" at top of Q4d |
| 5.6 | Ch4 | 4.1 (linear regression checks) | Assumptions listed, not validated | Add residual + Q-Q plot snippet to Q4a |
| 5.7 | Ch4 | 4.3 (trend analysis) | No stationarity test | Add 6-line ADF (`statsmodels.tsa.stattools.adfuller`) snippet to Q4b |

---

## Recurring Patterns — fix once, applies everywhere

These are the same issue repeated across multiple chapters. Knock each out in a single editing pass instead of file-by-file.

### R1. Question-wording typos silently corrected (5 instances)

Per `CLAUDE.md` style: preserve question text **verbatim**, including typos and odd punctuation. The answer body can correct in a one-line note. Currently the headings silently fix the bank's mistakes:

| Chapter | Q | Bank says | Heading currently says | Restore to |
|---|---|---|---|---|
| Ch1 | Q7 | `__super__` | `super()` | `__super__` |
| Ch2 | Q1 | `datas` | `data` | `datas` |
| Ch3 | Q2 | `in in python` | `in Python` | `in in python` |
| Ch4 | Q1 | `skweness` ... `python package` | `skewness` ... `Python package` | `skweness` ... `python package` |
| Ch5 | Q6 | `cccident count` | `accident count` | `cccident count` |

After restoring, add this footer-style note in each affected answer's intro paragraph:

> *(Note: the question contains a typo — the correct spelling is `<x>`. The explanation below uses the correct spelling.)*

### R2. `logger.error(str(e))` should be `logger.exception(...)` inside `except` blocks

Two chapters use both styles inconsistently:

- **Ch1 Q5** uses `logger.exception()` correctly — this is the gold standard, includes traceback automatically.
- **Ch6 Q1** orchestrator: `logger.error(f"Pipeline failed: {str(e)}")` — loses the stack.
- **Ch6 Q2** retry mechanism: similar pattern.

**Fix:** replace `logger.error(...)` with `logger.exception(...)` in every `except` clause in Ch6. The message argument is the same; the traceback comes for free.

### R3. `pandas` API style is inconsistent between Ch3 and Ch6

- **Ch3** uses deprecated `fillna(method='ffill')` and resample alias `'M'`.
- **Ch6** uses modern `df.fillna({col: value})` correctly.

The chapters should agree. Fix Ch3 (per Tier 3 entries 3.1–3.4); Ch6 is already correct.

### R4. `seen = []` (O(n²)) instead of `seen = set()` (O(n))

- **Ch1 Q15** `DataProcessor.clean_data()` uses `seen = []` for dedup.
- Pattern: also flagged as polish for Ch3 Q6 cross-consistency.

**Fix:** Wherever a dedup loop tracks seen items, use `set` instead of `list`. Two-character change per occurrence.

### R5. `*** Sample Output ***` blocks should match what the code produces

Pattern across Ch1, Ch4 (and Ch3 less severely): claimed outputs are written from memory, not from running the cells. Specific instances:

- Ch1 Q7 / Q10: outputs cannot be produced because the code raises `TypeError` (Tier 2.1, 2.2).
- Ch4 Q1: numbers don't match (Tier 2.3).
- Ch4 Q4d: paired t-test value (Tier 2.4).
- Ch3 Q7: memory-optimization "before / after" numbers labelled "approximate" (acceptable, no fix needed; just keep the label).

**Discipline going forward:** before re-exporting any chapter's PDF, run every code cell once and paste the actual output. If the output is too long to include verbatim, summarize but never invent specific numbers.

### R6. Trailing "next chapter" stubs (the regeneration artifact)

Ch3, Ch4, Ch5 each end with a `# Chapter <N+1>: <title>` header with no content. Ch6 is clean (it's last). Pattern suggests these came from a single multi-chapter source document being split into per-chapter files without trimming. Just delete the trailing blocks before exporting (Tier 4.1–4.3).

---

## Final fix priority — recommended order

If you have **2 hours** before the exam, fix in this order:

1. **Tier 1** — three items, ~50 minutes total. These are the only ones with direct exam-credit impact.
2. **Tier 4** — four items, ~5 minutes total. Pure delete, removes embarrassing artifacts.
3. **Recurring R1** — five-minute heading restorations.
4. **Tier 2.3, 2.4** — re-run two cells, paste real output. ~5 minutes.

If you have **a full day**:

5. **Tier 2.1, 2.2** — rewrite the two broken multi-inheritance examples. ~20 minutes.
6. **Tier 3** — six one-line API updates. ~10 minutes.
7. **Recurring R2** — `logger.exception` sweep. ~5 minutes.

If you have **multiple days**:

8. **Tier 5** — syllabus-completeness items, particularly 5.1 (PEP8), 5.2 (collections), and 5.5 (probability/sampling) for viva readiness.

---

## What's already strong (do not change)

To balance the punchlist — these are the answers most likely to score full marks as-is:

- **Ch1 Q4** — try/except/else/finally + custom exception hierarchy.
- **Ch1 Q5** — `logger.exception()` traceback example. Use as the template for fixing R2.
- **Ch1 Q8** — instance/class/static comparison + the `BankAccount` capstone.
- **Ch2 Q5** — real working SOAP request to `dneonline.com/calculator.asmx`.
- **Ch2 Q6** — REST methods + status codes table + `raise_for_status()` example.
- **Ch3 Q6** — `DataCleaningPipeline` with method chaining and state storage.
- **Ch4 Q4a** — Linear Regression using **both** sklearn and statsmodels (syllabus-mandated).
- **Ch4 Q4d** — All five major hypothesis tests with H₀/H₁ stated.
- **Ch5 Q5** — `GridSpec` KPI dashboard with reference lines and ▲/▼ deltas.
- **Ch5 Q6** — Heatmap-centered traffic dashboard with primary/supporting layout.
- **Ch6 Q3** — Warehouse / lake / lakehouse comparison table.
- **Ch6 Q6** — Four-component education-platform pipeline (once Tier 1.1 monthly fix is applied, this becomes the showcase answer of the project).

---

## Coverage scorecard

| Chapter | Marks | Q's answered | Errors | Gaps | Polish | Headline issue |
|---|---|---|---|---|---|---|
| 1 | 9 | 16/16 | 2 | 3 | 5 | Two broken MRO examples |
| 2 | 9 | 9/9 | 0 | 3 | 7 | Cleanest chapter |
| 3 | 12 | 7/7 | 3 | 4 | 7 | Stray Ch4 stub + deprecated pandas APIs |
| 4 | 10 | 4/4 | 2 | 4 | 6 | Fabricated sample outputs |
| 5 | 9 | 7/7 | 2 | 4 | 7 | Stray Ch6 stub + 1 seaborn deprecation |
| 6 | 11 | 7/7 | 2 | 5 | 8 | Q6 missing monthly + Q1 too generic |
| **Total** | **60** | **50/50** | **11** | **23** | **40** | — |

Question-bank coverage is **100%** across the project (50 of 50 questions, counting sub-parts). No question is missing or invented.
