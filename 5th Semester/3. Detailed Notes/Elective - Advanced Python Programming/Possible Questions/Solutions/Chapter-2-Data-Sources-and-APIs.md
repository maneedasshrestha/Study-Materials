# Advanced Python Programming - Important Questions & Solutions

> **Subject:** ENCT 325 - Advanced Python Programming for Data Science
> **Chapter:** 2 - Data Sources and APIs
> **College:** IOE TU | Khwopa College of Engineering

---

## Q1. Explain different types of datas.

Data can be broadly categorized into three types based on its organization and format: **Structured**, **Semi-Structured**, and **Unstructured** data. Understanding these types is essential for choosing appropriate storage, processing, and analysis strategies.

---

### 1. Structured Data

Structured data is **highly organized** and conforms to a **predefined schema** (rows and columns). It resides in relational databases and spreadsheets, where each field has a fixed data type and meaning.

**Characteristics:**
- Fixed schema with well-defined data types
- Stored in tables (rows and columns)
- Easily queryable using SQL
- Enforces data integrity via constraints (primary key, foreign key, NOT NULL)

**Examples:** SQL databases (MySQL, PostgreSQL), Excel spreadsheets, CSV files with consistent columns.

```python
import pandas as pd

# Creating structured data as a DataFrame
data = {
    'ID': [1, 2, 3],
    'Name': ['Alice', 'Bob', 'Charlie'],
    'Age': [25, 30, 35],
    'Salary': [50000, 60000, 70000]
}
df = pd.DataFrame(data)
print(df)
#    ID     Name  Age  Salary
# 0   1    Alice   25   50000
# 1   2      Bob   30   60000
# 2   3  Charlie   35   70000

# Accessing structured data from a SQLite database
import sqlite3

conn = sqlite3.connect(':memory:')
df.to_sql('employees', conn, index=False)
result = pd.read_sql('SELECT * FROM employees WHERE Age > 25', conn)
print(result)
#    ID     Name  Age  Salary
# 0   2      Bob   30   60000
# 1   3  Charlie   35   70000
conn.close()
```

---

### 2. Semi-Structured Data

Semi-structured data does **not** conform to a rigid table schema but contains **tags, markers, or keys** that separate elements and establish hierarchies. It is self-describing.

**Characteristics:**
- No fixed schema, but has organizational metadata (tags/keys)
- Supports hierarchical and nested structures
- Flexible -- fields can vary between records
- Common formats: JSON, XML, YAML, CSV (loosely)

**Examples:** JSON files (API responses), XML documents, HTML pages, log files.

```python
import json

# --- JSON (most common semi-structured format) ---
json_data = '''
{
    "students": [
        {"id": 1, "name": "Alice", "courses": ["Math", "CS"]},
        {"id": 2, "name": "Bob", "courses": ["Physics"]}
    ]
}
'''
parsed = json.loads(json_data)
for student in parsed['students']:
    print(f"{student['name']} takes {', '.join(student['courses'])}")
# Alice takes Math, CS
# Bob takes Physics

# --- XML ---
import xml.etree.ElementTree as ET

xml_data = '''<students>
    <student id="1"><name>Alice</name><age>25</age></student>
    <student id="2"><name>Bob</name><age>30</age></student>
</students>'''

root = ET.fromstring(xml_data)
for student in root.findall('student'):
    name = student.find('name').text
    sid = student.get('id')
    print(f"ID: {sid}, Name: {name}")
# ID: 1, Name: Alice
# ID: 2, Name: Bob

# --- CSV (simple semi-structured) ---
import csv
import io

csv_text = "id,name,score\n1,Alice,85\n2,Bob,92"
reader = csv.DictReader(io.StringIO(csv_text))
for row in reader:
    print(row)
# {'id': '1', 'name': 'Alice', 'score': '85'}
# {'id': '2', 'name': 'Bob', 'score': '92'}
```

---

### 3. Unstructured Data

Unstructured data has **no predefined format or schema**. It includes free-form text, multimedia files, and other content that cannot be neatly organized into rows and columns without significant preprocessing.

**Characteristics:**
- No predefined data model or schema
- Requires specialized tools/techniques (NLP, Computer Vision) for analysis
- Accounts for ~80% of all enterprise data
- Difficult to search, filter, or query directly

**Examples:** Emails, social media posts, images (PNG, JPG), audio (MP3, WAV), video (MP4), Word documents.

```python
# --- Reading unstructured text ---
text = "Natural Language Processing enables machines to understand human language."
words = text.split()
print(f"Word count: {len(words)}")
# Word count: 9

# --- Handling image data (unstructured) ---
from PIL import Image  # Pillow library

# img = Image.open('photo.jpg')
# print(f"Size: {img.size}, Mode: {img.mode}")
# Size: (1920, 1080), Mode: RGB

# --- Reading a text file (unstructured) ---
# with open('article.txt', 'r') as f:
#     content = f.read()
#     print(f"Characters: {len(content)}")
```

---

### Comparison Table

| Feature | Structured | Semi-Structured | Unstructured |
|---------|-----------|----------------|--------------|
| **Schema** | Predefined, rigid | Partial / self-describing | None |
| **Format** | Tables (rows & columns) | JSON, XML, YAML | Text, images, audio, video |
| **Storage** | RDBMS (MySQL, PostgreSQL) | NoSQL (MongoDB), files | Data lakes, file systems, blob storage |
| **Queryability** | SQL queries | JSONPath, XPath | Requires preprocessing (NLP, CV) |
| **Flexibility** | Low (schema changes are costly) | Medium | High |
| **Examples** | Bank transactions, employee records | API responses, config files | Emails, photos, tweets |
| **Python Tools** | `pandas`, `sqlite3`, `sqlalchemy` | `json`, `xml.etree`, `csv` | `PIL`, `nltk`, `opencv` |

---

## Q2. How do you read and write PDF and Excel file? Explain with Python example.

Python provides several libraries for handling Excel and PDF files. The most commonly used are **openpyxl** and **pandas** for Excel, and **PyPDF2/pdfplumber** for reading PDFs and **FPDF/reportlab** for writing PDFs.

---

### 1. Reading and Writing Excel Files

#### A. Using `pandas` (Recommended for data analysis)

```python
import pandas as pd

# --- Writing an Excel file ---
data = {
    'Name': ['Alice', 'Bob', 'Charlie'],
    'Age': [25, 30, 35],
    'Department': ['HR', 'IT', 'Finance']
}
df = pd.DataFrame(data)

# Write to a single sheet
df.to_excel('employees.xlsx', sheet_name='Sheet1', index=False)
print("Excel file written successfully.")

# Write multiple sheets to the same file
with pd.ExcelWriter('multi_sheet.xlsx', engine='openpyxl') as writer:
    df.to_excel(writer, sheet_name='Employees', index=False)
    df[['Name', 'Age']].to_excel(writer, sheet_name='Summary', index=False)

# --- Reading an Excel file ---
df_read = pd.read_excel('employees.xlsx', sheet_name='Sheet1')
print(df_read)
#       Name  Age Department
# 0    Alice   25         HR
# 1      Bob   30         IT
# 2  Charlie   35    Finance

# Reading a specific sheet from a multi-sheet workbook
df_summary = pd.read_excel('multi_sheet.xlsx', sheet_name='Summary')
print(df_summary)
#       Name  Age
# 0    Alice   25
# 1      Bob   30
# 2  Charlie   35

# Reading all sheets at once (returns a dict of DataFrames)
all_sheets = pd.read_excel('multi_sheet.xlsx', sheet_name=None)
for name, sheet_df in all_sheets.items():
    print(f"\n--- {name} ---")
    print(sheet_df)
```

