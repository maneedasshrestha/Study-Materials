# Chapter 6 Review — Data Engineering and Automation

**Mark weight:** 11 (second-heaviest) | **Questions answered:** 7/7 (Q7 has 3 sub-parts) | **File:** `Solutions/Chapter-6-Data-Engineering-and-Automation.md`

The biggest answer file in the project (~1700 lines, ~65 KB). Q6 (online education platform case study) is correctly the centerpiece and demonstrates a full ETL → KPI → multi-format report pipeline with logging and scheduling. All seven syllabus sub-points (6.1–6.7) are touched. No fabricated outputs detected, but Q6 has a couple of partially-met requirements vs the question wording, and Q1 is template-heavy in a way that may not score full marks for "design and implement *of your own*". This is the only chapter without a trailing Ch-stub artifact since it's last.

---

## 🔴 Errors

### E1. Q6 — Question asks for "**daily and monthly** analytics reports" — only daily is implemented

The Q6 question text (bank): *"Generate daily and monthly analytics reports automatically. Deliver reports in Excel (operations), HTML (dashboard), and PDF (management) formats."*

The answer's `schedule_pipeline()` function (`Chapter-6-Data-Engineering-and-Automation.md:1602–1603`):

```python
schedule.every().day.at("06:00").do(run_daily)
```

