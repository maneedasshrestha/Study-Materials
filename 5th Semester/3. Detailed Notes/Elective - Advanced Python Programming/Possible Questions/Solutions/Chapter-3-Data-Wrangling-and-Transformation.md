# Advanced Python Programming - Important Questions & Solutions

> **Subject:** ENCT 325 - Advanced Python Programming for Data Science
> **Chapter:** 3 - Advanced Data Wrangling and Transformation
> **College:** IOE TU | Khwopa College of Engineering

---

# Chapter 3: Advanced Data Wrangling and Transformation

---

## Q1. Explain Merging, Joining, Reshaping and Pivoting in pandas with example.

Data wrangling frequently requires combining multiple datasets and restructuring them into a desired layout. Pandas provides powerful operations -- **merging, joining, reshaping, and pivoting** -- to accomplish this.

---

### 1. Merging (`pd.merge()`)

Merging combines two DataFrames based on one or more **common columns (keys)**, similar to SQL JOIN operations. It supports four types of merges:

| Type | Description |
|------|-------------|
| `inner` | Only matching rows from both DataFrames (default) |
| `left` | All rows from the left DataFrame + matching from right |
| `right` | All rows from the right DataFrame + matching from left |
| `outer` | All rows from both DataFrames; NaN where no match |

```python
import pandas as pd

# Sample DataFrames
students = pd.DataFrame({
    'student_id': [1, 2, 3, 4],
    'name': ['Alice', 'Bob', 'Charlie', 'Diana']
})

scores = pd.DataFrame({
    'student_id': [1, 2, 3, 5],
    'marks': [85, 92, 78, 88]
})

# Inner Merge -- only matching student_ids (1, 2, 3)
inner = pd.merge(students, scores, on='student_id', how='inner')
print(inner)
#    student_id     name  marks
# 0           1    Alice     85
# 1           2      Bob     92
# 2           3  Charlie     78

# Left Merge -- all students, NaN marks for student_id=4
left = pd.merge(students, scores, on='student_id', how='left')
print(left)
#    student_id     name  marks
# 0           1    Alice   85.0
# 1           2      Bob   92.0
# 2           3  Charlie   78.0
# 3           4    Diana    NaN

# Outer Merge -- all rows from both sides
outer = pd.merge(students, scores, on='student_id', how='outer')
print(outer)
#    student_id     name  marks
# 0           1    Alice   85.0
# 1           2      Bob   92.0
# 2           3  Charlie   78.0
# 3           4    Diana    NaN
# 4           5      NaN   88.0

# Merging on differently named columns
scores2 = scores.rename(columns={'student_id': 'sid'})
merged = pd.merge(students, scores2, left_on='student_id', right_on='sid', how='inner')
```

---

### 2. Joining (`DataFrame.join()`)

Joining combines DataFrames based on their **index** rather than columns. It is essentially a convenience wrapper around `merge()` that defaults to index-based alignment.

```python
# DataFrames with meaningful indices
df1 = pd.DataFrame({'salary': [50000, 60000, 70000]}, index=['Alice', 'Bob', 'Charlie'])
df2 = pd.DataFrame({'department': ['HR', 'IT', 'Finance']}, index=['Alice', 'Bob', 'Diana'])

# Left join (default) -- all rows from df1
result = df1.join(df2, how='left')
print(result)
#          salary department
# Alice     50000         HR
# Bob       60000         IT
# Charlie   70000        NaN

# Outer join -- all rows from both
result_outer = df1.join(df2, how='outer')
print(result_outer)
#           salary department
# Alice    50000.0         HR
# Bob      60000.0         IT
# Charlie  70000.0        NaN
# Diana        NaN    Finance
```

**Key difference from merge:** `join()` uses the index by default, while `merge()` uses columns by default.

---

### 3. Reshaping (`stack()` and `unstack()`, `melt()`)

Reshaping transforms data between **wide format** and **long format**.

#### a) `melt()` -- Wide to Long

```python
# Wide format data
wide_df = pd.DataFrame({
    'student': ['Alice', 'Bob'],
    'math': [85, 90],
    'science': [92, 88],
    'english': [78, 95]
})
print(wide_df)
#   student  math  science  english
# 0   Alice    85       92       78
# 1     Bob    90       88       95

# Melt to long format
long_df = pd.melt(wide_df, id_vars=['student'],
                   value_vars=['math', 'science', 'english'],
                   var_name='subject', value_name='marks')
print(long_df)
#   student  subject  marks
# 0   Alice     math     85
# 1     Bob     math     90
# 2   Alice  science     92
# 3     Bob  science     88
# 4   Alice  english     78
# 5     Bob  english     95
```

#### b) `stack()` and `unstack()`

```python
# stack() -- pivots columns into rows (wide -> long)
df = pd.DataFrame({'math': [85, 90], 'science': [92, 88]},
                   index=['Alice', 'Bob'])
stacked = df.stack()
print(stacked)
# Alice  math       85
#        science    92
# Bob    math       90
#        science    88

# unstack() -- pivots rows into columns (long -> wide)
unstacked = stacked.unstack()
print(unstacked)
#        math  science
# Alice    85       92
# Bob      90       88
```

---

### 4. Pivoting (`pivot()` and `pivot_table()`)

Pivoting restructures data by turning unique values from one column into multiple columns.

#### a) `pivot()` -- simple reshaping (no aggregation)

```python
long_data = pd.DataFrame({
    'student': ['Alice', 'Alice', 'Bob', 'Bob'],
    'subject': ['math', 'science', 'math', 'science'],
    'marks': [85, 92, 90, 88]
})

pivoted = long_data.pivot(index='student', columns='subject', values='marks')
print(pivoted)
# subject  math  science
# student
# Alice      85       92
# Bob        90       88
```