#### B. Using `openpyxl` (For fine-grained control over formatting and cells)

```python
from openpyxl import Workbook, load_workbook

# --- Writing an Excel file ---
wb = Workbook()
ws = wb.active
ws.title = "Employees"

# Write header row
ws.append(['Name', 'Age', 'Department'])

# Write data rows
ws.append(['Alice', 25, 'HR'])
ws.append(['Bob', 30, 'IT'])
ws.append(['Charlie', 35, 'Finance'])

wb.save('employees_openpyxl.xlsx')
print("File saved with openpyxl.")

# --- Reading an Excel file ---
wb = load_workbook('employees_openpyxl.xlsx')
ws = wb.active

for row in ws.iter_rows(min_row=1, values_only=True):
    print(row)
# ('Name', 'Age', 'Department')
# ('Alice', 25, 'HR')
# ('Bob', 30, 'IT')
# ('Charlie', 35, 'Finance')

# Access a specific cell
print(ws['A2'].value)  # Alice
print(ws.cell(row=3, column=2).value)  # 30
```

---

### 2. Reading PDF Files

#### A. Using `PyPDF2`

```python
from PyPDF2 import PdfReader

# --- Reading text from a PDF ---
reader = PdfReader('sample.pdf')

# Get number of pages
print(f"Number of pages: {len(reader.pages)}")
# Number of pages: 5

# Extract text from each page
for i, page in enumerate(reader.pages):
    text = page.extract_text()
    print(f"\n--- Page {i + 1} ---")
    print(text[:200])  # Print first 200 characters

# Extract text from a specific page
page_text = reader.pages[0].extract_text()
print(page_text)

# Get PDF metadata
meta = reader.metadata
print(f"Title: {meta.title}")
print(f"Author: {meta.author}")
```

#### B. Using `pdfplumber` (Better for tables and complex layouts)

```python
import pdfplumber

with pdfplumber.open('sample.pdf') as pdf:
    # Extract text from first page
    first_page = pdf.pages[0]
    text = first_page.extract_text()
    print(text)

    # Extract tables from a page (returns list of lists)
    tables = first_page.extract_tables()
    for table in tables:
        for row in table:
            print(row)
    # ['Name', 'Age', 'Score']
    # ['Alice', '25', '85']
    # ['Bob', '30', '92']
```

---

### 3. Writing PDF Files

#### A. Using `FPDF`

```python
from fpdf import FPDF

pdf = FPDF()
pdf.add_page()

# Set font
pdf.set_font('Arial', 'B', 16)
pdf.cell(200, 10, 'Employee Report', ln=True, align='C')

# Add a line break
pdf.ln(10)

# Set font for body
pdf.set_font('Arial', '', 12)
pdf.cell(200, 10, 'Name: Alice', ln=True)
pdf.cell(200, 10, 'Department: HR', ln=True)
pdf.cell(200, 10, 'Salary: Rs. 50,000', ln=True)

# Save the PDF
pdf.output('report.pdf')
print("PDF written successfully.")
```

#### B. Using `reportlab`

```python
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

c = canvas.Canvas('report_rl.pdf', pagesize=letter)
width, height = letter

c.setFont("Helvetica-Bold", 18)
c.drawString(200, height - 50, "Employee Report")

c.setFont("Helvetica", 12)
c.drawString(50, height - 100, "Name: Alice")
c.drawString(50, height - 120, "Department: HR")
c.drawString(50, height - 140, "Salary: Rs. 50,000")

c.save()
print("PDF created with reportlab.")
```

---

### Summary Table

| Operation | Library | Best For |
|-----------|---------|----------|
| Read Excel | `pandas.read_excel()` | Data analysis, quick reading |
| Write Excel | `pandas.to_excel()` | Data export from DataFrames |
| Read/Write Excel | `openpyxl` | Cell-level control, formatting |
| Read PDF | `PyPDF2` | Simple text extraction |
| Read PDF | `pdfplumber` | Tables, complex layouts |
| Write PDF | `FPDF` | Simple PDF generation |
| Write PDF | `reportlab` | Advanced PDF with graphics |

---

## Q3. Explain types of databases (relational and non-relational) in detail with their characteristics. How do you access these databases? Also compare with Python ORM.

Databases are organized systems for storing, managing, and retrieving data. They are broadly classified into **Relational (SQL)** and **Non-Relational (NoSQL)** databases.

---

### 1. Relational Databases (RDBMS)

Relational databases store data in **tables** (relations) with **rows** (records) and **columns** (attributes). Tables are linked through **keys** (primary and foreign keys). Data is manipulated using **SQL (Structured Query Language)**.

**Characteristics:**
- **Predefined Schema:** The table structure (columns, data types, constraints) must be defined before inserting data.
- **ACID Compliance:** Guarantees Atomicity, Consistency, Isolation, and Durability for transactions.
- **Referential Integrity:** Foreign keys enforce valid relationships between tables.
- **Normalization:** Data is organized to reduce redundancy (1NF, 2NF, 3NF).
- **SQL:** Standardized query language for all operations.

**Popular RDBMS:** MySQL, PostgreSQL, SQLite, Oracle, Microsoft SQL Server.

#### Accessing Relational Databases with Python (sqlite3)

```python
import sqlite3

# Connect to database (creates file if it doesn't exist)
conn = sqlite3.connect('university.db')
cursor = conn.cursor()

# Create a table
cursor.execute('''
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        department TEXT
    )
''')

# Insert records
cursor.execute("INSERT INTO students (name, age, department) VALUES (?, ?, ?)",
               ('Alice', 22, 'Computer Science'))
cursor.execute("INSERT INTO students (name, age, department) VALUES (?, ?, ?)",
               ('Bob', 23, 'Electronics'))
conn.commit()

# Query records
cursor.execute("SELECT * FROM students")
rows = cursor.fetchall()
for row in rows:
    print(row)
# (1, 'Alice', 22, 'Computer Science')
# (2, 'Bob', 23, 'Electronics')

# Update a record
cursor.execute("UPDATE students SET age = 24 WHERE name = 'Bob'")
conn.commit()

# Delete a record
cursor.execute("DELETE FROM students WHERE name = 'Alice'")
conn.commit()

conn.close()
```

#### Accessing MySQL/PostgreSQL with Python

```python
# --- MySQL ---
import mysql.connector

conn = mysql.connector.connect(
    host='localhost',
    user='root',
    password='password',
    database='mydb'
)
cursor = conn.cursor()
cursor.execute("SELECT * FROM students")
for row in cursor.fetchall():
    print(row)
conn.close()

# --- PostgreSQL ---
import psycopg2

conn = psycopg2.connect(
    host='localhost',
    dbname='mydb',
    user='postgres',
    password='password'
)
cursor = conn.cursor()
cursor.execute("SELECT * FROM students")
for row in cursor.fetchall():
    print(row)
conn.close()
```

---

### 2. Non-Relational Databases (NoSQL)

NoSQL databases store data in formats **other than tables**. They are designed for **scalability, flexibility,** and handling **large volumes** of unstructured or semi-structured data.

