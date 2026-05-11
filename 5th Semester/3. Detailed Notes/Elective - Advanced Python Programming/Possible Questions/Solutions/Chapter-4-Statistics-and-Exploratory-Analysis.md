# Advanced Python Programming - Important Questions & Solutions

> **Subject:** ENCT 325 - Advanced Python Programming for Data Science
> **Chapter:** 4 - Applied Statistics and Exploratory Analysis
> **College:** IOE TU | Khwopa College of Engineering

---

## Q1. Explain covariance, skweness, correlation and kurtosis with example. (Use necessary python package)

Statistical measures help us understand the relationships between variables and the shape of data distributions. The four key measures are explained below.

### 1. Covariance

Covariance measures the **direction of the linear relationship** between two variables. It indicates whether two variables tend to increase together (positive covariance) or move in opposite directions (negative covariance).

**Formula:**

$$\text{Cov}(X, Y) = \frac{\sum_{i=1}^{n}(X_i - \bar{X})(Y_i - \bar{Y})}{n - 1}$$

- **Positive covariance:** Both variables increase together.
- **Negative covariance:** One variable increases while the other decreases.
- **Zero covariance:** No linear relationship.

**Limitation:** Covariance is unbounded (depends on the scale of the variables), so it cannot tell us the *strength* of the relationship.

### 2. Correlation

Correlation is the **standardized form of covariance**. It measures both the **direction and strength** of the linear relationship between two variables. The most common measure is the **Pearson correlation coefficient (r)**.

**Formula:**

$$r = \frac{\text{Cov}(X, Y)}{\sigma_X \cdot \sigma_Y}$$

- **r = +1:** Perfect positive linear relationship.
- **r = -1:** Perfect negative linear relationship.
- **r = 0:** No linear relationship.
- Values between -1 and +1 indicate varying degrees of linear association.

**Key Difference from Covariance:** Correlation is dimensionless and always lies between -1 and +1, making it easier to interpret.

### 3. Skewness

Skewness measures the **asymmetry of the probability distribution** of a variable about its mean.

**Formula:**

$$\text{Skewness} = \frac{\sum_{i=1}^{n}(X_i - \bar{X})^3}{(n-1) \cdot \sigma^3}$$

- **Skewness = 0:** Symmetric distribution (e.g., normal distribution).
- **Positive skewness (> 0):** Tail on the right side is longer; data is right-skewed. Mean > Median.
- **Negative skewness (< 0):** Tail on the left side is longer; data is left-skewed. Mean < Median.

### 4. Kurtosis

Kurtosis measures the **"tailedness" or peakedness** of a distribution. It tells us how much data resides in the tails compared to a normal distribution.

**Formula:**

$$\text{Kurtosis} = \frac{\sum_{i=1}^{n}(X_i - \bar{X})^4}{(n-1) \cdot \sigma^4}$$

- **Mesokurtic (kurtosis ≈ 3, excess ≈ 0):** Similar to normal distribution.
- **Leptokurtic (kurtosis > 3, excess > 0):** Heavy tails, sharp peak. More outliers.
- **Platykurtic (kurtosis < 3, excess < 0):** Light tails, flat peak. Fewer outliers.

> **Note:** Python's `scipy.stats.kurtosis()` computes **excess kurtosis** by default (kurtosis - 3), so a normal distribution gives ≈ 0.

### Python Example — All Four Measures

