# Chapter 2 Review — Data Sources and APIs

**Mark weight:** 9 | **Questions answered:** 9/9 | **File:** `Solutions/Chapter-2-Data-Sources-and-APIs.md`

Strongest chapter so far. Code is correct throughout; SOAP gets a real working example (rubric requirement met); ORM comparison is thorough. Issues are mostly style/preservation of the original (typo-laden) question wording and one over-long "short note".

---

## 🔴 Errors

None found that affect correctness.

---

## 🟡 Gaps

### G1. CSV/JSON/text reading not given a dedicated treatment (Syllabus 2.1)

Syllabus 2.1: "Reading and writing **structured/unstructured data (CSV, JSON, Excel, text)**." The question bank only directly asks about Excel + PDF (Q2). CSV and JSON appear inside Q1 (under "semi-structured data") and Q7/Q8 (as the *output* of scraping), but never as a focused read/write tutorial.

**Recommend:** Either expand Q2's heading and add a short "CSV / JSON / text" subsection (would feel out-of-scope from the question wording), **or** — better — add a one-paragraph CSV/JSON read/write demo at the top of Q1 ("Structured Data" subsection) since CSV is the canonical structured format and JSON the canonical semi-structured one. That covers the syllabus point without inventing a question.

```python
# Quick CSV read/write
df = pd.read_csv('data.csv')
df.to_csv('out.csv', index=False)

# Quick JSON read/write
df = pd.read_json('data.json')
df.to_json('out.json', orient='records', indent=2)

# Plain text
with open('notes.txt', 'r') as f:
    content = f.read()
```

### G2. Q3 — Cassandra/Redis "characteristics" listed but no Cassandra example

The NoSQL types table at line 489 lists four families: Document, Key-Value, Column-Family, Graph. The answer then shows MongoDB (document) and Redis (key-value) code, but **Cassandra (column-family)** and **Neo4j (graph)** get no Python example. Not strictly required — the question says "explain with characteristics" — but a 12-line Cassandra snippet using `cassandra-driver` would round it out for a viva. Optional.

### G3. Q4 — API authentication skips JWT verification flow

Q4 lists JWT under authentication methods (line 775) but doesn't show a Python example of decoding/verifying a JWT with `PyJWT`. Given how common JWT is in REST APIs, a 4-line `jwt.decode(token, key, algorithms=['HS256'])` snippet would help. Optional.

---

## 🟢 Polish

### P1. Q1 question wording — preserve "datas" verbatim

The bank reads `Explain different types of datas.` (with the trailing "s"). The answer heading reads `## Q1. Explain different types of data.` — silently corrected. CLAUDE.md says preserve verbatim. Restore to `## Q1. Explain different types of datas.` Optionally add a single bracketed note in the first sentence: "*[Note: 'datas' is non-standard; the correct term is 'data'.]*" — same pattern Ch1 Q7 should use for `__super__`.

### P2. Q9 — "Short note" is 245 lines long

Chunking + Lazy Evaluation get ~245 lines combined. The bank explicitly labels these as a *short* note (Q9). Examiners who weight by question type may mark this answer down for over-running. The current content is good, but trim to ~half:

- Chunking: keep the why, the basic `chunksize` example, one filter/concat example, and the benefits table. Drop the SQL chunking variant.
- Lazy evaluation: keep eager-vs-lazy contrast, the generator function example, the `range`/`map`/`filter`/`zip` block, and the "connection between chunking and lazy evaluation" closer. Drop the `itertools` deep dive — that's a separate topic.

### P3. Q2 — `xlsxwriter` worth a one-line mention

`pandas.to_excel()` works with both `openpyxl` and `xlsxwriter` engines, and `xlsxwriter` is the go-to when you need conditional formatting or charts. One sentence after the openpyxl section is enough. Don't expand into another full subsection.

### P4. Q3 — SQLAlchemy 2.0 `select()` syntax

The ORM example uses `session.query(Student).all()` — that's SQLAlchemy 1.x style. SQLAlchemy 2.0+ (current default) prefers `session.execute(select(Student)).scalars().all()`. The 1.x `query()` API still works in 2.0 via the legacy interface, so this isn't an error, but if the answer is meant to age well, switch to the 2.0 style and note it. Low priority — 1.x style is what most textbooks still use.

### P5. Q5 — REST status-code handling appears in Q6, not Q5

Q5 (REST vs SOAP) has a Python example but doesn't show error handling. Q6 has `raise_for_status()` and timeout handling. That's the right structural choice — but a one-line forward-pointer in Q5 (*"For full status-code handling, see Q6."*) would help a reader who only studies Q5.

### P6. Q7 — `robots.txt` and rate-limiting deserve a sentence

Web scraping answers should always include a one-line caveat about respecting `robots.txt` and adding `time.sleep()` between requests on real sites. Currently absent. One line each in Step 2 ("respect `robots.txt` before scraping") and the multi-page example ("`time.sleep(1)` between page fetches to avoid hammering the server"). Defensive practice; an examiner may probe this in viva.

### P7. Q8 — The arithmetic in the comment is slightly off

`Chapter-2-Data-Sources-and-APIs.md:1451`: `# id 50 to 80 = 31 values; we need 30 in range`. The bank says "Extract 30 records ranging from id 50 to 80". `[50, 80]` inclusive = 31 IDs, so "extract 30" implies skipping one (or perhaps the question is loose). The code uses `REQUIRED_RECORDS = 30` and breaks early once 30 are collected — which means the 80th record may be excluded depending on order. Either:

- (a) Treat the question as asking for *all 31* (50–80 inclusive) and set `REQUIRED_RECORDS = 31`, or
- (b) Change the loop to extract whichever 30 it sees first, and add a sentence acknowledging the ambiguity ("the question states 30 records over an inclusive range that contains 31 IDs — we extract the first 30 encountered").

Currently the answer does (b) implicitly without explanation. Just add the explanation.

---

## Summary

| Severity | Count |
|---|---|
| 🔴 Errors | 0 |
| 🟡 Gaps | 3 (CSV/JSON tutorial, Cassandra/Neo4j examples, JWT) |
| 🟢 Polish | 7 |

Coverage of the question bank: **100%** (9/9). The chapter is well-structured and the code runs. Main improvements are tightening Q9 and addressing the syllabus-2.1 gap by sneaking CSV/JSON into Q1.