**Characteristics:**
- **Schema-less / Flexible Schema:** No rigid table structure; each record can have different fields.
- **Horizontal Scalability:** Easily distributed across multiple servers (sharding).
- **BASE Model:** Basically Available, Soft state, Eventually consistent (vs ACID).
- **High Performance:** Optimized for specific data access patterns.

#### Types of NoSQL Databases

| Type | Description | Data Model | Example | Use Case |
|------|-------------|-----------|---------|----------|
| **Document** | Stores data as JSON/BSON documents | Nested key-value pairs | MongoDB, CouchDB | Content management, catalogs, user profiles |
| **Key-Value** | Simplest model; stores key-value pairs | Hash map | Redis, DynamoDB | Caching, session management, real-time data |
| **Column-Family** | Stores data in columns instead of rows | Column families | Cassandra, HBase | Time-series data, analytics, IoT |
| **Graph** | Stores nodes and edges (relationships) | Graph (nodes + edges) | Neo4j, ArangoDB | Social networks, recommendation engines, fraud detection |

#### Accessing MongoDB (Document Database) with Python

```python
from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient('mongodb://localhost:27017/')
db = client['university']
collection = db['students']

# Insert documents
collection.insert_one({
    'name': 'Alice',
    'age': 22,
    'department': 'Computer Science',
    'courses': ['Python', 'Data Science', 'AI']  # Flexible -- nested list
})

collection.insert_one({
    'name': 'Bob',
    'age': 23,
    'department': 'Electronics',
    'courses': ['Circuits'],
    'gpa': 3.8  # This field doesn't exist in Alice's record -- schema flexibility
})

# Query documents
for student in collection.find():
    print(student)
# {'_id': ObjectId('...'), 'name': 'Alice', 'age': 22, ...}
# {'_id': ObjectId('...'), 'name': 'Bob', 'age': 23, 'gpa': 3.8, ...}

# Query with filter
cs_students = collection.find({'department': 'Computer Science'})
for s in cs_students:
    print(s['name'])  # Alice

# Update
collection.update_one({'name': 'Alice'}, {'$set': {'age': 23}})

# Delete
collection.delete_one({'name': 'Bob'})

client.close()
```

#### Accessing Redis (Key-Value Store) with Python

```python
import redis

r = redis.Redis(host='localhost', port=6379, db=0)

# Set key-value pairs
r.set('user:1:name', 'Alice')
r.set('user:1:age', 22)

# Get values
print(r.get('user:1:name'))  # b'Alice'

# Hash operations (store multiple fields for a key)
r.hset('user:2', mapping={'name': 'Bob', 'age': 23, 'dept': 'IT'})
print(r.hgetall('user:2'))
# {b'name': b'Bob', b'age': b'23', b'dept': b'IT'}
```

---

### 3. Python ORM -- SQLAlchemy

An **ORM (Object-Relational Mapper)** maps Python classes to database tables and objects to rows. Instead of writing raw SQL, you work with Python objects. **SQLAlchemy** is the most popular Python ORM.

**Benefits of ORM:**
- Write Python code instead of raw SQL
- Database-agnostic (switch between MySQL, PostgreSQL, SQLite easily)
- Automatic SQL injection prevention
- Object-oriented approach to data access

```python
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker

# Setup
engine = create_engine('sqlite:///university_orm.db', echo=False)
Base = declarative_base()

# Define a model (maps to a table)
class Student(Base):
    __tablename__ = 'students'

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    age = Column(Integer)
    department = Column(String(100))

    def __repr__(self):
        return f"Student(id={self.id}, name='{self.name}', age={self.age})"

# Create the table
Base.metadata.create_all(engine)

# Create a session
Session = sessionmaker(bind=engine)
session = Session()

# INSERT -- Create objects instead of SQL
alice = Student(name='Alice', age=22, department='CS')
bob = Student(name='Bob', age=23, department='Electronics')
session.add_all([alice, bob])
session.commit()

# SELECT -- Query using Python
students = session.query(Student).all()
for s in students:
    print(s)
# Student(id=1, name='Alice', age=22)
# Student(id=2, name='Bob', age=23)

# Filter
cs_students = session.query(Student).filter(Student.department == 'CS').all()
print(cs_students)  # [Student(id=1, name='Alice', age=22)]

# UPDATE
alice.age = 24
session.commit()

# DELETE
session.delete(bob)
session.commit()

session.close()
```

---

### Comparison Table: Raw SQL vs ORM vs NoSQL

| Feature | Raw SQL (sqlite3) | ORM (SQLAlchemy) | NoSQL (pymongo) |
|---------|-------------------|-------------------|-----------------|
| **Language** | SQL strings | Python objects/methods | Python dicts |
| **Schema** | Strict, predefined | Strict (defined in model class) | Flexible, schema-less |
| **Learning Curve** | Requires SQL knowledge | Python-centric, moderate | Easy for JSON-familiar users |
| **Portability** | DB-specific SQL dialects | Database-agnostic | Library-specific |
| **Performance** | Fastest (direct SQL) | Slight overhead (ORM layer) | High for read/write at scale |
| **Relationships** | JOINs with SQL | Relationships via ORM objects | Embedded documents or references |
| **SQL Injection** | Manual parameterization | Automatic protection | Not applicable (no SQL) |
| **Best For** | Simple apps, learning SQL | Large apps, multiple DB support | Flexible data, high scalability |

---

### Comparison Table: Relational vs Non-Relational Databases

| Feature | Relational (SQL) | Non-Relational (NoSQL) |
|---------|-------------------|------------------------|
| **Data Model** | Tables with rows and columns | Documents, key-value, column-family, graph |
| **Schema** | Fixed, predefined | Dynamic, flexible |
| **Scalability** | Vertical (scale up) | Horizontal (scale out) |
| **Transactions** | ACID compliant | BASE model (eventually consistent) |
| **Query Language** | SQL (standardized) | Database-specific APIs |
| **Relationships** | Strong (JOINs, foreign keys) | Weak or embedded |
| **Best For** | Structured data, complex queries | Unstructured/semi-structured, high velocity |
| **Examples** | MySQL, PostgreSQL, SQLite | MongoDB, Redis, Cassandra, Neo4j |

---

## Q4. Define API. Also explain its communication flow.

### Definition of API

An **API (Application Programming Interface)** is a set of **rules, protocols, and tools** that allows different software applications to communicate with each other. It defines the methods and data formats that applications can use to request and exchange information, acting as an **intermediary** between a client (requester) and a server (provider).

**In simple terms:** An API is a contract between two software systems that specifies how they can interact -- what requests can be made, what data should be sent, and what responses to expect.

---

### Types of APIs

| Type | Description | Example |
|------|-------------|---------|
| **Web API (REST/SOAP)** | Accessed over HTTP/HTTPS over the internet | Twitter API, Google Maps API |
| **Library/Framework API** | Functions/classes provided by a programming library | `pandas.read_csv()`, `numpy.array()` |
| **Operating System API** | Interfaces to OS services | Windows API, POSIX API |
| **Database API** | Interfaces for database interaction | JDBC, Python DB-API (PEP 249) |

---

### REST API Communication Flow

REST (Representational State Transfer) is the most widely used web API architecture. The communication follows a **request-response** model:

```
+--------+                                    +--------+
| CLIENT |  ---- HTTP Request (GET/POST) ---> | SERVER |
|        |                                    |        |
| (Web   |  <--- HTTP Response (JSON/XML) --- | (API   |
|  App,  |                                    |  End-  |
|  Mobile|                                    |  point)|
|  App)  |                                    |        |
+--------+                                    +--------+
```

#### Step-by-Step Communication Flow:

**Step 1: Client Sends a Request**
The client constructs an HTTP request containing:
- **URL/Endpoint:** The address of the resource (e.g., `https://api.example.com/users/1`)
- **HTTP Method:** The action to perform (GET, POST, PUT, DELETE)
- **Headers:** Metadata (Content-Type, Authorization token)
- **Body (optional):** Data payload for POST/PUT requests

**Step 2: Server Receives and Processes the Request**
- The server receives the request at the specified endpoint
- It validates the request (authentication, authorization, input validation)
- It performs the requested operation (database query, computation, etc.)

**Step 3: Server Sends a Response**
- The server constructs an HTTP response containing:
  - **Status Code:** Indicates success or failure (200, 404, 500)
  - **Headers:** Content-Type, caching info
  - **Body:** The requested data (usually in JSON format)

**Step 4: Client Processes the Response**
- The client receives the response and acts accordingly (display data, handle errors)

---

### Anatomy of an API Request

```
POST https://api.example.com/users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
    "name": "Alice",
    "email": "alice@example.com",
    "age": 25
}
```

| Component | Description |
|-----------|-------------|
| **Method** | `POST` -- Create a new resource |
| **URL** | `https://api.example.com/users` -- Target endpoint |
| **Headers** | `Content-Type: application/json` -- Data format; `Authorization` -- Authentication |
| **Body** | JSON payload with the data to send |

---

### Anatomy of an API Response

```
HTTP/1.1 201 Created
Content-Type: application/json

{
    "id": 42,
    "name": "Alice",
    "email": "alice@example.com",
    "created_at": "2025-01-15T10:30:00Z"
}
```

| Component | Description |
|-----------|-------------|
| **Status Code** | `201 Created` -- Resource created successfully |
| **Headers** | `Content-Type: application/json` -- Response format |
| **Body** | JSON data of the created resource |

---

### API Authentication Methods

| Method | Description | Example |
|--------|-------------|---------|
| **API Key** | A unique key passed as a header or query parameter | `?api_key=abc123` |
| **OAuth 2.0** | Token-based authentication with scopes and expiry | Bearer token in Authorization header |
| **Basic Auth** | Username and password encoded in Base64 | `Authorization: Basic dXNlcjpwYXNz` |
| **JWT** | JSON Web Token -- self-contained signed token | `Authorization: Bearer eyJhbG...` |

---

### Python Example -- Complete API Communication

```python
import requests

# --- GET Request (Retrieve data) ---
response = requests.get('https://jsonplaceholder.typicode.com/users/1')
print(f"Status Code: {response.status_code}")  # 200
print(f"Content-Type: {response.headers['Content-Type']}")
# application/json; charset=utf-8

user = response.json()
print(f"Name: {user['name']}")    # Leanne Graham
print(f"Email: {user['email']}")  # Sincere@april.biz

# --- POST Request (Send data) ---
new_post = {
    'title': 'My Post',
    'body': 'This is the content.',
    'userId': 1
}
response = requests.post(
    'https://jsonplaceholder.typicode.com/posts',
    json=new_post,
    headers={'Content-Type': 'application/json'}
)
print(f"Status Code: {response.status_code}")  # 201
print(response.json())
# {'title': 'My Post', 'body': 'This is the content.', 'userId': 1, 'id': 101}

# --- Using API Key Authentication ---
response = requests.get(
    'https://api.example.com/data',
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)
```

---

## Q5. Differentiate between REST vs SOAP API.

**REST (Representational State Transfer)** and **SOAP (Simple Object Access Protocol)** are two architectural approaches for building web APIs. REST is an architectural style, while SOAP is a strict protocol with formal specifications.

---

### Detailed Comparison Table

| Feature | REST API | SOAP API |
|---------|----------|----------|
| **Full Form** | Representational State Transfer | Simple Object Access Protocol |
| **Type** | Architectural style (set of guidelines) | Strict protocol with formal specification |
| **Data Format** | JSON (primary), XML, HTML, plain text | XML only (SOAP envelope) |
| **Transport Protocol** | HTTP/HTTPS (primarily) | HTTP, HTTPS, SMTP, TCP, JMS |
| **Statefulness** | Stateless (each request is independent) | Can be stateful or stateless |
| **Message Format** | Lightweight (plain JSON/XML) | Heavy (requires SOAP envelope, header, body) |
| **Security** | HTTPS, OAuth, JWT, API keys | WS-Security (built-in, enterprise-grade) |
| **Performance** | Faster (lightweight payloads, caching) | Slower (XML parsing overhead, larger payloads) |
| **Caching** | Supports HTTP caching (GET responses) | No built-in caching |
| **Error Handling** | HTTP status codes (200, 404, 500) | SOAP Fault element in XML |
| **WSDL** | Not required (optional OpenAPI/Swagger) | Required (Web Services Description Language) |
| **ACID Compliance** | No built-in transaction support | Supports WS-AtomicTransaction |
| **Bandwidth** | Low (compact JSON) | High (verbose XML envelope) |
| **Learning Curve** | Easy to learn and implement | Complex, steep learning curve |
| **Use Cases** | Web apps, mobile apps, public APIs, microservices | Banking, payment gateways, enterprise systems, telecom |
| **Examples** | Twitter API, GitHub API, Google Maps API | PayPal SOAP API, bank transaction systems |

---

### SOAP Message Structure (XML Envelope)

```xml
<?xml version="1.0"?>
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope">
  <soap:Header>
    <auth:Token xmlns:auth="http://example.com/auth">
      abc123token
    </auth:Token>
  </soap:Header>
  <soap:Body>
    <m:GetUser xmlns:m="http://example.com/users">
      <m:UserId>1</m:UserId>
    </m:GetUser>
  </soap:Body>
</soap:Envelope>
```

### REST Message (JSON)

```json
GET /users/1 HTTP/1.1
Host: api.example.com
Authorization: Bearer abc123token

Response:
{
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com"
}
```

**Observation:** The REST message is significantly smaller and simpler than the SOAP envelope for the same operation.

---

### Python Example -- Calling a REST API

```python
import requests

# REST API call -- simple and lightweight
response = requests.get('https://jsonplaceholder.typicode.com/users/1')

if response.status_code == 200:
    user = response.json()
    print(f"Name: {user['name']}")
    print(f"Email: {user['email']}")
else:
    print(f"Error: {response.status_code}")

# Name: Leanne Graham
# Email: Sincere@april.biz
```

### Python Example -- Calling a SOAP API

