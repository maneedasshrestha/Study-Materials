# Review Rubric — ENCT 325 Advanced Python Programming for Data Science

> Built from `Elective Syllabus.pdf` (pages 1–3) and `Possible Questions/Important-questions.pdf` (3 pages).
> Single source of truth for Pass A and Pass B. **Do not load the original PDFs again** — read this file instead.

---

## Course frame

- **Code:** ENCT 325. Year III, Part I. Lecture 3, Tutorial 2, Practical 1.
- **Total lecture hours:** 45 → **60 marks final exam.**
- **Marks distribution per chapter** (drives expected answer depth — high marks = deeper answers expected):

| Chapter | Topic | Hours | Marks |
|---|---|---|---|
| 1 | Advanced Python Concepts and Best Practices | 7 | 9 |
| 2 | Data Sources and APIs | 7 | 9 |
| 3 | Advanced Data Wrangling and Transformation | 9 | **12** |
| 4 | Applied Statistics and Exploratory Analysis | 7 | 10 |
| 5 | Data Visualization and Storytelling | 7 | 9 |
| 6 | Data Engineering and Automation | 8 | **11** |

> **Implication:** Ch 3 and Ch 6 carry the highest weight — these answers must be the most thorough. Ch 1, 2, 5 are the lightest.

**Reference textbooks** (so example style/idioms should match these where possible):
1. McKinney, *Python for Data Analysis* (2022) — pandas
2. VanderPlas, *Python Data Science Handbook* (2016) — numpy/pandas/matplotlib/sklearn
3. Beazley, *Python Cookbook* (2021) — idiomatic Python
4. Grus, *Data Science from Scratch* (2022) — stats/ML from first principles

---

## Per-chapter rubric

### Chapter 1 — Advanced Python Concepts and Best Practices (9 marks)

**Syllabus scope (must be covered somewhere across answers):**
- 1.1 Python essentials & coding conventions (PEP8)
- 1.2 Advanced data structures: **collections module, iterators, generators, decorators**
- 1.3 Functions and **lambda expressions**
- 1.4 **OOP for data science applications**
- 1.5 **Exception handling, debugging, and logging**
- 1.6 **Modules and packages**