#### b) `pivot_table()` -- with aggregation (handles duplicates)

```python
sales_data = pd.DataFrame({
    'region': ['East', 'East', 'West', 'West', 'East', 'West'],
    'product': ['A', 'B', 'A', 'B', 'A', 'A'],
    'revenue': [100, 200, 150, 250, 120, 180]
})

# pivot_table with aggregation (mean by default)
pt = pd.pivot_table(sales_data, values='revenue',
                     index='region', columns='product',
                     aggfunc='sum', fill_value=0)
print(pt)
# product    A    B
# region
# East     220  200
# West     330  250

# Multiple aggregation functions
pt2 = pd.pivot_table(sales_data, values='revenue',
                      index='region', columns='product',
                      aggfunc=['sum', 'mean'], fill_value=0)
print(pt2)
```

**Key difference:** `pivot()` fails if there are duplicate entries for the same index-column pair, while `pivot_table()` handles duplicates by applying an aggregation function.

---

## Q2. How do you handle missing values in in python ?

Missing values (also called null values or NaN) are a common problem in real-world datasets. They can arise from data entry errors, sensor failures, merging mismatches, or incomplete data collection. Python's **pandas** library provides a comprehensive toolkit for detecting, analyzing, and handling missing data.

### Types of Missing Data

| Type | Meaning | Example |
|------|---------|---------|
| **MCAR** (Missing Completely at Random) | Missingness is unrelated to any variable | Random sensor glitch |
| **MAR** (Missing at Random) | Missingness depends on other observed variables | Men less likely to report weight |
| **MNAR** (Missing Not at Random) | Missingness depends on the missing value itself | High-income people skip income question |

### 1. Detecting Missing Values

```python
import pandas as pd
import numpy as np

df = pd.DataFrame({
    'name': ['Alice', 'Bob', None, 'Diana'],
    'age': [25, np.nan, 30, np.nan],
    'salary': [50000, 60000, np.nan, 70000],
    'city': ['KTM', None, 'PKR', 'BRT']
})

# Check for missing values
print(df.isnull())        # Boolean DataFrame (True = missing)
print(df.notnull())       # Opposite of isnull()

# Count missing values per column
print(df.isnull().sum())
# name      1
# age       2
# salary    1
# city      1

# Percentage of missing values
print((df.isnull().sum() / len(df)) * 100)

# Total missing values in entire DataFrame
print(df.isnull().sum().sum())  # 5
```

### 2. Removing Missing Values (`dropna()`)

This approach is suitable when the proportion of missing data is small and the data is MCAR.

```python
# Drop rows with ANY missing value
df_dropped = df.dropna()

# Drop rows where ALL values are missing
df_dropped_all = df.dropna(how='all')

# Drop rows with missing values in specific columns only
df_dropped_subset = df.dropna(subset=['age', 'salary'])

# Drop columns with any missing value
df_dropped_cols = df.dropna(axis=1)

# Keep rows with at least 3 non-null values
df_thresh = df.dropna(thresh=3)
```

### 3. Filling Missing Values (`fillna()`)

Imputation replaces missing values with a substitute. The choice of strategy depends on data type and distribution.

```python
# Fill with a constant value
df['city'] = df['city'].fillna('Unknown')

# Fill with mean (for numerical, normally distributed data)
df['age'] = df['age'].fillna(df['age'].mean())

# Fill with median (robust to outliers)
df['salary'] = df['salary'].fillna(df['salary'].median())

# Fill with mode (for categorical data)
df['name'] = df['name'].fillna(df['name'].mode()[0])

# Forward fill -- propagate last valid value forward (time-series)
df['age'] = df['age'].ffill()

# Backward fill -- use next valid value
df['age'] = df['age'].bfill()
```

### 4. Interpolation

Interpolation estimates missing values based on surrounding data points. It is especially useful for **time-series** and **ordered data**.

```python
df = pd.DataFrame({
    'temperature': [20, np.nan, np.nan, 26, 28, np.nan, 32]
})

# Linear interpolation (default)
df['temp_linear'] = df['temperature'].interpolate(method='linear')
# Result: [20, 22, 24, 26, 28, 30, 32]

# Polynomial interpolation
df['temp_poly'] = df['temperature'].interpolate(method='polynomial', order=2)

# Time-based interpolation
df_time = pd.DataFrame({
    'value': [10, np.nan, np.nan, 40]
}, index=pd.date_range('2025-01-01', periods=4, freq='D'))
df_time['interpolated'] = df_time['value'].interpolate(method='time')
```

### 5. Advanced: Using Scikit-learn Imputers

```python
from sklearn.impute import SimpleImputer, KNNImputer

data = pd.DataFrame({
    'age': [25, np.nan, 30, 35, np.nan],
    'income': [50000, 60000, np.nan, 80000, 55000]
})

# SimpleImputer -- fills with mean, median, or most_frequent
imputer = SimpleImputer(strategy='mean')
data_imputed = pd.DataFrame(
    imputer.fit_transform(data), columns=data.columns
)

# KNNImputer -- fills using K-Nearest Neighbors
knn_imputer = KNNImputer(n_neighbors=2)
data_knn = pd.DataFrame(
    knn_imputer.fit_transform(data), columns=data.columns
)
```

### 6. Replacing Specific Sentinel Values

Sometimes missing data is encoded as special values like `-1`, `999`, or `'N/A'`.