```python
import requests

# SOAP API call -- requires constructing an XML envelope
url = "http://www.dneonline.com/calculator.asmx"

# SOAP XML envelope for adding two numbers
soap_body = """<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tem="http://tempuri.org/">
  <soap:Body>
    <tem:Add>
      <tem:intA>5</tem:intA>
      <tem:intB>3</tem:intB>
    </tem:Add>
  </soap:Body>
</soap:Envelope>"""

headers = {
    'Content-Type': 'text/xml; charset=utf-8',
    'SOAPAction': 'http://tempuri.org/Add'
}

response = requests.post(url, data=soap_body, headers=headers)
print(response.text)
# <?xml version="1.0" encoding="utf-8"?>
# <soap:Envelope ...>
#   <soap:Body>
#     <AddResponse xmlns="http://tempuri.org/">
#       <AddResult>8</AddResult>
#     </AddResponse>
#   </soap:Body>
# </soap:Envelope>

# Parsing the XML response
import xml.etree.ElementTree as ET
root = ET.fromstring(response.text)
namespace = {'tem': 'http://tempuri.org/'}
result = root.find('.//tem:AddResult', namespace)
if result is not None:
    print(f"5 + 3 = {result.text}")  # 5 + 3 = 8
```

---

### When to Use Which?

| Scenario | Recommended |
|----------|-------------|
| Public-facing web/mobile API | **REST** |
| Microservices architecture | **REST** |
| Enterprise banking/payment systems | **SOAP** |
| Need built-in transaction support | **SOAP** |
| Lightweight, fast communication | **REST** |
| Strict security standards (WS-Security) | **SOAP** |
| Multiple transport protocols needed | **SOAP** |
| Browser-based applications | **REST** |

---

## Q6. Describe REST APIs and their HTTP methods.

### What is a REST API?

**REST (Representational State Transfer)** is an architectural style for designing networked applications. A REST API (also called RESTful API) uses **HTTP methods** to perform CRUD (Create, Read, Update, Delete) operations on resources identified by **URLs/URIs**.

REST was introduced by **Roy Fielding** in his doctoral dissertation in 2000.

---

### REST Principles (Constraints)

| Principle | Description |
|-----------|-------------|
| **Client-Server** | Client and server are separate; client handles the UI, server manages data and logic |
| **Stateless** | Each request contains all information needed; server does not store client state between requests |
| **Cacheable** | Responses can be cached by the client to improve performance |
| **Uniform Interface** | Consistent way to interact with resources via standard HTTP methods and URIs |
| **Layered System** | Architecture can have intermediate layers (load balancers, proxies) without affecting the client |
| **Code on Demand (optional)** | Server can send executable code (e.g., JavaScript) to the client |

---

### HTTP Methods in REST API

HTTP methods define the **action** to be performed on a resource. They map directly to CRUD operations:

| HTTP Method | CRUD Operation | Description | Request Body | Idempotent | Safe |
|-------------|----------------|-------------|:------------:|:----------:|:----:|
| **GET** | Read | Retrieve a resource or collection | No | Yes | Yes |
| **POST** | Create | Create a new resource | Yes | No | No |
| **PUT** | Update (Full) | Replace an entire resource | Yes | Yes | No |
| **PATCH** | Update (Partial) | Modify specific fields of a resource | Yes | No | No |
| **DELETE** | Delete | Remove a resource | Optional | Yes | No |

> **Idempotent:** Making the same request multiple times produces the same result.
> **Safe:** The request does not modify server data.

---

### Detailed HTTP Methods with Python Examples

#### 1. GET -- Retrieve Data

Used to **read** data from the server. Does not modify anything.

```python
import requests

# GET a single user
response = requests.get('https://jsonplaceholder.typicode.com/users/1')
print(f"Status: {response.status_code}")  # 200
user = response.json()
print(f"Name: {user['name']}")  # Leanne Graham

# GET a collection (all users)
response = requests.get('https://jsonplaceholder.typicode.com/users')
users = response.json()
print(f"Total users: {len(users)}")  # 10

# GET with query parameters (filtering)
params = {'userId': 1}
response = requests.get('https://jsonplaceholder.typicode.com/posts', params=params)
posts = response.json()
print(f"Posts by user 1: {len(posts)}")  # 10
```

#### 2. POST -- Create Data

Used to **create** a new resource on the server.

```python
# POST -- Create a new post
new_post = {
    'title': 'Python REST API Guide',
    'body': 'A comprehensive guide to REST APIs in Python.',
    'userId': 1
}

response = requests.post(
    'https://jsonplaceholder.typicode.com/posts',
    json=new_post
)
print(f"Status: {response.status_code}")  # 201 (Created)
created = response.json()
print(f"New post ID: {created['id']}")  # 101
print(created)
# {'title': 'Python REST API Guide', 'body': 'A comprehensive...', 'userId': 1, 'id': 101}
```

#### 3. PUT -- Full Update (Replace)

Used to **replace** the entire resource with new data.

```python
# PUT -- Replace the entire post
updated_post = {
    'id': 1,
    'title': 'Updated Title',
    'body': 'Completely new body content.',
    'userId': 1
}

response = requests.put(
    'https://jsonplaceholder.typicode.com/posts/1',
    json=updated_post
)
print(f"Status: {response.status_code}")  # 200
print(response.json())
# {'id': 1, 'title': 'Updated Title', 'body': 'Completely new body content.', 'userId': 1}
```

#### 4. PATCH -- Partial Update

Used to **modify specific fields** of a resource without replacing the entire object.

```python
# PATCH -- Update only the title
partial_update = {
    'title': 'Only Title Changed'
}

response = requests.patch(
    'https://jsonplaceholder.typicode.com/posts/1',
    json=partial_update
)
print(f"Status: {response.status_code}")  # 200
print(response.json())
# {'userId': 1, 'id': 1, 'title': 'Only Title Changed', 'body': '...(original body remains)...'}
```

#### 5. DELETE -- Remove Data

Used to **delete** a resource from the server.

```python
# DELETE -- Remove a post
response = requests.delete('https://jsonplaceholder.typicode.com/posts/1')
print(f"Status: {response.status_code}")  # 200
print(response.json())  # {}
```

---

### HTTP Status Codes

Status codes indicate the **result** of an HTTP request.

| Range | Category | Description |
|-------|----------|-------------|
| **1xx** | Informational | Request received, processing continues |
| **2xx** | Success | Request was successful |
| **3xx** | Redirection | Further action needed to complete request |
| **4xx** | Client Error | Request contains an error from the client side |
| **5xx** | Server Error | Server failed to fulfill a valid request |

#### Common Status Codes

| Code | Name | Description |
|------|------|-------------|
| 200 | OK | Request succeeded (GET, PUT, PATCH, DELETE) |
| 201 | Created | New resource created successfully (POST) |
| 204 | No Content | Success but no response body (DELETE) |
| 301 | Moved Permanently | Resource URL has changed permanently |
| 304 | Not Modified | Cached version is still valid |
| 400 | Bad Request | Invalid request syntax or parameters |
| 401 | Unauthorized | Authentication required or failed |
| 403 | Forbidden | Authenticated but not authorized for this resource |
| 404 | Not Found | Resource does not exist |
| 405 | Method Not Allowed | HTTP method not supported for this endpoint |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Generic server-side error |
| 502 | Bad Gateway | Server received invalid response from upstream |
| 503 | Service Unavailable | Server is temporarily down (maintenance/overload) |

---

### Handling Status Codes in Python