**Question bank (16 questions — heaviest by count):**
| Q# | Question | Maps to syllabus |
|---|---|---|
| 1 | Types of arguments in python function with example | 1.3 |
| 2 | Lambda expressions; lambda with filter, map, reduce | 1.3 |
| 3 | Decorators and generators in python | 1.2 |
| 4 | Exception handling with try/except/finally + customized exceptions | 1.5 |
| 5 | Python logging with levels + program writing exception info to log file | 1.5 |
| 6 | Why need Assertion; differentiate exception handling vs assertions | 1.5 |
| 7 | Why need `super()` (Q says `__super__` — typo); explain with example | 1.4 |
| 8 | Different types of variables and methods in python | 1.4 |
| 9 | IS-A vs HAS-A relationship in python | 1.4 |
| 10 | Different types of inheritance with examples | 1.4 |
| 11 | Class `Student` (name, age, grade) with constructor + instance methods | 1.4 |
| 12 | Class `Dog` (name, breed) with `bark()` | 1.4 |
| 13 | Class `Rectangle` (length, width) with area + perimeter | 1.4 |
| 14 | Generic class with constructor, two objects, all methods called; instance method/var explained | 1.4 |
| 15 | OOP in Python; `DataProcessor` class with load/clean/save methods | 1.4 |
| 16 | Short notes: OOP, Iterators vs Generators, Modules and packages, *args/**kwargs | 1.2, 1.3, 1.4, 1.6 |

**Coverage gap to flag:** No question directly hits **PEP8 / coding conventions (1.1)** or **collections module (1.2)** — short note on "Modules and packages" partially covers 1.6. The answer file should ensure these get touched in Q3 (decorators/generators) or Q16 (short notes).

---

### Chapter 2 — Data Sources and APIs (9 marks)

**Syllabus scope:**
- 2.1 Reading/writing structured & unstructured data (CSV, JSON, Excel, text)
- 2.2 **Relational + non-relational** database access
- 2.3 APIs (REST, SOAP) — accessing & processing
- 2.4 Web scraping with `requests` + `BeautifulSoup`
- 2.5 **Chunking and lazy evaluation** for large datasets

**Question bank (9 questions):**
| Q# | Question | Maps to syllabus |
|---|---|---|
| 1 | Different types of data | (foundational, frames 2.1) |
| 2 | Read/write PDF and Excel files with python | 2.1 |
| 3 | Types of databases (relational + non-relational); how to access; compare with python ORM | 2.2 |
| 4 | Define API; explain communication flow | 2.3 |
| 5 | Differentiate REST vs SOAP | 2.3 |
| 6 | REST APIs and HTTP methods | 2.3 |
| 7 | Steps to scrape a public web page using BeautifulSoup | 2.4 |
| 8 | suryapatro.com scenario — scrape 30 records (id 50–80) using requests + BeautifulSoup | 2.4 |
| 9 | Short note: Chunking, Lazy Evaluation | 2.5 |

**Coverage gap to flag:** **CSV/JSON/text** reading is not directly asked (Q2 only covers PDF + Excel). Q1 ("types of data") should reference CSV/JSON in examples. **SOAP** is asked once (Q5) — must show actual SOAP request/example, not just bullet diff.

---

### Chapter 3 — Advanced Data Wrangling and Transformation (12 marks — HEAVIEST)

**Syllabus scope:**
- 3.1 Pandas: **merging, joining, reshaping, pivoting**
- 3.2 Handling **missing, categorical, time-series** data
- 3.3 Feature transformation, scaling, encoding
- 3.4 **Memory optimization & efficient processing**
- 3.5 Reusable data-cleaning pipeline
- 3.6 Pipeline components (ingestion, transformation, storage)

**Question bank (7 questions):**
| Q# | Question | Maps to syllabus |
|---|---|---|
| 1 | Merging, Joining, Reshaping, Pivoting in pandas | 3.1 |
| 2 | Handle missing values in python | 3.2 |
| 3 | Handle categorical, timeseries data | 3.2 |
| 4 | Feature transformation, encoding, scaling | 3.3 |
| 5 | Components of a data cleaning pipeline | 3.5, 3.6 |
| 6 | Design reusable data-cleaning pipeline class | 3.5 |
| 7 | Short note: Memory Optimization | 3.4 |

**Coverage:** Tight, every syllabus point hit. Q5 + Q6 should reference 3.6 components (ingestion → transformation → storage). Pipeline class in Q6 is the biggest answer in this chapter — needs a runnable, well-structured class.

---

### Chapter 4 — Applied Statistics and Exploratory Analysis (10 marks)

**Syllabus scope:**
- 4.1 Correlation, covariance, skewness, kurtosis
- 4.2 Probability, sampling, hypothesis testing
- 4.3 **Regression + trend analysis using statsmodels**
- 4.4 EDA using descriptive + inferential methods
- 4.5 Automating EDA workflows

**Question bank (4 questions, last is 4-part):**
| Q# | Question | Maps to syllabus |
|---|---|---|
| 1 | Covariance, skewness, correlation, kurtosis with example (use python package) | 4.1 |
| 2 | What is EDA; automate EDA workflow with full code | 4.4, 4.5 |
| 3 | Auto-EDA — compare ydata-profiling and sweetviz | 4.5 |
| 4a | Short note: Linear Regression | 4.3 |
| 4b | Short note: Trend Analysis | 4.3 |
| 4c | Short note: Descriptive vs Inferential Statistics | 4.4 |
| 4d | Short note: Hypothesis Testing | 4.2 |

**Coverage:** All syllabus points hit. **Probability/sampling (4.2)** only appears via the hypothesis-testing short note — answer for 4d should cover probability framing too. **statsmodels** must appear by name in Q4a (Linear Regression) — that's the syllabus-mandated library.

---

### Chapter 5 — Data Visualization and Storytelling (9 marks)

**Syllabus scope:**
- 5.1 Principles of effective visualization + dashboard design
- 5.2 Matplotlib: line, bar, histogram, scatter, subplots
- 5.3 **Seaborn: box plot, pair plot, heat map**
- 5.4 Interactive viz with **Plotly**
- 5.5 Visualization-driven insight generation
- 5.6 Case study: end-to-end viz/reporting

**Question bank (7 questions):**
| Q# | Question | Maps to syllabus |
|---|---|---|
| 1 | Principles of effective visualization | 5.1 |
| 2 | Compare Matplotlib/Seaborn/Plotly; create box plot + pair plot in Seaborn | 5.2, 5.3, 5.4 |
| 3 | Code: interactive Plotly dashboard with trends, pie, bar | 5.4 |
| 4 | Static vs interactive viz; when Plotly over Matplotlib | 5.4 |
| 5 | Dashboard thinking; design notebook dashboard with KPIs/trends/comparisons | 5.1, 5.6 |
| 6 | Importance of colors; city traffic/accident dataset — recommend approach | 5.1, 5.5 |
| 7a | Subplots with line, bar, histogram | 5.2 |
| 7b | Key principles of data storytelling | 5.5 |
| 7c | Visualization-driven insight generation | 5.5 |
| 8 (implicit) | (none — 5.3 heat map not directly asked) | 5.3 |

**Coverage gap to flag:** **Heat map (5.3)** is not directly required by any question. Q2 only specifies box plot + pair plot. Acceptable since heat map is one of three Seaborn plot types — but if the answer file omits it entirely, that's fine. **Scatter plot (5.2)** also not directly required.

---

### Chapter 6 — Data Engineering and Automation (11 marks — second heaviest)

**Syllabus scope:**
- 6.1 Overview of data engineering in DS
- 6.2 Designing & implementing **ETL pipelines**
- 6.3 Automating with **schedulers (CRON, schedule)**
- 6.4 Logging, monitoring, error handling in pipelines
- 6.5 Data storage & retrieval strategies
- 6.6 **Automated reports (Excel, HTML, PDF)**
- 6.7 Case study: end-to-end pipeline

**Question bank (7 questions):**
| Q# | Question | Maps to syllabus |
|---|---|---|
| 1 | Design + implement own ETL pipeline | 6.2 |
| 2 | Logging, monitoring, error handling in ETL | 6.4 |
| 3 | Data storages & retrieval strategies in pipelines | 6.5 |
| 4 | DAGs in data pipelines; task dependencies | 6.2 (Airflow context) |
| 5 | Automated report generation; HTML report function | 6.6 |
| 6 | Online education platform — daily/monthly analytics in Excel/HTML/PDF | 6.6, 6.7 |
| 7a | Short note: Data Science vs Data Engineering | 6.1 |
| 7b | Short note: ETL vs ELT | 6.2 |
| 7c | Short note: Scheduler vs CRON | 6.3 |

**Coverage:** All syllabus points hit. **Q6 is a case-study question worth heavy marks** — needs three real working code paths (Excel via openpyxl/xlsxwriter, HTML via Jinja2 or pandas.to_html, PDF via reportlab/weasyprint). Q4 (DAGs) should mention Airflow concretely, since that is the canonical reference.

---

## Cross-cutting checks (for Pass C)

Concepts that recur across chapters — verify they are explained consistently:

| Concept | Appears in |
|---|---|
| `pandas` DataFrame ops | 2 (read CSV/Excel), 3 (all), 4 (EDA), 5 (viz from DataFrame), 6 (ETL transforms) |
| Logging | 1 (Q5), 6 (Q2) — must use the same `logging` patterns |
| Reading external sources | 2 (Q2, Q7, Q8), 6 (ETL extract) |
| Exception/error handling | 1 (Q4), 6 (Q2) |
| OOP class patterns | 1 (Q11–15), 3 (Q6 pipeline class), 6 (ETL classes) |
| Decorators/generators | 1 (Q3, Q16), 2 (Q9 lazy eval should hint at generators) |

---

## Review checklist (used per question in Pass A/B)

For each Q in each chapter file:

1. ☐ **Question text matches** the bank verbatim (typos like `__super__` are intentional — keep).
2. ☐ **All sub-parts answered** (e.g., Ch1 Q4 needs both try/except/finally **and** custom exceptions).
3. ☐ **Code is syntactically valid + runnable**; `# Output:` matches actual behavior.
4. ☐ **Library/idiom matches syllabus** (e.g., `statsmodels` for regression in Ch4 Q4a).
5. ☐ **Depth matches mark weight** (Ch3/Ch6 deepest; short notes can be shorter).
6. ☐ **Style matches `CLAUDE.md` conventions** (header block, `## QN.`, `---`, `### N.` numbered subsections).