```python
import numpy as np
import pandas as pd
from scipy import stats

# Sample data
np.random.seed(42)
study_hours = [2, 3, 5, 7, 8, 10, 12, 14, 15, 18]
exam_scores = [45, 50, 55, 65, 70, 78, 85, 88, 92, 96]

df = pd.DataFrame({
    'Study_Hours': study_hours,
    'Exam_Scores': exam_scores
})

# ---- 1. COVARIANCE ----
cov_matrix = df.cov()   # returns covariance matrix
print("Covariance Matrix:")
print(cov_matrix)
# Manual: np.cov(study_hours, exam_scores)

cov_value = df['Study_Hours'].cov(df['Exam_Scores'])
print(f"\nCovariance between Study Hours and Exam Scores: {cov_value:.2f}")
# Positive value indicates both increase together

# ---- 2. CORRELATION ----
corr_matrix = df.corr()  # Pearson correlation by default
print("\nCorrelation Matrix:")
print(corr_matrix)

corr_value = df['Study_Hours'].corr(df['Exam_Scores'])
print(f"\nPearson Correlation: {corr_value:.4f}")
# Value close to +1 indicates strong positive linear relationship

# ---- 3. SKEWNESS ----
data_right_skewed = [1, 2, 2, 3, 3, 3, 4, 4, 5, 10, 15, 20]
data_symmetric = np.random.normal(50, 10, 1000)

skew_right = stats.skew(data_right_skewed)
skew_sym = stats.skew(data_symmetric)

print(f"\nSkewness (right-skewed data): {skew_right:.4f}")   # positive
print(f"Skewness (symmetric data):    {skew_sym:.4f}")       # close to 0

# Using pandas
print(f"Skewness of Study Hours: {df['Study_Hours'].skew():.4f}")

# ---- 4. KURTOSIS ----
data_normal = np.random.normal(0, 1, 10000)
data_heavy_tail = np.random.standard_t(df=3, size=10000)  # t-distribution

kurt_normal = stats.kurtosis(data_normal)       # excess kurtosis
kurt_heavy = stats.kurtosis(data_heavy_tail)

print(f"\nExcess Kurtosis (normal data):     {kurt_normal:.4f}")   # ≈ 0
print(f"Excess Kurtosis (heavy-tail data): {kurt_heavy:.4f}")     # > 0

# Using pandas
print(f"Kurtosis of Exam Scores: {df['Exam_Scores'].kurtosis():.4f}")
```

**Sample Output:**
```
Covariance between Study Hours and Exam Scores: 96.04
Pearson Correlation: 0.9871
Skewness (right-skewed data): 1.4554
Excess Kurtosis (normal data): ~0.0
Excess Kurtosis (heavy-tail data): ~3.5 (leptokurtic)
```

### Summary Table

| Measure     | What it Tells            | Range              | Key Insight                       |
|-------------|--------------------------|--------------------|------------------------------------|
| Covariance  | Direction of relationship| -∞ to +∞           | Scale-dependent, hard to compare   |
| Correlation | Direction + Strength     | -1 to +1           | Standardized, easy to interpret    |
| Skewness    | Asymmetry of distribution| -∞ to +∞           | 0 = symmetric, +ve = right skew   |
| Kurtosis    | Tail heaviness / peak    | -∞ to +∞           | 0 (excess) = normal, +ve = heavy tails |

---

## Q2. What is exploratory data analysis (EDA)? How do you automate EDA workflow? Explain in detail with codes. Your workflow should contain all necessary functions.

### What is Exploratory Data Analysis (EDA)?

**Exploratory Data Analysis (EDA)** is the process of analyzing and summarizing datasets to discover patterns, spot anomalies, test hypotheses, and check assumptions — primarily using **statistical summaries** and **graphical representations**.

EDA was popularized by **John Tukey** in 1977 and is the essential first step before any machine learning or statistical modeling.

### Goals of EDA

1. **Understand the structure** of the data (shape, types, columns).
2. **Detect missing values** and decide how to handle them.
3. **Identify outliers** that may affect analysis.
4. **Understand distributions** of individual variables (univariate analysis).
5. **Explore relationships** between variables (bivariate/multivariate analysis).
6. **Formulate hypotheses** for further testing.

### Types of EDA

| Type           | Description                          | Techniques                            |
|----------------|--------------------------------------|---------------------------------------|
| **Univariate** | Analyze one variable at a time       | Histogram, boxplot, mean, median      |
| **Bivariate**  | Analyze relationship between two variables | Scatter plot, correlation, cross-tab |
| **Multivariate** | Analyze more than two variables    | Heatmap, pair plot, PCA               |

### Automating the EDA Workflow

Below is a **complete automated EDA workflow** as a Python class with all necessary functions:

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from scipy import stats
import warnings
warnings.filterwarnings('ignore')