```python
import requests

response = requests.get('https://jsonplaceholder.typicode.com/users/1')

if response.status_code == 200:
    print("Success:", response.json()['name'])
elif response.status_code == 404:
    print("Resource not found!")
elif response.status_code == 401:
    print("Unauthorized -- check your API key.")
elif response.status_code >= 500:
    print("Server error -- try again later.")
else:
    print(f"Unexpected status: {response.status_code}")

# Using raise_for_status() for automatic error handling
try:
    response = requests.get('https://jsonplaceholder.typicode.com/users/999')
    response.raise_for_status()  # Raises HTTPError for 4xx/5xx
except requests.exceptions.HTTPError as e:
    print(f"HTTP Error: {e}")
except requests.exceptions.ConnectionError:
    print("Connection failed!")
except requests.exceptions.Timeout:
    print("Request timed out!")
```

---

## Q7. Explain the steps to scrap data from a public web page using Beautiful Soup.

**Web scraping** is the automated process of extracting data from websites. Python's **BeautifulSoup** library (from `bs4`) is one of the most popular tools for parsing HTML and XML documents and extracting useful information.

---

### Step-by-Step Process

---

### Step 1: Install Required Libraries

```bash
pip install requests beautifulsoup4
# Optional: for advanced parsing
pip install lxml
```

- `requests` -- Sends HTTP requests to fetch the web page
- `beautifulsoup4` -- Parses the HTML content and extracts data
- `lxml` -- A faster HTML/XML parser (optional but recommended)

---

### Step 2: Send an HTTP Request to Fetch the Web Page

```python
import requests

url = 'https://quotes.toscrape.com/'
response = requests.get(url)

# Check if the request was successful
print(f"Status Code: {response.status_code}")  # 200

# The HTML content of the page
html_content = response.text
print(html_content[:200])  # Print first 200 characters of HTML
```

---

### Step 3: Parse the HTML with BeautifulSoup

```python
from bs4 import BeautifulSoup

# Create a BeautifulSoup object
soup = BeautifulSoup(html_content, 'html.parser')
# Alternative parsers: 'lxml' (faster), 'html5lib' (most lenient)

# View the prettified (formatted) HTML
print(soup.prettify()[:500])
```

**Parsers Available:**

| Parser | Install | Speed | Leniency |
|--------|---------|-------|----------|
| `html.parser` | Built-in | Moderate | Moderate |
| `lxml` | `pip install lxml` | Fast | Moderate |
| `html5lib` | `pip install html5lib` | Slow | Very lenient (like a browser) |

---

### Step 4: Navigate and Search the Parse Tree

BeautifulSoup provides several methods to find elements:

#### a) `find()` -- Returns the **first** matching element

```python
# Find the first <h1> tag
h1_tag = soup.find('h1')
print(h1_tag.text)  # Quotes to Scrape

# Find by class name
first_quote = soup.find('div', class_='quote')
print(first_quote)
```

#### b) `find_all()` -- Returns a **list** of all matching elements

```python
# Find all quote divs
all_quotes = soup.find_all('div', class_='quote')
print(f"Total quotes on page: {len(all_quotes)}")  # 10

# Find all <a> tags (links)
all_links = soup.find_all('a')
for link in all_links[:5]:
    print(link.get('href'))
```

#### c) CSS Selectors with `select()`

```python
# Select by CSS selector
quotes = soup.select('div.quote span.text')
for q in quotes:
    print(q.text)

# Select by ID
# element = soup.select_one('#main-content')

# Select nested elements
# items = soup.select('div.container > ul > li')
```

#### d) Navigating the Tree

```python
# Access tag name, attributes, and text
tag = soup.find('a', class_='tag')
print(tag.name)         # a
print(tag.text)         # change
print(tag['href'])      # /tag/change/page/1/
print(tag.attrs)        # {'class': ['tag'], 'href': '/tag/change/page/1/'}

# Navigate to parent, siblings, children
# tag.parent       -- parent element
# tag.next_sibling -- next sibling element
# tag.children     -- iterator over direct children
```

---

### Step 5: Extract the Data

```python
quotes_data = []

for quote in soup.find_all('div', class_='quote'):
    text = quote.find('span', class_='text').text
    author = quote.find('small', class_='author').text
    tags = [tag.text for tag in quote.find_all('a', class_='tag')]

    quotes_data.append({
        'text': text,
        'author': author,
        'tags': tags
    })

# Display extracted data
for q in quotes_data[:3]:
    print(f"Author: {q['author']}")
    print(f"Quote: {q['text'][:60]}...")
    print(f"Tags: {', '.join(q['tags'])}")
    print()

# Author: Albert Einstein
# Quote: "The world as we have created it is a process of our thinki...
# Tags: change, deep-thoughts, thinking, world
#
# Author: J.K. Rowling
# Quote: "It is our choices, Harry, that show what we truly are, f...
# Tags: abilities, choices
#
# Author: Albert Einstein
# Quote: "There are only two ways to live your life. One is as tho...
# Tags: inspirational, life, live, miracle, miracles
```

---

### Step 6: Store the Data

```python
import pandas as pd

# Convert to DataFrame
df = pd.DataFrame(quotes_data)
print(df.head())
#                                                 text          author                              tags
# 0  "The world as we have created it is a process...  Albert Einstein  [change, deep-thoughts, thinking...
# 1  "It is our choices, Harry, that show what we ...     J.K. Rowling             [abilities, choices]

# Save to CSV
df.to_csv('quotes.csv', index=False)
print("Data saved to quotes.csv")

# Save to JSON
df.to_json('quotes.json', orient='records', indent=2)

# Save to Excel
df.to_excel('quotes.xlsx', index=False)
```

---

### Complete Practical Example -- Scraping Multiple Pages

```python
import requests
from bs4 import BeautifulSoup
import pandas as pd

all_quotes = []

# Scrape first 3 pages
for page_num in range(1, 4):
    url = f'https://quotes.toscrape.com/page/{page_num}/'
    response = requests.get(url)

    if response.status_code != 200:
        print(f"Failed to fetch page {page_num}")
        break

    soup = BeautifulSoup(response.text, 'html.parser')
    quotes = soup.find_all('div', class_='quote')

    if not quotes:
        print(f"No quotes found on page {page_num}. Stopping.")
        break

    for quote in quotes:
        text = quote.find('span', class_='text').text
        author = quote.find('small', class_='author').text
        tags = [tag.text for tag in quote.find_all('a', class_='tag')]
        all_quotes.append({
            'text': text,
            'author': author,
            'tags': ', '.join(tags)
        })

    print(f"Page {page_num}: scraped {len(quotes)} quotes")

# Page 1: scraped 10 quotes
# Page 2: scraped 10 quotes
# Page 3: scraped 10 quotes

df = pd.DataFrame(all_quotes)
print(f"\nTotal quotes scraped: {len(df)}")  # 30
print(df.head())
df.to_csv('all_quotes.csv', index=False)
```

---

## Q8. The website 'suryapatro.com' contains 100 astrologer records with the attributes id, name, address, and affiliation. The attributes id, name, and address contain single values, while affiliation contains multiple values. Extract 30 records ranging from id 50 to 80 using the Requests and BeautifulSoup libraries.

Below is a complete hypothetical scraping program that demonstrates the approach for extracting 30 specific records (id 50 to 80) from the given website, handling multi-value fields, and storing the results.

---

### Assumed HTML Structure

The program assumes each astrologer record on the website follows an HTML structure similar to:

```html
<div class="astrologer" data-id="50">
    <span class="id">50</span>
    <span class="name">Pandit Ram Sharma</span>
    <span class="address">Kathmandu, Nepal</span>
    <div class="affiliations">
        <span class="affiliation">Nepal Jyotish Parishad</span>
        <span class="affiliation">Vedic Astrology Society</span>
        <span class="affiliation">Himalayan Spiritual Center</span>
    </div>
</div>
```