```python
df = pd.DataFrame({'score': [85, -1, 92, 999, 78]})

# Replace sentinel values with NaN
df['score'] = df['score'].replace([-1, 999], np.nan)

# Then handle as normal missing values
df['score'] = df['score'].fillna(df['score'].median())
```

### Summary of Strategies

| Strategy | When to Use |
|----------|-------------|
| `dropna()` | Small % missing, MCAR data |
| `fillna(mean)` | Numerical, normally distributed |
| `fillna(median)` | Numerical, skewed distribution |
| `fillna(mode)` | Categorical data |
| `ffill/bfill` | Time-series / sequential data |
| `interpolate()` | Ordered numerical data |
| `KNNImputer` | Complex relationships between features |

---

## Q3. How do you handle categorical, timeseries data in Python? Explain with example.

### Part A: Handling Categorical Data

Categorical data represents variables that take a limited, fixed set of values (e.g., gender, color, grade). Pandas provides a dedicated `Categorical` dtype and several techniques for working with such data.

#### 1. Creating and Converting Categorical Data

```python
import pandas as pd
import numpy as np

df = pd.DataFrame({
    'name': ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve'],
    'grade': ['A', 'B', 'A', 'C', 'B'],
    'city': ['KTM', 'PKR', 'KTM', 'BRT', 'PKR']
})

# Convert to categorical dtype
df['grade'] = df['grade'].astype('category')
print(df['grade'].dtype)  # category

# Check categories
print(df['grade'].cat.categories)  # Index(['A', 'B', 'C'], dtype='object')
```

#### 2. Ordered (Ordinal) Categories

```python
from pandas.api.types import CategoricalDtype

# Define order: C < B < A
grade_type = CategoricalDtype(categories=['C', 'B', 'A'], ordered=True)
df['grade'] = df['grade'].astype(grade_type)

# Now comparisons work
print(df[df['grade'] > 'B'])  # Students with grade A only

# Sorting respects the order
print(df.sort_values('grade'))
# Diana (C), Bob (B), Eve (B), Alice (A), Charlie (A)
```

#### 3. Encoding Categorical Data for Machine Learning

Machine learning models require numerical input. Two main encoding approaches:

```python
# a) Label Encoding -- assigns integer to each category
from sklearn.preprocessing import LabelEncoder

le = LabelEncoder()
df['grade_encoded'] = le.fit_transform(df['grade'])
print(df[['grade', 'grade_encoded']])
# grade  grade_encoded
#   A          0
#   B          1
#   A          0
#   C          2
#   B          1

# b) One-Hot Encoding -- creates binary columns per category
df_onehot = pd.get_dummies(df, columns=['city'], prefix='city')
print(df_onehot)
# Adds columns: city_BRT, city_KTM, city_PKR with 0/1 values
```

#### 4. Memory Benefits of Categorical Type

```python
# String column uses more memory
df['city_str'] = df['city'].astype('object')
print(df['city_str'].memory_usage(deep=True))  # e.g., 370 bytes

df['city_cat'] = df['city'].astype('category')
print(df['city_cat'].memory_usage(deep=True))  # e.g., 274 bytes
# Categories stored once; rows store integer codes internally
```

---

### Part B: Handling Time-Series Data

Time-series data is a sequence of data points indexed by time. Pandas has extensive support for dates, times, and time-indexed operations.

#### 1. Creating and Parsing DateTime Data

```python
import pandas as pd

# From strings
df = pd.DataFrame({
    'date_str': ['2025-01-01', '2025-01-02', '2025-01-03', '2025-01-04'],
    'sales': [200, 350, 280, 410]
})

# Convert string to datetime
df['date'] = pd.to_datetime(df['date_str'])
print(df['date'].dtype)  # datetime64[ns]

# Handling different formats
df2 = pd.DataFrame({'d': ['01/03/2025', '02/03/2025']})
df2['date'] = pd.to_datetime(df2['d'], format='%d/%m/%Y')

# Generate date range
dates = pd.date_range(start='2025-01-01', periods=30, freq='D')
print(dates)
```

#### 2. Setting DateTime Index and Extracting Components

```python
# Set datetime as index
df = df.set_index('date')

# Extract date components
df['year'] = df.index.year
df['month'] = df.index.month
df['day_of_week'] = df.index.dayofweek    # Monday=0, Sunday=6
df['day_name'] = df.index.day_name()       # 'Monday', 'Tuesday', etc.
df['quarter'] = df.index.quarter
```

#### 3. Resampling -- Changing Frequency

Resampling converts time-series data from one frequency to another.

```python
# Create daily sales data
dates = pd.date_range('2025-01-01', periods=90, freq='D')
daily_sales = pd.DataFrame({'sales': np.random.randint(100, 500, 90)}, index=dates)

# Downsample: Daily -> Monthly (aggregate)
# 'ME' = month-end (pandas 2.2+; older pandas accepts 'M' but warns).
monthly = daily_sales.resample('ME').sum()
print(monthly)

# Downsample: Daily -> Weekly mean
weekly_avg = daily_sales.resample('W').mean()

# Upsample: Monthly -> Daily (requires filling)
monthly_data = pd.DataFrame({'value': [100, 200, 300]},
                             index=pd.date_range('2025-01-01', periods=3, freq='ME'))
daily_upsampled = monthly_data.resample('D').ffill()  # Forward fill
```

#### 4. Rolling (Moving) Window Operations

```python
# 7-day moving average -- smooths short-term fluctuations
daily_sales['rolling_7'] = daily_sales['sales'].rolling(window=7).mean()

# 30-day rolling sum
daily_sales['rolling_sum_30'] = daily_sales['sales'].rolling(window=30).sum()

# Expanding window -- cumulative from start
daily_sales['cumulative_mean'] = daily_sales['sales'].expanding().mean()
```