Only daily runs are scheduled. The pipeline classes never differentiate between a "daily report" (yesterday's data) and a "monthly report" (the previous calendar month aggregated). No date-range filtering happens in the extraction phase, and the report generators don't take a `period='daily'` / `period='monthly'` argument.

**Fix:** Add a `report_type` parameter to `EducationAnalyticsPipeline.run()`:

```python
def run(self, report_type='daily'):
    ...
    if report_type == 'daily':
        # Filter to yesterday's data
        cutoff = datetime.now() - timedelta(days=1)
        clean_activity = clean_activity[clean_activity['login_date'] >= cutoff]
        # ... same for scores and revenue
    elif report_type == 'monthly':
        cutoff = datetime.now() - timedelta(days=30)
        # ...
```

And add a monthly schedule:

```python
schedule.every().day.at("06:00").do(lambda: pipeline.run('daily'))
schedule.every(30).days.at("06:00").do(lambda: pipeline.run('monthly'))
# Or use schedule's monthly approximation; the `schedule` lib has no native monthly trigger.
```

The `schedule` library doesn't natively support "first of every month" — note this and either use CRON for the monthly run, or use `schedule.every().day.at("06:00").do(...)` with an `if datetime.now().day == 1:` guard inside the wrapper. Pointing out this trade-off is itself worth marks.

This is a 🔴 error because the question explicitly asks for both periods and the answer only delivers one.

### E2. Q1 — "Design and implement ETL pipeline **of your own**" — current answer reads as a template

The Q1 wording (bank): *"Design and implement ETL pipeline **of your own**."*

The answer's transform function (`Chapter-6-Data-Engineering-and-Automation.md:55–67`):

```python
df = df.fillna({'numeric_column': 0, 'categorical_column': 'Unknown'})
df['date'] = pd.to_datetime(df['date'], errors='coerce')
df = df[df['value'] > 0]
```

Column names like `numeric_column`, `categorical_column`, `value` are placeholders — there's no concrete domain. An examiner may read this as a generic template rather than a designed pipeline.

**Fix:** Pick a concrete dataset (e-commerce orders, weather sensor readings, student records — anything) and rewrite the columns and validation rules to match. Total cost: rewriting ~10 lines. Example with e-commerce orders:

```python
df = df.fillna({'unit_price': 0, 'category': 'Uncategorized'})
df['order_date'] = pd.to_datetime(df['order_date'], errors='coerce')
df = df[df['quantity'] > 0]
df['total_amount'] = df['unit_price'] * df['quantity']  # derived feature
```

Then `validate_data` checks `expected_columns = ['order_id', 'order_date', 'unit_price', 'quantity', 'category']`. Concrete domain → reads as designed, not generic.

The Q6 case study *does* take this approach with student/test/revenue data — so the gap is specifically with Q1.

---

## 🟡 Gaps

### G1. Q4 — Apache Airflow example uses `schedule_interval` (deprecated since Airflow 2.4)

`Chapter-6-Data-Engineering-and-Automation.md:709`:

```python
schedule_interval='0 6 * * *',
```

In Airflow 2.4+ (current default), `schedule_interval` is deprecated in favor of `schedule`. The old name still works but emits a `DeprecationWarning`. **Fix:** rename to `schedule='0 6 * * *'`. One-line change.

Also, `default_args['email_on_failure'] = True` requires SMTP config — fine to keep but add a one-line comment: *"`email_on_failure` requires SMTP configured in `airflow.cfg`."*

### G2. Q5 — HTML report function uses inline template instead of separate `.html` file

`generate_html_report()` at line 950 defines the template via `Template("""...""")` directly in the function body. This works but defeats the entire point of templating (separation of presentation from logic). The "HTML Template (template.html)" example at line 909 *shows* the right pattern but isn't used. **Fix:** Demonstrate both approaches, or use `Environment(loader=FileSystemLoader('.'))` + `env.get_template('template.html')` in the function so the template lives on disk.

### G3. Q6 — PDF generation uses `fpdf` (legacy) instead of `fpdf2` or ReportLab

`Chapter-6-Data-Engineering-and-Automation.md:1465`: `from fpdf import FPDF`. The library `fpdf` is the original (last released 2012) and has known Unicode and rendering issues. The successor is `fpdf2` (which provides the same `from fpdf import FPDF` import after `pip install fpdf2`). The code happens to work with both, but if the user has only `fpdf` installed, currency symbols like `$` are fine but `Rs.` or `₹` would break. **Recommend:** Add a one-line install note: *"Use `pip install fpdf2` (the maintained fork; same import)."* For management-tier PDFs with charts/tables, **ReportLab** is also worth a one-paragraph mention.

### G4. Q3 — Storage paradigms section doesn't show writing to a real cloud destination

The PySpark example writes to a local path (`data_lake/sales/`). For "data engineering and automation", showing a write to S3 or GCS would more directly satisfy syllabus 6.5. The existing config-driven pipeline (line 585) hints at this with `'s3://my-data-lake-bronze/sales/'` but the actual code path (line 612) writes to the literal string-path on the local filesystem (`f"{dest_path}/raw_data.parquet"`). Add a one-line note: *"For S3 destinations, use `boto3.client('s3').upload_file()` or pandas with `s3fs` (`df.to_parquet('s3://bucket/key.parquet')`)."*

### G5. Q2 — Monitoring section is tied to logging; no mention of Prometheus / OpenTelemetry

The custom `PipelineMetrics` class (line 313) writes JSON files — that's a reasonable starting point but is far from production observability. For 11 marks, one-line callouts to **Prometheus** (`prometheus_client` Python lib) and **OpenTelemetry** (industry-standard tracing) would mature the answer. Optional.

---

## 🟢 Polish

### P1. Q6 — Heading paraphrases the question instead of preserving it verbatim

Bank Q6 wording: *"A growing online education platform wants to track student activity, test performance, and revenue. Generate daily and monthly analytics reports automatically. Deliver reports in Excel (operations), HTML (dashboard), and PDF (management) formats. Eliminate manual reporting work."*

Answer heading at line 1078: `## Q6. Case Study: Automated Analytics Pipeline for an Online Education Platform`

This is a paraphrase. Per CLAUDE.md style ("preserve the question wording verbatim, including punctuation"), restore to:

```
## Q6. A growing online education platform wants to track student activity, test performance, and revenue. Generate daily and monthly analytics reports automatically. Deliver reports in Excel (operations), HTML (dashboard), and PDF (management) formats. Eliminate manual reporting work.
```

Then keep the "Solution Architecture" subsection as the first sub-heading. This also fixes the "Problem Statement" subsection at line 1080 — once the heading is verbatim, the Problem Statement becomes redundant; merge it into the introduction or remove.

### P2. Q2 — `dictConfig` example references undefined `path` and `row_count` / `e`

`Chapter-6-Data-Engineering-and-Automation.md:176–179`:

```python
logging.debug("Variable has value: %s", path)         # path undefined
logging.warning("Unexpected number of rows detected: %d", row_count)  # row_count undefined
logging.error("KeyError arose in execution: %s", str(e))  # e undefined
```

These are illustration snippets, not runnable code. Fine for a teaching answer, but add a comment-line guard above: *"# Inside a function with `path`, `row_count`, `e` in scope:"*. Otherwise a student copying the snippet hits NameError.

Same issue at line 194: `logger.debug("Processing row %d", row_num)` with undefined `row_num`. One pseudo-context header on each block fixes all of them.

### P3. Q4 — Airflow example uses `>>` operator without explaining

`Chapter-6-Data-Engineering-and-Automation.md:772`: `[extract_sales_task, extract_inventory_task] >> transform_task`. This is the bitshift-operator overloading Airflow uses for setting upstream/downstream. Worth one explanation line: *"Airflow overloads `>>` and `<<` to set task dependencies — `A >> B` means B runs after A."*

### P4. Q4 — Custom DAGRunner doesn't handle parallel execution

`Chapter-6-Data-Engineering-and-Automation.md:822–831`:

```python
def execute(self):
    pending = list(self.tasks)
    while pending:
        runnable = [t for t in pending if t.can_run()]
        ...
        for task in runnable:
            task.run()
            pending.remove(task)
```

Runs all `runnable` tasks sequentially. The whole point of identifying which tasks are "runnable" is that they can run in parallel. For correctness this is fine; for completeness, mention: *"For parallel execution, replace the inner loop with `concurrent.futures.ThreadPoolExecutor.map(lambda t: t.run(), runnable)`."* Optional.

### P5. Q6 — `schedule` library doesn't support monthly cadence cleanly

If you implement E1's monthly runs using the `schedule` library, document the limitation: *"Note: `schedule` has no native 'first day of month' trigger. For true monthly cadence, use CRON: `0 6 1 * * /usr/bin/python3 /path/to/pipeline.py monthly`."* This ties Q6 back to Q7c (CRON vs schedule).

### P6. Q7b — ETL diagram could include a real arrow representation

`Chapter-6-Data-Engineering-and-Automation.md:1681–1690`:

```python
def etl_pipeline():
    data = extract_from_source()      # Step 1: Extract
    cleaned = transform(data)          # Step 2: Transform (on ETL server)
    load_to_warehouse(cleaned)         # Step 3: Load clean data
```

These are valid pseudo-code but read as Python without imports — and the functions aren't defined. Add `# Pseudo-code:` annotation, or define stubs. Trivial.

### P7. Q7c — Python `schedule` library has no persistent state

The "When to Use Which" table at line 1766 says CRON survives reboots, schedule does not. Worth one line: *"For Python-based persistent scheduling, look at `APScheduler` or run the schedule loop under a process supervisor (`systemd`, `supervisord`)."* Adds maturity.

### P8. Q1 — orchestrator `run_pipeline()` swallows exceptions then re-raises

`Chapter-6-Data-Engineering-and-Automation.md:101–121`:

```python
try:
    ...
    logger.info("Pipeline completed successfully")
except Exception as e:
    logger.error(f"Pipeline failed: {str(e)}")
    raise
```

Fine pattern, but `logger.exception(...)` (which automatically includes the traceback) is preferred over `logger.error(str(e))` which loses the stack. Same fix as Ch1 Q5's polish item.

---

## ✅ Notable strengths

- Q6 is the most thoroughly engineered answer in the entire project: 4 components (Extractor / Transformer / ReportGenerator / Pipeline) with clear separation of concerns, three real output formats, sample-data fallbacks for testing without real CSVs, and a configurable orchestrator.
- Q3's storage paradigms table (warehouse / lake / lakehouse) is exam-ready and rare to see at undergraduate level.
- Q4's DAG explanation hits all four task-dependency types (linear / fan-out / fan-in / diamond) with both a real Airflow example and a custom Python implementation.
- Q7's three short notes (DS vs DE / ETL vs ELT / Scheduler vs CRON) are tight and well-targeted.
- Q5's HTML template includes responsive CSS and `tr:hover` interactivity — small details that make the report feel professional.

---

## Summary

| Severity | Count |
|---|---|
| 🔴 Errors | 2 (Q6 missing monthly schedule per question wording; Q1 reads as generic template instead of "your own") |
| 🟡 Gaps | 5 (Airflow `schedule_interval`, HTML template-on-disk, fpdf2, S3 path, Prometheus/OTel) |
| 🟢 Polish | 8 |

Coverage of the question bank: **100%** (7/7 with all sub-parts). All seven syllabus points (6.1–6.7) are touched. For an 11-mark chapter the depth is appropriate — but the two error items (E1, E2) are the only places where a sharp examiner reading the question wording could deduct marks.