---

### Complete Scraping Program

```python
import requests
from bs4 import BeautifulSoup
import pandas as pd

# ============================================================
# Configuration
# ============================================================
BASE_URL = "https://suryapatro.com/astrologers"
TARGET_START_ID = 50
TARGET_END_ID = 80      # inclusive
REQUIRED_RECORDS = 30   # id 50 to 80 = 31 values; we need 30 in range

# ============================================================
# Step 1: Initialize storage for extracted records
# ============================================================
extracted_records = []

# ============================================================
# Step 2: Send HTTP Request and Fetch the Page(s)
# ============================================================
# The website may have pagination. We iterate through pages
# until we collect all required records.

page = 1
records_collected = 0

while records_collected < REQUIRED_RECORDS:
    # Construct the URL (handles pagination)
    url = f"{BASE_URL}?page={page}"
    print(f"Fetching: {url}")

    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()  # Raise error for 4xx/5xx
    except requests.exceptions.RequestException as e:
        print(f"Error fetching page {page}: {e}")
        break

    # ========================================================
    # Step 3: Parse the HTML Content
    # ========================================================
    soup = BeautifulSoup(response.text, 'html.parser')

    # Find all astrologer record containers
    astrologer_divs = soup.find_all('div', class_='astrologer')

    if not astrologer_divs:
        print(f"No records found on page {page}. Stopping.")
        break

    # ========================================================
    # Step 4: Extract Data from Each Record
    # ========================================================
    for div in astrologer_divs:
        # Extract the astrologer ID
        astrologer_id = div.find('span', class_='id')
        if astrologer_id is None:
            continue

        astrologer_id = int(astrologer_id.text.strip())

        # Filter: only keep records with id between 50 and 80
        if astrologer_id < TARGET_START_ID:
            continue  # Skip records before our range
        if astrologer_id > TARGET_END_ID:
            continue  # Skip records after our range

        # Extract single-value attributes
        name = div.find('span', class_='name')
        name = name.text.strip() if name else 'N/A'

        address = div.find('span', class_='address')
        address = address.text.strip() if address else 'N/A'

        # Extract multi-value attribute: affiliation
        # An astrologer may have multiple affiliations
        affiliation_tags = div.find_all('span', class_='affiliation')
        affiliations = [tag.text.strip() for tag in affiliation_tags]

        # Store the record
        extracted_records.append({
            'id': astrologer_id,
            'name': name,
            'address': address,
            'affiliation': affiliations  # List of multiple values
        })

        records_collected += 1
        print(f"  Extracted: ID={astrologer_id}, Name={name}, "
              f"Affiliations={len(affiliations)}")

        # Stop if we have collected enough records
        if records_collected >= REQUIRED_RECORDS:
            break

    page += 1

# ============================================================
# Step 5: Convert to DataFrame and Handle Multi-Value Field
# ============================================================
print(f"\nTotal records extracted: {len(extracted_records)}")

# Create DataFrame
df = pd.DataFrame(extracted_records)

# Convert the affiliation list to a comma-separated string for storage
df['affiliation'] = df['affiliation'].apply(lambda x: ' | '.join(x))

print("\n--- Extracted Data (first 10 records) ---")
print(df.head(10).to_string(index=False))

# Expected Output:
#  id                 name              address                                    affiliation
#  50  Pandit Ram Sharma     Kathmandu, Nepal  Nepal Jyotish Parishad | Vedic Astrology Society
#  51  Jyotishi Hari Prasad  Pokhara, Nepal    Himalayan Astro Center
#  52  Acharya Shiva Dutta   Bhaktapur, Nepal  Nepal Jyotish Parishad | Vedic Research Institute
#  ...

# ============================================================
# Step 6: Save the Data
# ============================================================

# Save to CSV
df.to_csv('astrologers_50_to_80.csv', index=False, encoding='utf-8')
print("\nData saved to 'astrologers_50_to_80.csv'")

# Save to JSON (preserving affiliation as a list)
df_json = pd.DataFrame(extracted_records)  # Use original list format
df_json.to_json('astrologers_50_to_80.json', orient='records', indent=2,
                force_ascii=False)
print("Data saved to 'astrologers_50_to_80.json'")

# Save to Excel
df.to_excel('astrologers_50_to_80.xlsx', index=False)
print("Data saved to 'astrologers_50_to_80.xlsx'")
```

---

### Alternative Approach: Using `data-id` Attribute

If the HTML uses `data-id` attributes on the div element, we can filter more efficiently:

```python
# Alternative: directly target divs by data-id attribute
for target_id in range(50, 81):  # 50 to 80 inclusive
    div = soup.find('div', class_='astrologer', attrs={'data-id': str(target_id)})
    if div:
        name = div.find('span', class_='name').text.strip()
        address = div.find('span', class_='address').text.strip()
        affiliations = [a.text.strip() for a in div.find_all('span', class_='affiliation')]
        extracted_records.append({
            'id': target_id,
            'name': name,
            'address': address,
            'affiliation': affiliations
        })
```

---

### Handling Multi-Value Affiliations -- Detailed

Since `affiliation` contains **multiple values**, there are two common strategies for storing them:

```python
# Strategy 1: Store as a delimited string (flat format)
# Good for: CSV files, simple display
df['affiliation_str'] = df['affiliation'].apply(lambda x: ' | '.join(x))
# "Nepal Jyotish Parishad | Vedic Astrology Society"

# Strategy 2: Explode into separate rows (normalized format)
# Good for: analysis, counting affiliations
df_exploded = df.explode('affiliation')
print(df_exploded[['id', 'name', 'affiliation']].head())
#    id               name                     affiliation
#    50  Pandit Ram Sharma    Nepal Jyotish Parishad
#    50  Pandit Ram Sharma    Vedic Astrology Society
#    50  Pandit Ram Sharma    Himalayan Spiritual Center
#    51  Jyotishi Hari Prasad Himalayan Astro Center
```

---

### Key Points of the Solution

| Aspect | Approach Used |
|--------|---------------|
| **HTTP Requests** | `requests.get()` with error handling and timeout |
| **HTML Parsing** | `BeautifulSoup` with `html.parser` |
| **Pagination** | Loop through pages until 30 records are collected |
| **ID Filtering** | Check if `astrologer_id` is between 50 and 80 |
| **Multi-value field** | `find_all()` to extract all affiliation spans into a list |
| **Data Storage** | `pandas DataFrame` exported to CSV, JSON, and Excel |

---

## Q9. Write short notes on: A. Chunking, B. Lazy Evaluation

---

### A. Chunking

**Chunking** is a technique for processing large datasets by dividing them into smaller, manageable pieces called **chunks**. This is essential when the dataset is too large to fit entirely in memory (RAM).

#### Why Chunking?

When working with very large files (e.g., a 10 GB CSV file), loading the entire file into a DataFrame with `pd.read_csv()` will either crash the program (MemoryError) or make the system extremely slow. Chunking solves this by reading and processing the file **piece by piece**.

#### How Chunking Works in Pandas

The `chunksize` parameter in `pd.read_csv()` returns a **TextFileReader iterator** instead of a DataFrame. Each iteration yields a chunk (a DataFrame with `chunksize` rows).