class AutoEDA:
    """Automated Exploratory Data Analysis Workflow"""

    def __init__(self, df, target=None):
        self.df = df.copy()
        self.target = target
        self.numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
        self.categorical_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()

    # ---- STEP 1: Basic Information ----
    def basic_info(self):
        """Display basic dataset information."""
        print("=" * 60)
        print("STEP 1: BASIC DATASET INFORMATION")
        print("=" * 60)
        print(f"Shape: {self.df.shape[0]} rows x {self.df.shape[1]} columns")
        print(f"\nColumn Data Types:\n{self.df.dtypes}")
        print(f"\nNumeric Columns ({len(self.numeric_cols)}): {self.numeric_cols}")
        print(f"Categorical Columns ({len(self.categorical_cols)}): {self.categorical_cols}")
        print(f"\nFirst 5 Rows:")
        print(self.df.head())

    # ---- STEP 2: Missing Value Analysis ----
    def missing_value_analysis(self):
        """Analyze and visualize missing values."""
        print("\n" + "=" * 60)
        print("STEP 2: MISSING VALUE ANALYSIS")
        print("=" * 60)
        missing = self.df.isnull().sum()
        missing_pct = (missing / len(self.df)) * 100
        missing_df = pd.DataFrame({
            'Missing Count': missing,
            'Missing %': missing_pct
        })
        missing_df = missing_df[missing_df['Missing Count'] > 0].sort_values(
            by='Missing %', ascending=False
        )
        if missing_df.empty:
            print("No missing values found!")
        else:
            print(missing_df)
            # Visualize missing values
            plt.figure(figsize=(10, 4))
            missing_df['Missing %'].plot(kind='bar', color='coral')
            plt.title('Missing Values Percentage by Column')
            plt.ylabel('Missing %')
            plt.tight_layout()
            plt.show()

    # ---- STEP 3: Descriptive Statistics ----
    def descriptive_statistics(self):
        """Display descriptive statistics for numeric columns."""
        print("\n" + "=" * 60)
        print("STEP 3: DESCRIPTIVE STATISTICS")
        print("=" * 60)
        desc = self.df[self.numeric_cols].describe().T
        desc['skewness'] = self.df[self.numeric_cols].skew()
        desc['kurtosis'] = self.df[self.numeric_cols].kurtosis()
        print(desc)

    # ---- STEP 4: Univariate Analysis ----
    def univariate_analysis(self):
        """Plot distributions of individual variables."""
        print("\n" + "=" * 60)
        print("STEP 4: UNIVARIATE ANALYSIS")
        print("=" * 60)

        # Histograms for numeric columns
        if self.numeric_cols:
            n = len(self.numeric_cols)
            fig, axes = plt.subplots(nrows=(n + 2) // 3, ncols=3, figsize=(15, 4 * ((n + 2) // 3)))
            axes = axes.flatten() if n > 1 else [axes]
            for i, col in enumerate(self.numeric_cols):
                self.df[col].hist(bins=20, ax=axes[i], color='steelblue', edgecolor='black')
                axes[i].set_title(f'Distribution of {col}')
            for j in range(i + 1, len(axes)):
                axes[j].set_visible(False)
            plt.tight_layout()
            plt.show()

        # Bar plots for categorical columns
        if self.categorical_cols:
            for col in self.categorical_cols:
                plt.figure(figsize=(8, 4))
                self.df[col].value_counts().head(10).plot(kind='bar', color='teal')
                plt.title(f'Value Counts: {col}')
                plt.tight_layout()
                plt.show()

    # ---- STEP 5: Bivariate Analysis ----
    def bivariate_analysis(self):
        """Analyze relationships between pairs of variables."""
        print("\n" + "=" * 60)
        print("STEP 5: BIVARIATE ANALYSIS")
        print("=" * 60)

        # Correlation heatmap
        if len(self.numeric_cols) > 1:
            corr = self.df[self.numeric_cols].corr()
            plt.figure(figsize=(10, 8))
            sns.heatmap(corr, annot=True, cmap='coolwarm', center=0, fmt='.2f')
            plt.title('Correlation Heatmap')
            plt.tight_layout()
            plt.show()

            # Print highly correlated pairs
            print("\nHighly Correlated Pairs (|r| > 0.7):")
            for i in range(len(corr.columns)):
                for j in range(i + 1, len(corr.columns)):
                    if abs(corr.iloc[i, j]) > 0.7:
                        print(f"  {corr.columns[i]} <-> {corr.columns[j]}: {corr.iloc[i, j]:.4f}")

        # Scatter plot with target
        if self.target and self.target in self.numeric_cols:
            other_cols = [c for c in self.numeric_cols if c != self.target]
            for col in other_cols[:6]:  # limit to 6 plots
                plt.figure(figsize=(6, 4))
                plt.scatter(self.df[col], self.df[self.target], alpha=0.5)
                plt.xlabel(col)
                plt.ylabel(self.target)
                plt.title(f'{col} vs {self.target}')
                plt.tight_layout()
                plt.show()

    # ---- STEP 6: Outlier Detection ----
    def outlier_detection(self):
        """Detect outliers using IQR method and boxplots."""
        print("\n" + "=" * 60)
        print("STEP 6: OUTLIER DETECTION")
        print("=" * 60)

        for col in self.numeric_cols:
            Q1 = self.df[col].quantile(0.25)
            Q3 = self.df[col].quantile(0.75)
            IQR = Q3 - Q1
            lower = Q1 - 1.5 * IQR
            upper = Q3 + 1.5 * IQR
            outliers = self.df[(self.df[col] < lower) | (self.df[col] > upper)]
            if len(outliers) > 0:
                print(f"  {col}: {len(outliers)} outliers detected")

        # Boxplots
        if self.numeric_cols:
            fig, axes = plt.subplots(1, min(len(self.numeric_cols), 5), figsize=(15, 4))
            if len(self.numeric_cols) == 1:
                axes = [axes]
            for i, col in enumerate(self.numeric_cols[:5]):
                sns.boxplot(y=self.df[col], ax=axes[i], color='lightblue')
                axes[i].set_title(col)
            plt.tight_layout()
            plt.show()

    # ---- STEP 7: Hypothesis Testing (Normality Check) ----
    def normality_test(self):
        """Test normality of numeric columns using Shapiro-Wilk test."""
        print("\n" + "=" * 60)
        print("STEP 7: NORMALITY TEST (Shapiro-Wilk)")
        print("=" * 60)
        for col in self.numeric_cols:
            sample = self.df[col].dropna()
            if len(sample) > 5000:
                sample = sample.sample(5000, random_state=42)
            stat, p_value = stats.shapiro(sample)
            result = "Normal" if p_value > 0.05 else "Not Normal"
            print(f"  {col}: stat={stat:.4f}, p={p_value:.4f} -> {result}")

    # ---- MASTER FUNCTION: Run Full EDA ----
    def run_full_eda(self):
        """Execute the complete EDA workflow."""
        print("*" * 60)
        print("    AUTOMATED EXPLORATORY DATA ANALYSIS REPORT")
        print("*" * 60)
        self.basic_info()
        self.missing_value_analysis()
        self.descriptive_statistics()
        self.univariate_analysis()
        self.bivariate_analysis()
        self.outlier_detection()
        self.normality_test()
        print("\n" + "=" * 60)
        print("EDA WORKFLOW COMPLETE!")
        print("=" * 60)


# ---- USAGE EXAMPLE ----
# Load a sample dataset
from sklearn.datasets import load_iris
iris = load_iris()
df = pd.DataFrame(iris.data, columns=iris.feature_names)
df['species'] = pd.Categorical.from_codes(iris.target, iris.target_names)

# Run automated EDA
eda = AutoEDA(df, target='sepal length (cm)')
eda.run_full_eda()

# Or run individual steps:
# eda.basic_info()
# eda.missing_value_analysis()
# eda.outlier_detection()
```

### Workflow Summary

The automated EDA workflow follows these sequential steps:

| Step | Function                   | Purpose                                  |
|------|----------------------------|------------------------------------------|
| 1    | `basic_info()`             | Shape, dtypes, head of dataset           |
| 2    | `missing_value_analysis()` | Count and visualize missing values       |
| 3    | `descriptive_statistics()` | Mean, std, skewness, kurtosis            |
| 4    | `univariate_analysis()`    | Histograms and bar charts                |
| 5    | `bivariate_analysis()`     | Correlation heatmap and scatter plots    |
| 6    | `outlier_detection()`      | IQR-based outlier detection and boxplots |
| 7    | `normality_test()`         | Shapiro-Wilk test for normality          |

The `run_full_eda()` method chains all steps together for one-click execution. Each function can also be called independently for modular analysis.

---

## Q3. What is Auto-EDA? Compare ydata-profiling and sweetviz libraries.

### What is Auto-EDA?

**Auto-EDA (Automated Exploratory Data Analysis)** refers to the use of specialized Python libraries that **automatically generate comprehensive EDA reports** with a single line of code. Instead of manually writing code for each analysis step, Auto-EDA tools produce interactive HTML reports containing:

- Dataset overview (shape, types, missing values)
- Descriptive statistics for every variable
- Distribution plots and histograms
- Correlation analysis
- Duplicate detection
- Alerts for data quality issues

### Popular Auto-EDA Libraries

1. **ydata-profiling** (formerly pandas-profiling)
2. **sweetviz**
3. **dtale**
4. **autoviz**
5. **dataprep**

### ydata-profiling (formerly pandas-profiling)

**ydata-profiling** generates a comprehensive, interactive HTML profile report from a pandas DataFrame.

```python
# Installation
# pip install ydata-profiling

import pandas as pd
from ydata_profiling import ProfileReport

# Load dataset
df = pd.read_csv('dataset.csv')

# Generate profile report
profile = ProfileReport(
    df,
    title="Dataset Profiling Report",
    explorative=True,            # enables deeper analysis
    correlations={
        "pearson": {"calculate": True},
        "spearman": {"calculate": True},
    }
)

# Display in Jupyter Notebook
profile.to_notebook_iframe()

# Save as HTML file
profile.to_file("eda_report.html")

# Get as JSON
json_report = profile.to_json()
```

**Report Contents:**
- **Overview:** dataset statistics, variable types, warnings
- **Variables:** detailed stats for each column (mean, min, max, histogram, common values)
- **Interactions:** scatter plots between numeric variables
- **Correlations:** Pearson, Spearman, Kendall, Phik correlation matrices
- **Missing Values:** bar chart, matrix, heatmap of missing data
- **Duplicates:** count and examples of duplicate rows
- **Sample:** first and last rows of the dataset

### sweetviz

**sweetviz** generates beautiful, high-density visualizations for EDA. It is particularly useful for **comparing datasets** (e.g., train vs. test).

```python
# Installation
# pip install sweetviz

import pandas as pd
import sweetviz as sv

# Load dataset
df = pd.read_csv('dataset.csv')

# ---- Method 1: Analyze a single dataset ----
report = sv.analyze(
    source=df,
    target_feat='target_column'   # optional: highlights target variable
)
report.show_html("sweetviz_report.html")

# ---- Method 2: Compare two datasets (e.g., train vs test) ----
train_df = pd.read_csv('train.csv')
test_df = pd.read_csv('test.csv')

compare_report = sv.compare(
    source=[train_df, "Training Data"],
    compare=[test_df, "Test Data"],
    target_feat='target_column'
)
compare_report.show_html("comparison_report.html")

# ---- Method 3: Compare subgroups within a dataset ----
report_intra = sv.compare_intra(
    source_df=df,
    condition_series=df['gender'] == 'Male',
    names=["Male", "Female"]
)
report_intra.show_html("intra_comparison.html")
```

### Detailed Comparison: ydata-profiling vs sweetviz

| Feature                    | ydata-profiling                        | sweetviz                              |
|----------------------------|----------------------------------------|---------------------------------------|
| **Former Name**            | pandas-profiling                       | -                                     |
| **Installation**           | `pip install ydata-profiling`          | `pip install sweetviz`                |
| **Report Format**          | Interactive HTML (collapsible sections)| Static HTML (side-by-side layout)     |
| **Report Depth**           | Very detailed and exhaustive           | Concise and visual                    |
| **Dataset Comparison**     | `compare()` method (limited)           | Excellent `compare()` and `compare_intra()` |
| **Target Variable**        | Supported                              | Supported with visual emphasis        |
| **Correlation Types**      | Pearson, Spearman, Kendall, Phik, Cramér's V | Pearson, Spearman, Kendall      |
| **Missing Value Analysis** | Detailed (bar, matrix, heatmap)        | Basic (count and percentage)          |
| **Duplicate Detection**    | Yes                                    | Yes                                   |
| **Alerts / Warnings**      | Yes (high correlation, skew, zeros, etc.) | Limited                           |
| **Interaction Plots**      | Yes (scatter matrix)                   | No                                    |
| **Speed (Large Datasets)** | Slower (heavy computation)             | Faster (lightweight)                  |
| **Minimal Mode**           | Yes (`minimal=True` for speed)         | Not needed (already fast)             |
| **Notebook Support**       | `to_notebook_iframe()`                 | `show_notebook()`                     |
| **Text/NLP Analysis**      | Basic (word count, unique words)       | No                                    |
| **Best For**               | Deep, exhaustive single-dataset profiling | Quick visual comparison of datasets|

### When to Use Which?

| Scenario                                        | Recommended Library  |
|-------------------------------------------------|----------------------|
| First-time exploration of a new dataset          | ydata-profiling      |
| Comparing train vs test datasets                 | sweetviz             |
| Need detailed correlation analysis               | ydata-profiling      |
| Quick overview needed for presentation           | sweetviz             |
| Large datasets (speed matters)                   | sweetviz             |
| Missing value pattern analysis                   | ydata-profiling      |
| Comparing subgroups (male vs female, etc.)       | sweetviz             |

### Key Takeaway

- **ydata-profiling** is the go-to choice for **deep, exhaustive profiling** of a single dataset with detailed alerts and interaction plots.
- **sweetviz** excels at **fast, visually appealing comparisons** between datasets or subgroups, making it ideal for ML pipeline validation.

---

## Q4. Write short notes on:

### a. Linear Regression

**Linear Regression** is a supervised machine learning algorithm used to model the **linear relationship** between a dependent variable (y) and one or more independent variables (X).

**Types:**
- **Simple Linear Regression:** One independent variable. y = β₀ + β₁x + ε
- **Multiple Linear Regression:** Multiple independent variables. y = β₀ + β₁x₁ + β₂x₂ + ... + βₙxₙ + ε

Where:
- β₀ = intercept (value of y when x = 0)
- β₁, β₂, ... = slopes (coefficients)
- ε = error term (residual)

**Assumptions:**
1. **Linearity:** Relationship between X and y is linear.
2. **Independence:** Observations are independent.
3. **Homoscedasticity:** Constant variance of residuals.
4. **Normality:** Residuals are normally distributed.
5. **No multicollinearity:** Independent variables are not highly correlated (for multiple regression).

**Evaluation Metrics:**
- **R-squared (R²):** Proportion of variance in y explained by X (0 to 1).
- **Mean Squared Error (MSE):** Average of squared residuals.
- **Root Mean Squared Error (RMSE):** Square root of MSE.

```python
import numpy as np
import pandas as pd
import statsmodels.api as sm
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error

# Sample data
np.random.seed(42)
X = np.random.rand(100, 1) * 10         # Independent variable
y = 2.5 * X.flatten() + 5 + np.random.randn(100) * 2  # y = 2.5x + 5 + noise

# ---- Method 1: Using scikit-learn ----
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LinearRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

print(f"Intercept: {model.intercept_:.4f}")
print(f"Coefficient: {model.coef_[0]:.4f}")
print(f"R² Score: {r2_score(y_test, y_pred):.4f}")
print(f"RMSE: {np.sqrt(mean_squared_error(y_test, y_pred)):.4f}")

# ---- Method 2: Using statsmodels (detailed statistical output) ----
X_with_const = sm.add_constant(X)  # Add intercept term
ols_model = sm.OLS(y, X_with_const).fit()
print(ols_model.summary())
# Provides: R², adjusted R², p-values, confidence intervals, F-statistic
```

**Application:** Predicting house prices, sales forecasting, risk assessment, trend estimation.

---

### b. Trend Analysis

**Trend analysis** is a statistical technique used to identify **patterns or tendencies in data over time**. It helps in understanding the general direction of change — whether data is increasing, decreasing, or remaining stable.

**Types of Trends:**
1. **Upward (Positive) Trend:** Values increase over time.
2. **Downward (Negative) Trend:** Values decrease over time.
3. **Horizontal (No Trend):** Values remain relatively constant.
4. **Non-linear Trend:** Curved patterns (exponential, polynomial).

**Methods for Trend Analysis:**
- **Moving Averages:** Smooth out short-term fluctuations to reveal trends.
- **Linear Regression:** Fit a line to time series data.
- **Polynomial Regression:** Capture non-linear trends.
- **Decomposition:** Separate time series into trend, seasonality, and residuals.

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import statsmodels.api as sm
from statsmodels.tsa.seasonal import seasonal_decompose

# Create time series data
np.random.seed(42)
dates = pd.date_range(start='2020-01-01', periods=365, freq='D')
trend = np.linspace(100, 200, 365)                     # upward trend
seasonal = 20 * np.sin(2 * np.pi * np.arange(365) / 30)  # monthly cycle
noise = np.random.randn(365) * 5
values = trend + seasonal + noise

ts = pd.Series(values, index=dates)

# ---- Method 1: Moving Average for Trend ----
ts_ma_7 = ts.rolling(window=7).mean()     # 7-day moving average
ts_ma_30 = ts.rolling(window=30).mean()   # 30-day moving average

plt.figure(figsize=(12, 5))
plt.plot(ts, alpha=0.4, label='Original')
plt.plot(ts_ma_7, label='7-day MA', color='orange')
plt.plot(ts_ma_30, label='30-day MA', color='red')
plt.title('Trend Analysis using Moving Averages')
plt.legend()
plt.show()

# ---- Method 2: Linear Regression Trend Line ----
X = np.arange(len(ts)).reshape(-1, 1)
X_const = sm.add_constant(X)
model = sm.OLS(ts.values, X_const).fit()
trend_line = model.predict(X_const)

print(f"Trend Slope: {model.params[1]:.4f} (per day)")
print(f"R²: {model.rsquared:.4f}")

# ---- Method 3: Seasonal Decomposition ----
result = seasonal_decompose(ts, model='additive', period=30)
result.plot()
plt.tight_layout()
plt.show()
# Outputs: Observed, Trend, Seasonal, and Residual components
```

**Applications:** Stock market analysis, sales forecasting, climate data analysis, web traffic analysis.

---

### c. Descriptive vs Inferential Statistics

**Descriptive Statistics** and **Inferential Statistics** are the two main branches of statistics used to analyze data. They serve different purposes.

#### Descriptive Statistics

Descriptive statistics **summarize and describe** the main features of a dataset. They do **not** draw conclusions beyond the data at hand.

**Key Measures:**
- **Central Tendency:** Mean, Median, Mode
- **Dispersion:** Range, Variance, Standard Deviation, IQR
- **Shape:** Skewness, Kurtosis
- **Visualization:** Histograms, bar charts, boxplots

#### Inferential Statistics

Inferential statistics use **sample data to make generalizations** about a larger population. They involve probability theory and allow us to draw conclusions beyond the observed data.

**Key Techniques:**
- **Hypothesis Testing:** t-test, chi-square test, ANOVA
- **Confidence Intervals:** Range within which population parameter likely falls
- **Regression Analysis:** Modeling relationships between variables
- **Sampling:** Techniques to select representative samples

#### Comparison Table

| Aspect               | Descriptive Statistics                  | Inferential Statistics                  |
|----------------------|------------------------------------------|-----------------------------------------|
| **Purpose**          | Summarize and describe data              | Make inferences about population        |
| **Scope**            | Only the dataset at hand                 | Generalizes to larger population        |
| **Data Used**        | Entire dataset / census                  | Sample from the population              |
| **Uncertainty**      | No uncertainty (exact values)            | Involves probability and error margins  |
| **Output**           | Tables, charts, summary statistics       | p-values, confidence intervals, predictions |
| **Examples**         | Mean income = $50,000                    | Mean income of all adults is between $48,000 and $52,000 (95% CI) |
| **Tools**            | Mean, median, mode, std, histogram       | t-test, ANOVA, chi-square, regression   |

```python
import numpy as np
from scipy import stats

# Sample data: exam scores of 30 students
np.random.seed(42)
scores = np.random.normal(loc=72, scale=10, size=30)

# ---- DESCRIPTIVE STATISTICS ----
print("=== Descriptive Statistics ===")
print(f"Mean:     {np.mean(scores):.2f}")
print(f"Median:   {np.median(scores):.2f}")
print(f"Std Dev:  {np.std(scores, ddof=1):.2f}")
print(f"Min:      {np.min(scores):.2f}")
print(f"Max:      {np.max(scores):.2f}")
print(f"Skewness: {stats.skew(scores):.4f}")

# ---- INFERENTIAL STATISTICS ----
print("\n=== Inferential Statistics ===")

# 1. One-sample t-test: Is the mean significantly different from 70?
t_stat, p_value = stats.ttest_1samp(scores, popmean=70)
print(f"t-test: t={t_stat:.4f}, p={p_value:.4f}")
if p_value < 0.05:
    print("  -> Reject H0: Mean is significantly different from 70")
else:
    print("  -> Fail to reject H0: Mean is NOT significantly different from 70")

# 2. 95% Confidence Interval for the population mean
ci = stats.t.interval(0.95, df=len(scores)-1,
                       loc=np.mean(scores),
                       scale=stats.sem(scores))
print(f"95% Confidence Interval: ({ci[0]:.2f}, {ci[1]:.2f})")
```

---

### d. Hypothesis Testing

**Hypothesis Testing** is a statistical method used to make decisions about a population parameter based on sample data. It determines whether there is enough evidence to reject a claim (null hypothesis) in favor of an alternative.

#### Key Concepts

1. **Null Hypothesis (H₀):** The default assumption — "no effect" or "no difference." (e.g., The mean score is 70.)
2. **Alternative Hypothesis (H₁ or Hₐ):** The claim we want to test — "there is an effect." (e.g., The mean score is not 70.)
3. **Significance Level (α):** The threshold for rejecting H₀, typically 0.05 (5%).
4. **p-value:** The probability of observing the result (or more extreme) if H₀ is true.
   - If **p-value < α** → Reject H₀ (result is statistically significant)
   - If **p-value ≥ α** → Fail to reject H₀
5. **Test Statistic:** A standardized value calculated from sample data (t, z, chi-square, F).
6. **Type I Error (α):** Rejecting H₀ when it is actually true (false positive).
7. **Type II Error (β):** Failing to reject H₀ when it is actually false (false negative).

#### Steps in Hypothesis Testing

1. State H₀ and H₁.
2. Choose significance level (α = 0.05).
3. Select the appropriate test.
4. Calculate test statistic and p-value.
5. Make decision: reject or fail to reject H₀.
6. Interpret the result in context.

#### Common Tests

| Test                      | Use Case                                    |
|---------------------------|---------------------------------------------|
| **One-sample t-test**     | Compare sample mean to a known value        |
| **Two-sample t-test**     | Compare means of two independent groups     |
| **Paired t-test**         | Compare means of two related groups (before/after) |
| **Chi-square test**       | Test independence of categorical variables  |
| **ANOVA (F-test)**        | Compare means of 3+ groups                  |
| **Shapiro-Wilk test**     | Test normality of a distribution            |
| **Mann-Whitney U test**   | Non-parametric alternative to two-sample t-test |

```python
import numpy as np
from scipy import stats

# ---- 1. ONE-SAMPLE t-test ----
# H0: Mean exam score = 70
# H1: Mean exam score ≠ 70
np.random.seed(42)
scores = np.random.normal(loc=73, scale=8, size=40)

t_stat, p_value = stats.ttest_1samp(scores, popmean=70)
print("1. One-Sample t-test")
print(f"   t-statistic: {t_stat:.4f}, p-value: {p_value:.4f}")
print(f"   Decision: {'Reject H0' if p_value < 0.05 else 'Fail to reject H0'}\n")

# ---- 2. TWO-SAMPLE t-test (Independent) ----
# H0: Mean of Group A = Mean of Group B
# H1: Mean of Group A ≠ Mean of Group B
group_a = np.random.normal(loc=75, scale=10, size=30)
group_b = np.random.normal(loc=70, scale=10, size=30)

t_stat, p_value = stats.ttest_ind(group_a, group_b)
print("2. Two-Sample t-test")
print(f"   t-statistic: {t_stat:.4f}, p-value: {p_value:.4f}")
print(f"   Decision: {'Reject H0' if p_value < 0.05 else 'Fail to reject H0'}\n")

# ---- 3. PAIRED t-test ----
# H0: No difference between before and after treatment
# H1: There is a difference
before = [68, 72, 65, 70, 75, 80, 69, 71, 73, 77]
after  = [72, 76, 69, 74, 79, 85, 73, 75, 78, 82]

t_stat, p_value = stats.ttest_rel(before, after)
print("3. Paired t-test")
print(f"   t-statistic: {t_stat:.4f}, p-value: {p_value:.4f}")
print(f"   Decision: {'Reject H0' if p_value < 0.05 else 'Fail to reject H0'}\n")

# ---- 4. CHI-SQUARE TEST ----
# H0: Gender and preference are independent
# H1: Gender and preference are NOT independent
observed = np.array([[30, 10],    # Male: [Tea, Coffee]
                     [20, 40]])   # Female: [Tea, Coffee]

chi2, p_value, dof, expected = stats.chi2_contingency(observed)
print("4. Chi-Square Test of Independence")
print(f"   chi2: {chi2:.4f}, p-value: {p_value:.4f}, dof: {dof}")
print(f"   Expected frequencies:\n   {expected}")
print(f"   Decision: {'Reject H0' if p_value < 0.05 else 'Fail to reject H0'}\n")

# ---- 5. ANOVA (One-Way) ----
# H0: All group means are equal
# H1: At least one group mean is different
group1 = np.random.normal(70, 5, 25)
group2 = np.random.normal(75, 5, 25)
group3 = np.random.normal(72, 5, 25)

f_stat, p_value = stats.f_oneway(group1, group2, group3)
print("5. One-Way ANOVA")
print(f"   F-statistic: {f_stat:.4f}, p-value: {p_value:.4f}")
print(f"   Decision: {'Reject H0' if p_value < 0.05 else 'Fail to reject H0'}")
```

**Sample Output:**
```
1. One-Sample t-test
   t-statistic: 2.2913, p-value: 0.0274
   Decision: Reject H0

2. Two-Sample t-test
   t-statistic: 1.8543, p-value: 0.0687
   Decision: Fail to reject H0

3. Paired t-test
   t-statistic: -28.1421, p-value: 0.0000
   Decision: Reject H0

4. Chi-Square Test of Independence
   chi2: 16.6667, p-value: 0.0000, dof: 1
   Decision: Reject H0

5. One-Way ANOVA
   F-statistic: 6.4521, p-value: 0.0025
   Decision: Reject H0
```

#### Key Takeaway

Hypothesis testing provides a **formal, probabilistic framework** for making data-driven decisions. By calculating p-values and comparing them to a significance level, we can determine whether observed differences are real or due to random chance.

---