#### 5. Shifting and Differencing

```python
# Lag / Lead
daily_sales['prev_day'] = daily_sales['sales'].shift(1)   # Previous day
daily_sales['next_day'] = daily_sales['sales'].shift(-1)   # Next day

# Day-over-day change
daily_sales['change'] = daily_sales['sales'].diff()

# Percentage change
daily_sales['pct_change'] = daily_sales['sales'].pct_change()
```

#### 6. Handling Time Zones

```python
# Localize to a timezone
df.index = df.index.tz_localize('Asia/Kathmandu')

# Convert to another timezone
df.index = df.index.tz_convert('UTC')
```

#### 7. Filtering by Date Range

```python
# Boolean indexing
mask = (daily_sales.index >= '2025-02-01') & (daily_sales.index < '2025-03-01')
feb_sales = daily_sales[mask]

# Using loc with string slicing
feb_sales = daily_sales.loc['2025-02':'2025-02']
```

---

## Q4. Explain feature transformation, encoding, and scaling operations.

Feature transformation, encoding, and scaling are essential **preprocessing steps** in machine learning that convert raw data into a format suitable for model training. These operations improve model performance, convergence speed, and interpretability.

---

### 1. Feature Transformation

Feature transformation modifies the distribution or structure of features to make them more suitable for modeling.

#### a) Log Transformation

Reduces right-skewness and handles large-range data. Used when data spans several orders of magnitude.

```python
import numpy as np
import pandas as pd

df = pd.DataFrame({'income': [20000, 35000, 50000, 120000, 1000000]})

# Log transformation (add 1 to handle zeros)
df['income_log'] = np.log1p(df['income'])
print(df)
#     income  income_log
# 0    20000    9.903538
# 1    35000   10.463118
# 2    50000   10.819798
# 3   120000   11.695255
# 4  1000000   13.815512
```

#### b) Square Root Transformation

Milder than log; useful for count data.

```python
df['income_sqrt'] = np.sqrt(df['income'])
```

#### c) Box-Cox Transformation

Automatically finds the best power transformation to make data more normal.

```python
from scipy.stats import boxcox

df = pd.DataFrame({'values': [10, 20, 30, 50, 100, 200]})
df['values_bc'], lambda_param = boxcox(df['values'])
print(f"Optimal lambda: {lambda_param}")
```

#### d) Polynomial Features

Creates new features by computing polynomial combinations of existing features.

```python
from sklearn.preprocessing import PolynomialFeatures

X = pd.DataFrame({'x1': [1, 2, 3], 'x2': [4, 5, 6]})

poly = PolynomialFeatures(degree=2, include_bias=False)
X_poly = poly.fit_transform(X)
print(poly.get_feature_names_out())
# ['x1', 'x2', 'x1^2', 'x1 x2', 'x2^2']
```

#### e) Binning / Discretization

Converts continuous values into discrete bins/categories.

```python
df = pd.DataFrame({'age': [15, 22, 35, 45, 60, 72]})

# Equal-width bins
df['age_group'] = pd.cut(df['age'], bins=[0, 18, 35, 60, 100],
                          labels=['Child', 'Young', 'Middle', 'Senior'])

# Equal-frequency (quantile) bins
df['age_quantile'] = pd.qcut(df['age'], q=3, labels=['Low', 'Mid', 'High'])
```

---

### 2. Feature Encoding

Encoding converts categorical (non-numeric) features into numerical representations.

#### a) Label Encoding

Assigns a unique integer to each category. Suitable for **ordinal** data where order matters.

```python
from sklearn.preprocessing import LabelEncoder

df = pd.DataFrame({'size': ['Small', 'Medium', 'Large', 'Medium', 'Small']})

le = LabelEncoder()
df['size_encoded'] = le.fit_transform(df['size'])
print(df)
#     size  size_encoded
# 0  Small             2
# 1 Medium             1
# 2  Large             0
# 3 Medium             1
# 4  Small             2
```

> **Caution:** Label encoding imposes an artificial ordering. Use ordinal encoding with explicit order for ordinal data.

#### b) Ordinal Encoding (with explicit order)

```python
from sklearn.preprocessing import OrdinalEncoder

df = pd.DataFrame({'education': ['High School', 'Bachelors', 'Masters', 'PhD']})

oe = OrdinalEncoder(categories=[['High School', 'Bachelors', 'Masters', 'PhD']])
df['edu_encoded'] = oe.fit_transform(df[['education']])
# High School=0, Bachelors=1, Masters=2, PhD=3
```

#### c) One-Hot Encoding (Nominal Data)

Creates binary columns for each category. Best for **nominal** data with no inherent order.

```python
df = pd.DataFrame({'color': ['Red', 'Blue', 'Green', 'Red', 'Blue']})

# Using pandas
df_encoded = pd.get_dummies(df, columns=['color'], prefix='color', drop_first=True)
print(df_encoded)
#    color_Green  color_Red
# 0           0          1
# 1           0          0
# 2           1          0
# 3           0          1
# 4           0          0

# Using sklearn
from sklearn.preprocessing import OneHotEncoder
ohe = OneHotEncoder(sparse_output=False, drop='first')
encoded = ohe.fit_transform(df[['color']])
```

> `drop_first=True` avoids the **dummy variable trap** (multicollinearity) by dropping one column.

#### d) Target / Mean Encoding

Replaces each category with the mean of the target variable. Useful for high-cardinality features.