```python
import pandas as pd

# ============================================================
# Without Chunking -- loads entire file into memory (risky for large files)
# ============================================================
# df = pd.read_csv('large_file.csv')  # May cause MemoryError!

# ============================================================
# With Chunking -- processes file in manageable pieces
# ============================================================
chunk_size = 10000  # Process 10,000 rows at a time

# Example 1: Calculate total sum of a column in a large file
total_salary = 0
row_count = 0

for chunk in pd.read_csv('employees.csv', chunksize=chunk_size):
    total_salary += chunk['salary'].sum()
    row_count += len(chunk)
    print(f"Processed {row_count} rows so far...")

print(f"Total salary: {total_salary}")
print(f"Total rows: {row_count}")
# Processed 10000 rows so far...
# Processed 20000 rows so far...
# ...
# Total salary: 5000000000
# Total rows: 100000
```

```python
# Example 2: Filter and save specific rows from a large file
filtered_chunks = []

for chunk in pd.read_csv('large_data.csv', chunksize=5000):
    # Filter rows where age > 30
    filtered = chunk[chunk['age'] > 30]
    filtered_chunks.append(filtered)

# Combine all filtered chunks into a single DataFrame
result = pd.concat(filtered_chunks, ignore_index=True)
print(f"Filtered records: {len(result)}")
result.to_csv('filtered_output.csv', index=False)
```

```python
# Example 3: Chunking with other file formats
# SQL query with chunking
import sqlite3

conn = sqlite3.connect('large_database.db')
chunks = pd.read_sql('SELECT * FROM transactions', conn, chunksize=10000)

for chunk in chunks:
    # Process each chunk
    print(f"Processing chunk with {len(chunk)} rows")

conn.close()
```

#### Benefits of Chunking

| Benefit | Description |
|---------|-------------|
| **Memory Efficiency** | Only one chunk resides in memory at a time |
| **Scalability** | Can process files of any size, even larger than available RAM |
| **Progress Monitoring** | Can track progress as each chunk is processed |
| **Parallel Processing** | Chunks can be distributed across multiple cores or machines |

---

### B. Lazy Evaluation

**Lazy Evaluation** is a computation strategy where expressions are **not evaluated until their values are actually needed**. Instead of computing everything upfront (eager evaluation), lazy evaluation defers computation, producing values **on demand**.

#### Lazy vs Eager Evaluation

| Feature | Eager Evaluation | Lazy Evaluation |
|---------|-----------------|-----------------|
| **When computed** | Immediately when defined | Only when value is requested |
| **Memory usage** | Stores all results in memory | Generates values one at a time |
| **Performance** | May compute unnecessary values | Only computes what is needed |
| **Python examples** | `list()`, `dict()`, list comprehensions | Generators, `map()`, `filter()`, `range()`, `itertools` |

#### Example: Eager vs Lazy

```python
# ============================================================
# Eager Evaluation -- computes ALL values immediately
# ============================================================
squares_list = [x ** 2 for x in range(1_000_000)]
# Creates a list of 1 million items in memory immediately
# Memory: ~8 MB for integers

# ============================================================
# Lazy Evaluation -- computes values ON DEMAND
# ============================================================
squares_gen = (x ** 2 for x in range(1_000_000))
# Creates a generator object -- NO computation happens yet
# Memory: negligible (just the generator object)

# Values are produced one at a time when requested
print(next(squares_gen))  # 0  (only now is the first value computed)
print(next(squares_gen))  # 1
print(next(squares_gen))  # 4
```

#### Lazy Evaluation with Generators

A **generator** is the primary mechanism for lazy evaluation in Python. It uses `yield` instead of `return`.

```python
# Generator function -- produces values lazily
def fibonacci(limit):
    a, b = 0, 1
    count = 0
    while count < limit:
        yield a          # Pauses here, returns value, resumes on next call
        a, b = b, a + b
        count += 1

# Create generator (no computation yet)
fib = fibonacci(10)

# Values are generated on demand
print(next(fib))  # 0
print(next(fib))  # 1
print(next(fib))  # 1
print(next(fib))  # 2

# Iterate through remaining values
for num in fib:
    print(num, end=' ')
# 3 5 8 13 21 34
```

#### Lazy Built-in Functions in Python

```python
# range() -- lazy in Python 3
r = range(1_000_000_000)  # Does NOT create a billion numbers in memory
print(r[999_999_999])     # 999999999 -- computed on access

# map() -- lazy
squares = map(lambda x: x ** 2, [1, 2, 3, 4, 5])
print(type(squares))  # <class 'map'>
print(next(squares))  # 1
print(next(squares))  # 4
print(list(squares))  # [9, 16, 25] -- remaining values

# filter() -- lazy
evens = filter(lambda x: x % 2 == 0, range(20))
print(next(evens))  # 0
print(next(evens))  # 2
print(next(evens))  # 4

# zip() -- lazy
zipped = zip([1, 2, 3], ['a', 'b', 'c'])
print(next(zipped))  # (1, 'a')
```

#### Lazy Evaluation with `itertools`

The `itertools` module provides a collection of lazy iterators for efficient looping.

```python
import itertools

# itertools.count() -- infinite lazy counter
counter = itertools.count(start=1, step=2)
print(next(counter))  # 1
print(next(counter))  # 3
print(next(counter))  # 5

# itertools.chain() -- lazily chain multiple iterables
combined = itertools.chain([1, 2], [3, 4], [5, 6])
print(list(combined))  # [1, 2, 3, 4, 5, 6]

# itertools.islice() -- lazy slicing of any iterator
first_five = itertools.islice(itertools.count(100), 5)
print(list(first_five))  # [100, 101, 102, 103, 104]

# itertools.takewhile() -- take items while condition is True
nums = itertools.takewhile(lambda x: x < 5, range(10))
print(list(nums))  # [0, 1, 2, 3, 4]
```

#### Lazy Evaluation in File Processing

```python
# Lazy reading of a large file -- line by line
def read_large_file(filepath):
    """Generator that yields one line at a time."""
    with open(filepath, 'r') as f:
        for line in f:
            yield line.strip()

# Only one line is in memory at a time
for line in read_large_file('huge_log.txt'):
    if 'ERROR' in line:
        print(line)
        break  # Stops reading after first error -- no wasted computation
```

#### Benefits of Lazy Evaluation

| Benefit | Description |
|---------|-------------|
| **Memory Efficiency** | Values generated one at a time; not stored in memory |
| **Performance** | Avoids computing values that are never used |
| **Infinite Sequences** | Can represent infinite data streams (e.g., `itertools.count()`) |
| **Composability** | Generators can be chained and composed efficiently |
| **Faster Startup** | Computation begins immediately; no waiting for full dataset |

#### Connection Between Chunking and Lazy Evaluation

Chunking and lazy evaluation are closely related concepts. Chunking in pandas effectively uses a form of lazy evaluation -- the `pd.read_csv(chunksize=...)` function returns a **lazy iterator** that reads the file chunk by chunk, only loading data into memory when the next chunk is requested.

```python
# This is essentially lazy evaluation applied to file reading
chunks = pd.read_csv('data.csv', chunksize=1000)
# 'chunks' is a lazy iterator -- no data is loaded yet

# Data is loaded only when we iterate
for chunk in chunks:
    process(chunk)  # Only this chunk is in memory
```

---
