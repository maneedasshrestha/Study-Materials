# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

This is **course material**, not a software project. It holds study notes and exam-prep solutions for **ENCT 325 — Advanced Python Programming for Data Science** (IOE TU / Khwopa College of Engineering, 5th semester elective). There is no code to build, lint, or test — work here is editing prose and Python code samples inside Markdown.

## Layout

- `Elective Syllabus.pdf` — the official course syllabus; treat as the source of truth for chapter scope.
- `Advanced College Slides/` — the lecturer's original slide decks (`Chapter 1.pdf` … `Chapter 6.pdf`, plus `Ch5_Data_Visualization_Notes_pyplot.pdf`). Read-only reference material.
- `Possible Questions/Important-questions.pdf` — the exam question bank that drives every answer file.
- `Possible Questions/Solutions/Chapter-N-*.md` — **the working files**. One Markdown answer file per chapter, written by the student.
- `Possible Questions/Solutions - PDF/Chapter-N-*.pdf` — PDF exports of the matching `.md` files. These are derivatives — they must be re-rendered after the Markdown changes (the user does this externally; do not modify the PDFs by hand).

The six chapters are fixed and named consistently across slides, Markdown, and PDFs:
1. Advanced Python Concepts (and Best Practices)
2. Data Sources and APIs
3. Data Wrangling and Transformation
4. Statistics and Exploratory Analysis
5. Data Visualization and Storytelling
6. Data Engineering and Automation

## Conventions for the answer Markdown files

When adding or editing Q&A in `Possible Questions/Solutions/Chapter-N-*.md`, match the existing style exactly — these files are read by an instructor and re-exported to PDF, so consistency matters more than cleverness:

- **Header block** at the top of every chapter file:
  ```
  # Advanced Python Programming - Important Questions & Solutions

  > **Subject:** ENCT 325 - Advanced Python Programming for Data Science
  > **Chapter:** N - <chapter title>
  > **College:** IOE TU | Khwopa College of Engineering
  ```
- **Question heading:** `## QN. <question text verbatim from Important-questions.pdf>` — preserve the question wording, including punctuation.
- **Section dividers:** a `---` line between answers and between major sub-sections within an answer.
- **Sub-sections** inside an answer use `### N. Title` (numbered) with bolded **Characteristics:** / **Examples:** / **Important rules:** lead-ins.
- **Code samples** are runnable Python in fenced ```python blocks, usually with an inline `# Output: …` comment showing expected output. Keep examples self-contained — no hidden setup.
- **Tone** is explanatory textbook prose aimed at an undergraduate reader: define the term, list characteristics, then show code. Don't compress into bullet points where the existing files use full sentences.

## Source-of-truth chain

Slides + syllabus → question bank (`Important-questions.pdf`) → Markdown answers → exported PDFs. When a question's answer needs updating, edit only the Markdown; the PDF in `Solutions - PDF/` is regenerated downstream.