```python
df = pd.DataFrame({
    'city': ['KTM', 'PKR', 'KTM', 'BRT', 'PKR', 'KTM'],
    'price': [100, 80, 120, 60, 90, 110]
})

city_means = df.groupby('city')['price'].mean()
df['city_encoded'] = df['city'].map(city_means)
print(df)
#   city  price  city_encoded
# 0  KTM    100    110.000000
# 1  PKR     80     85.000000
# 2  KTM    120    110.000000
# 3  BRT     60     60.000000
# 4  PKR     90     85.000000
# 5  KTM    110    110.000000
```

---

### 3. Feature Scaling

Scaling normalizes the range or distribution of numerical features so that no single feature dominates due to its scale.

#### a) Min-Max Scaling (Normalization)

Scales values to the range [0, 1]. Sensitive to outliers.

Formula: **X_scaled = (X - X_min) / (X_max - X_min)**

```python
from sklearn.preprocessing import MinMaxScaler

df = pd.DataFrame({'age': [25, 30, 35, 40, 45], 'income': [30000, 50000, 70000, 90000, 110000]})

scaler = MinMaxScaler()
df_scaled = pd.DataFrame(scaler.fit_transform(df), columns=df.columns)
print(df_scaled)
#    age  income
# 0  0.0    0.00
# 1  0.25   0.25
# 2  0.5    0.50
# 3  0.75   0.75
# 4  1.0    1.00
```

#### b) Standardization (Z-Score Scaling)

Transforms features to have **mean = 0** and **standard deviation = 1**. Robust to outliers compared to Min-Max.

Formula: **X_scaled = (X - mean) / std**

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
df_standard = pd.DataFrame(scaler.fit_transform(df), columns=df.columns)
print(df_standard)
# Values centered around 0 with unit variance
```

#### c) Robust Scaling

Uses **median** and **IQR** instead of mean and std. Best when data contains significant outliers.

Formula: **X_scaled = (X - median) / IQR**

```python
from sklearn.preprocessing import RobustScaler

scaler = RobustScaler()
df_robust = pd.DataFrame(scaler.fit_transform(df), columns=df.columns)
```

#### d) MaxAbs Scaling

Scales each feature by its maximum absolute value. Range becomes [-1, 1]. Useful for sparse data.

```python
from sklearn.preprocessing import MaxAbsScaler

scaler = MaxAbsScaler()
df_maxabs = pd.DataFrame(scaler.fit_transform(df), columns=df.columns)
```

### When to Use Which Scaler?

| Scaler | When to Use |
|--------|-------------|
| **MinMaxScaler** | Neural networks, algorithms sensitive to magnitude (KNN, SVM) |
| **StandardScaler** | Linear regression, logistic regression, PCA |
| **RobustScaler** | Data with significant outliers |
| **MaxAbsScaler** | Sparse data (doesn't destroy sparsity) |

---

## Q5. Explain the various components involved in a data cleaning pipeline.

A **data cleaning pipeline** is a systematic, sequential process that transforms raw, messy data into clean, analysis-ready data. It ensures consistency, repeatability, and automation in data preprocessing. The key components are:

---

### 1. Data Ingestion (Loading)

The first step involves reading data from various sources into a workable format.

- **Sources:** CSV, Excel, databases (SQL), APIs, JSON, web scraping
- **Concerns:** File encoding, delimiters, data types, large file handling

```python
import pandas as pd

# From CSV
df = pd.read_csv('sales_data.csv', encoding='utf-8', parse_dates=['date'])

# From database
import sqlalchemy
engine = sqlalchemy.create_engine('sqlite:///mydb.db')
df = pd.read_sql('SELECT * FROM sales', engine)

# From API / JSON
df = pd.read_json('https://api.example.com/data')
```

---

### 2. Initial Inspection / Data Profiling

Before cleaning, we need to understand the data's structure, quality, and issues.

```python
# Shape and basic info
print(df.shape)            # (rows, columns)
print(df.info())           # Dtypes, non-null counts, memory usage
print(df.describe())       # Statistical summary
print(df.head())           # First 5 rows

# Missing values summary
print(df.isnull().sum())

# Unique value counts
print(df.nunique())

# Duplicate check
print(df.duplicated().sum())
```

---

### 3. Handling Missing Values

As discussed in Q2, this component deals with detecting and treating null/NaN values through deletion, imputation, or interpolation.

```python
# Drop rows with critical missing fields
df = df.dropna(subset=['customer_id', 'transaction_date'])

# Impute numerical columns with median
df['amount'] = df['amount'].fillna(df['amount'].median())

# Impute categorical columns with mode
df['category'] = df['category'].fillna(df['category'].mode()[0])
```

---

### 4. Removing Duplicates

Duplicate rows distort analysis and must be identified and removed.

```python
# Check duplicates
print(f"Duplicates found: {df.duplicated().sum()}")

# Remove exact duplicates
df = df.drop_duplicates()

# Remove duplicates based on key columns
df = df.drop_duplicates(subset=['customer_id', 'transaction_date'], keep='last')
```

---

### 5. Data Type Correction

Ensuring each column has the correct data type.

```python
# Convert types
df['price'] = pd.to_numeric(df['price'], errors='coerce')  # str -> numeric
df['date'] = pd.to_datetime(df['date'], errors='coerce')    # str -> datetime
df['category'] = df['category'].astype('category')           # str -> category
df['is_active'] = df['is_active'].astype(bool)               # int -> bool
```

---

### 6. Standardizing and Cleaning Text Data

Text fields often have inconsistencies such as extra whitespace, mixed case, or special characters.

```python
# Strip whitespace and standardize case
df['name'] = df['name'].str.strip().str.title()

# Remove special characters
df['phone'] = df['phone'].str.replace(r'[^\d]', '', regex=True)

# Standardize categories
df['status'] = df['status'].str.lower().replace({
    'y': 'yes', 'n': 'no', 'true': 'yes', 'false': 'no'
})
```

---

### 7. Outlier Detection and Treatment

Outliers can skew analysis and must be identified and handled appropriately.

```python
# IQR method
Q1 = df['salary'].quantile(0.25)
Q3 = df['salary'].quantile(0.75)
IQR = Q3 - Q1
lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR

# Cap outliers (winsorization)
df['salary'] = df['salary'].clip(lower=lower, upper=upper)

# Or remove outliers
df = df[(df['salary'] >= lower) & (df['salary'] <= upper)]
```

---

### 8. Feature Engineering and Transformation

Creating new features and transforming existing ones (encoding, scaling, binning) as discussed in Q4.

```python
# Create derived features
df['total'] = df['quantity'] * df['unit_price']
df['year'] = df['date'].dt.year

# Encode categorical features
df = pd.get_dummies(df, columns=['category'], drop_first=True)

# Scale numerical features
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
df[['amount', 'salary']] = scaler.fit_transform(df[['amount', 'salary']])
```

---

### 9. Validation and Quality Checks

After cleaning, validate that the data meets expected constraints.

```python
# Assert no missing values in critical columns
assert df['customer_id'].isnull().sum() == 0, "Missing customer IDs found!"

# Assert value ranges
assert df['age'].between(0, 120).all(), "Invalid age values found!"

# Assert no duplicates
assert df.duplicated().sum() == 0, "Duplicates still present!"

# Check data shape
print(f"Final shape: {df.shape}")
```

---

### 10. Data Export / Storage

The final clean data is saved or passed to the next stage of the pipeline.

```python
# Save to CSV
df.to_csv('cleaned_data.csv', index=False)

# Save to database
df.to_sql('clean_sales', engine, if_exists='replace', index=False)

# Save to Parquet (efficient columnar format)
df.to_parquet('cleaned_data.parquet')
```

---

### Pipeline Flow Summary

```
Raw Data -> Ingestion -> Profiling -> Missing Value Handling -> Duplicate Removal
-> Type Correction -> Text Cleaning -> Outlier Treatment -> Feature Engineering
-> Validation -> Clean Data Export
```

---

## Q6. Design a reusable data-cleaning pipeline class (Assume necessary data if needed).

Below is a complete, reusable, object-oriented data-cleaning pipeline class that encapsulates all common cleaning operations with configurable parameters.

```python
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler, LabelEncoder
from sklearn.impute import SimpleImputer
import warnings
warnings.filterwarnings('ignore')


class DataCleaningPipeline:
    """
    A reusable data-cleaning pipeline that performs:
    - Data profiling
    - Missing value handling
    - Duplicate removal
    - Data type correction
    - Outlier treatment
    - Text standardization
    - Feature encoding and scaling
    """

    def __init__(self, df):
        """Initialize with a copy of the DataFrame to avoid modifying the original."""
        self.df = df.copy()
        self.report = {}  # Stores cleaning report
        self.scalers = {}  # Stores fitted scalers for reuse
        self.encoders = {}  # Stores fitted encoders for reuse

    def profile(self):
        """Generate a summary profile of the dataset."""
        print("=" * 50)
        print("DATA PROFILE")
        print("=" * 50)
        print(f"Shape: {self.df.shape}")
        print(f"\nData Types:\n{self.df.dtypes}")
        print(f"\nMissing Values:\n{self.df.isnull().sum()}")
        print(f"\nDuplicates: {self.df.duplicated().sum()}")
        print(f"\nBasic Stats:\n{self.df.describe()}")
        return self

    def handle_missing(self, strategy='auto', fill_values=None):
        """
        Handle missing values.
        strategy: 'auto', 'drop', 'fill'
          - 'auto': median for numeric, mode for categorical
          - 'drop': drop rows with any NaN
          - 'fill': use fill_values dict {col: value}
        """
        before = self.df.isnull().sum().sum()

        if strategy == 'drop':
            self.df = self.df.dropna()

        elif strategy == 'fill' and fill_values:
            for col, val in fill_values.items():
                if col in self.df.columns:
                    self.df[col] = self.df[col].fillna(val)

        elif strategy == 'auto':
            for col in self.df.columns:
                if self.df[col].isnull().sum() > 0:
                    if self.df[col].dtype in ['float64', 'int64']:
                        # Numeric: fill with median
                        self.df[col] = self.df[col].fillna(self.df[col].median())
                    else:
                        # Categorical: fill with mode
                        self.df[col] = self.df[col].fillna(self.df[col].mode()[0])

        after = self.df.isnull().sum().sum()
        self.report['missing_handled'] = f"{before} -> {after}"
        print(f"Missing values: {before} -> {after}")
        return self  # Enable method chaining

    def remove_duplicates(self, subset=None):
        """Remove duplicate rows."""
        before = len(self.df)
        self.df = self.df.drop_duplicates(subset=subset)
        after = len(self.df)
        self.report['duplicates_removed'] = before - after
        print(f"Duplicates removed: {before - after}")
        return self

    def fix_dtypes(self, dtype_map):
        """
        Fix column data types.
        dtype_map: dict like {'col': 'datetime', 'col2': 'numeric', 'col3': 'category'}
        """
        for col, dtype in dtype_map.items():
            if col not in self.df.columns:
                continue
            if dtype == 'datetime':
                self.df[col] = pd.to_datetime(self.df[col], errors='coerce')
            elif dtype == 'numeric':
                self.df[col] = pd.to_numeric(self.df[col], errors='coerce')
            elif dtype == 'category':
                self.df[col] = self.df[col].astype('category')
            else:
                self.df[col] = self.df[col].astype(dtype)
        print(f"Data types corrected for: {list(dtype_map.keys())}")
        return self

    def clean_text(self, columns):
        """Strip whitespace and standardize case for text columns."""
        for col in columns:
            if col in self.df.columns:
                self.df[col] = (self.df[col]
                                .astype(str)
                                .str.strip()
                                .str.lower()
                                .str.title())
        print(f"Text cleaned for: {columns}")
        return self

    def handle_outliers(self, columns, method='iqr', threshold=1.5):
        """
        Handle outliers using IQR method.
        method: 'iqr' (clip values) or 'zscore' (remove rows)
        """
        for col in columns:
            if col not in self.df.columns:
                continue
            if method == 'iqr':
                Q1 = self.df[col].quantile(0.25)
                Q3 = self.df[col].quantile(0.75)
                IQR = Q3 - Q1
                lower = Q1 - threshold * IQR
                upper = Q3 + threshold * IQR
                self.df[col] = self.df[col].clip(lower=lower, upper=upper)
            elif method == 'zscore':
                z = (self.df[col] - self.df[col].mean()) / self.df[col].std()
                self.df = self.df[z.abs() <= 3]
        print(f"Outliers handled for: {columns} using {method}")
        return self

    def encode(self, columns, method='onehot'):
        """
        Encode categorical columns.
        method: 'onehot' or 'label'
        """
        if method == 'onehot':
            self.df = pd.get_dummies(self.df, columns=columns, drop_first=True)
        elif method == 'label':
            for col in columns:
                le = LabelEncoder()
                self.df[col] = le.fit_transform(self.df[col].astype(str))
                self.encoders[col] = le  # Store for inverse transform
        print(f"Encoded columns: {columns} using {method}")
        return self

    def scale(self, columns, method='standard'):
        """
        Scale numerical columns.
        method: 'standard' (z-score) or 'minmax' (0-1)
        """
        if method == 'standard':
            scaler = StandardScaler()
        elif method == 'minmax':
            scaler = MinMaxScaler()

        self.df[columns] = scaler.fit_transform(self.df[columns])
        self.scalers[method] = scaler  # Store for reuse on test data
        print(f"Scaled columns: {columns} using {method}")
        return self

    def validate(self, rules=None):
        """
        Run validation checks.
        rules: dict like {'col': {'min': 0, 'max': 120, 'no_null': True}}
        """
        print("\n--- Validation ---")
        issues = []
        if rules:
            for col, checks in rules.items():
                if checks.get('no_null') and self.df[col].isnull().any():
                    issues.append(f"{col}: has null values")
                if 'min' in checks and (self.df[col] < checks['min']).any():
                    issues.append(f"{col}: values below {checks['min']}")
                if 'max' in checks and (self.df[col] > checks['max']).any():
                    issues.append(f"{col}: values above {checks['max']}")

        if not issues:
            print("All validations passed!")
        else:
            for issue in issues:
                print(f"  ISSUE: {issue}")
        return self

    def get_clean_data(self):
        """Return the cleaned DataFrame."""
        print(f"\nFinal shape: {self.df.shape}")
        return self.df

    def get_report(self):
        """Return the cleaning report."""
        return self.report


# ====================================================
# USAGE EXAMPLE
# ====================================================

# Create sample messy data
raw_data = pd.DataFrame({
    'name':     ['  alice ', 'BOB', 'charlie', None, 'eve', 'alice '],
    'age':      [25, 300, 30, 35, np.nan, 25],        # 300 is an outlier
    'salary':   [50000, 60000, np.nan, 80000, 55000, 50000],
    'city':     ['KTM', 'PKR', 'KTM', 'BRT', None, 'KTM'],
    'join_date': ['2023-01-15', '2023-02-20', '2023-03-10',
                  '2023-04-05', '2023-05-12', '2023-01-15']
})

print("BEFORE CLEANING:")
print(raw_data)
print()

# Build and execute the pipeline using method chaining
pipeline = DataCleaningPipeline(raw_data)

clean_df = (pipeline
    .profile()
    .handle_missing(strategy='auto')
    .remove_duplicates(subset=['name', 'join_date'])
    .fix_dtypes({'join_date': 'datetime'})
    .clean_text(['name'])
    .handle_outliers(['age', 'salary'], method='iqr')
    .encode(['city'], method='onehot')
    .scale(['age', 'salary'], method='standard')
    .validate(rules={
        'age': {'no_null': True},
        'salary': {'no_null': True}
    })
    .get_clean_data()
)

print("\nAFTER CLEANING:")
print(clean_df)
```

### Key Design Principles:

1. **Method Chaining:** Every method returns `self`, enabling a fluent API: `pipeline.step1().step2().step3()`
2. **Immutability of Source:** Uses `df.copy()` to preserve the original data
3. **Configurability:** Each method accepts parameters for flexible behavior
4. **State Storage:** Stores fitted scalers and encoders for applying to new/test data
5. **Reporting:** Maintains a log of all operations performed
6. **Validation:** Built-in quality checks before final output

---

## Q7. Write short note on: Memory Optimization.

### Memory Optimization in Pandas

When working with large datasets (millions of rows), pandas DataFrames can consume enormous amounts of RAM, leading to slow processing or out-of-memory errors. Memory optimization techniques reduce memory usage without losing information, enabling efficient processing of larger datasets.

---

### 1. Checking Current Memory Usage

```python
import pandas as pd
import numpy as np

# Create a sample DataFrame
df = pd.DataFrame({
    'id': range(1, 1000001),
    'name': np.random.choice(['Alice', 'Bob', 'Charlie', 'Diana'], 1000000),
    'age': np.random.randint(18, 70, 1000000),
    'salary': np.random.uniform(20000, 150000, 1000000),
    'active': np.random.choice([True, False], 1000000)
})

# Check memory usage
print(df.info(memory_usage='deep'))

# Detailed per-column memory
print(df.memory_usage(deep=True))

# Total memory in MB
total_mb = df.memory_usage(deep=True).sum() / (1024 * 1024)
print(f"Total memory: {total_mb:.2f} MB")
```

---

### 2. Downcasting Numeric Types

By default, pandas uses `int64` and `float64`, which often use more memory than needed.

| Type | Range | Memory per value |
|------|-------|-----------------|
| `int8` | -128 to 127 | 1 byte |
| `int16` | -32,768 to 32,767 | 2 bytes |
| `int32` | ~-2.1B to ~2.1B | 4 bytes |
| `int64` | Very large range | 8 bytes |
| `float32` | ~7 decimal digits | 4 bytes |
| `float64` | ~15 decimal digits | 8 bytes |

```python
# Downcast integers
df['age'] = pd.to_numeric(df['age'], downcast='integer')
# int64 (8 bytes) -> int8 (1 byte) since ages fit in 0-127

# Downcast floats
df['salary'] = pd.to_numeric(df['salary'], downcast='float')
# float64 (8 bytes) -> float32 (4 bytes)

# Automated downcasting for all numeric columns
def downcast_numerics(df):
    for col in df.select_dtypes(include=['int']).columns:
        df[col] = pd.to_numeric(df[col], downcast='integer')
    for col in df.select_dtypes(include=['float']).columns:
        df[col] = pd.to_numeric(df[col], downcast='float')
    return df

df = downcast_numerics(df)
```

---

### 3. Using Categorical Type for Low-Cardinality Strings

String (object) columns store each value as a separate Python string. Converting to `category` stores unique values once and uses integer codes internally.

```python
# Before: object type
print(df['name'].memory_usage(deep=True))  # ~64 MB for 1M rows

# After: category type
df['name'] = df['name'].astype('category')
print(df['name'].memory_usage(deep=True))  # ~1 MB for 1M rows

# Rule of thumb: use category when unique values < 50% of total rows
for col in df.select_dtypes(include='object').columns:
    if df[col].nunique() / len(df) < 0.5:
        df[col] = df[col].astype('category')
```

---

### 4. Using Efficient File Formats

| Format | Compression | Read Speed | Type Preservation |
|--------|-------------|------------|-------------------|
| CSV | None | Slow | No |
| Parquet | High | Fast | Yes |
| Feather | Medium | Very Fast | Yes |
| HDF5 | Medium | Fast | Yes |

```python
# Save as Parquet (columnar, compressed)
df.to_parquet('data.parquet')

# Read back -- much faster and smaller than CSV
df = pd.read_parquet('data.parquet')

# Save as Feather (fastest I/O)
df.to_feather('data.feather')
df = pd.read_feather('data.feather')
```

---

### 5. Chunked Processing for Very Large Files

When a file doesn't fit in memory, process it in chunks.

```python
# Read and process in chunks of 100,000 rows
chunks = pd.read_csv('huge_file.csv', chunksize=100000)

results = []
for chunk in chunks:
    # Process each chunk
    chunk = downcast_numerics(chunk)
    filtered = chunk[chunk['age'] > 30]
    results.append(filtered)

# Combine results
final_df = pd.concat(results, ignore_index=True)
```

---

### 6. Loading Only Required Columns

```python
# Read only the columns you need
df = pd.read_csv('data.csv', usecols=['name', 'age', 'salary'])

# Specify dtypes at read time to avoid costly inference
df = pd.read_csv('data.csv', dtype={
    'name': 'category',
    'age': 'int8',
    'salary': 'float32'
})
```

---

### 7. Using `del` and Garbage Collection

```python
import gc

# Delete large intermediate DataFrames
del df_intermediate
gc.collect()  # Force garbage collection to reclaim memory
```

---

### 8. Sparse Data Structures

For DataFrames with many zeros or NaN values (>50%), sparse types save significant memory.

```python
# Convert to sparse type
df_sparse = df.astype(pd.SparseDtype("float64", fill_value=0))
print(df_sparse.memory_usage().sum())  # Much less than dense version
```

---

### Summary of Optimization Impact

```python
# Example optimization report
def optimize_dataframe(df):
    """Apply all memory optimizations and report savings."""
    before = df.memory_usage(deep=True).sum() / (1024 * 1024)

    # Step 1: Downcast numerics
    df = downcast_numerics(df)

    # Step 2: Convert low-cardinality strings to category
    for col in df.select_dtypes(include='object').columns:
        if df[col].nunique() / len(df) < 0.5:
            df[col] = df[col].astype('category')

    after = df.memory_usage(deep=True).sum() / (1024 * 1024)
    print(f"Memory: {before:.2f} MB -> {after:.2f} MB "
          f"({(1 - after/before) * 100:.1f}% reduction)")
    return df

# Typical result: 70-90% memory reduction
df = optimize_dataframe(df)
# Memory: 80.11 MB -> 8.95 MB (88.8% reduction)
```

These techniques are essential when working with datasets that approach or exceed available RAM, enabling data scientists to process larger datasets efficiently on standard hardware.
