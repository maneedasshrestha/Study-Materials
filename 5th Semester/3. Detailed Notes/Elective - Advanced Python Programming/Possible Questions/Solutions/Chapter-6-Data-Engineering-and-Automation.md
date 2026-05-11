# Advanced Python Programming - Important Questions & Solutions

> **Subject:** ENCT 325 - Advanced Python Programming for Data Science
> **Chapter:** 6 - Data Engineering and Automation
> **College:** IOE TU | Khwopa College of Engineering

---

## Q1. Design and implement ETL pipeline of your own.

### Theoretical Explanation

An **ETL (Extract, Transform, Load)** pipeline is a fundamental data engineering pattern that moves data from source systems to a destination data warehouse or data lake. The three core phases are:

- **Extract:** Retrieve raw data from various sources such as databases, files, APIs, or data streams.
- **Transform:** Clean, standardize, and enrich the data for analysis. This is typically the most complex stage and includes removing duplicates, handling missing values, standardizing date formats, filtering invalid records, and creating derived columns.
- **Load:** Write the transformed data to its final destination such as a data warehouse, data lake, database, or file system.

**Best Practices for Designing Robust ETL Pipelines:**
- **Modular Architecture:** Separate extraction, transformation, and loading components.
- **Data Quality Validation:** Schema checks, completeness, uniqueness, range, and count validation.
- **Error Handling and Logging:** Comprehensive logs, defensive reading, isolate bad data, alerting.
- **Incremental Processing:** Process only new/changed data, track timestamps, ensure idempotency.
- **Orchestration:** Use tools like Apache Airflow, Prefect, or cloud-native services for scheduling and dependency management.

### Complete ETL Pipeline Implementation

The pipeline below targets a concrete domain: an **e-commerce orders dataset**. Raw orders arrive as a CSV, and the pipeline produces clean, validated order records (with a derived `total_amount` column) ready to load into an analytics warehouse.

```python
import pandas as pd
import logging
from datetime import datetime

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ===================== EXTRACT PHASE =====================
def extract_data(file_path):
    """Extract raw orders from a CSV source"""
    logger.info(f"Extracting orders from {file_path}")
    df = pd.read_csv(file_path)  # Could also be JSON, Excel, API, etc.
    logger.info(f"Extracted {len(df)} order records")
    return df

# ===================== TRANSFORM PHASE =====================
def transform_data(df):
    """Clean and transform the e-commerce orders"""
    logger.info("Starting transformation")

    # 1. De-duplicate by order_id (the natural primary key)
    initial_count = len(df)
    df = df.drop_duplicates(subset=['order_id'])
    logger.info(f"Removed {initial_count - len(df)} duplicate orders")

    # 2. Handle missing values with sensible defaults
    df = df.fillna({
        'unit_price': 0.0,
        'category': 'Uncategorized'
    })

    # 3. Standardize the order date
    df['order_date'] = pd.to_datetime(df['order_date'], errors='coerce')

    # 4. Filter invalid orders (zero or negative quantity)
    df = df[df['quantity'] > 0]

    # 5. Derived columns (the value-add of the transform stage)
    df['total_amount'] = df['unit_price'] * df['quantity']
    df['processed_date'] = datetime.now()

    logger.info(f"Transformation complete: {len(df)} valid orders remain")
    return df

# ===================== VALIDATE PHASE =====================
def validate_data(df):
    """Run quality checks on the cleaned orders"""
    logger.info("Validating data")

    # Schema validation
    expected_columns = ['order_id', 'order_date', 'unit_price',
                        'quantity', 'category', 'total_amount']
    assert all(col in df.columns for col in expected_columns), "Missing columns"

    # Completeness check
    null_counts = df.isnull().sum()
    logger.info(f"Null counts:\n{null_counts}")

    # Uniqueness check on the primary key
    assert df['order_id'].is_unique, "Duplicate order IDs found"

    # Range check on the derived metric
    assert (df['total_amount'] >= 0).all(), "Negative total_amount detected"

    logger.info("Validation passed")
    return True

# ===================== LOAD PHASE =====================
def load_data(df, output_path):
    """Load to destination (Parquet for downstream analytics)"""
    logger.info(f"Loading {len(df)} rows to {output_path}")
    df.to_parquet(output_path, index=False)
    logger.info("Load complete")

# ===================== ORCHESTRATOR =====================
def run_pipeline(input_file, output_file):
    """Orchestrate the full ETL process"""
    try:
        logger.info("Starting ETL pipeline")

        # Extract
        data = extract_data(input_file)

        # Transform
        transformed = transform_data(data)

        # Validate
        validate_data(transformed)

        # Load
        load_data(transformed, output_file)

        logger.info("Pipeline completed successfully")

    except Exception:
        # logger.exception() includes the full traceback automatically.
        logger.exception("Pipeline failed")
        raise

# Execute pipeline
if __name__ == "__main__":
    run_pipeline("data/raw/orders.csv", "data/curated/clean_orders.parquet")
```

**Phase-wise Explanation:**

| Phase | Function | Key Operations |
|-------|----------|----------------|
| Extract | `extract_data()` | Reads orders CSV, logs row count |
| Transform | `transform_data()` | De-dupes by `order_id`, fills nulls, parses `order_date`, filters invalid quantities, derives `total_amount` |
| Validate | `validate_data()` | Checks schema, completeness, primary-key uniqueness, and that `total_amount` is non-negative |
| Load | `load_data()` | Writes to Parquet format (columnar, compressed) |
| Orchestrate | `run_pipeline()` | Coordinates all phases with error handling and traceback logging |

---

## Q2. Describe logging, monitoring and error handling in ETL pipelines.

### Theoretical Explanation

In data engineering, **logging**, **monitoring**, and **error handling** are essential practices that ensure pipeline reliability, maintainability, and observability. These mechanisms help detect problems early, diagnose failures quickly, and maintain data quality throughout the workflow.

---

### 1. Logging in ETL Pipelines

**Python's `logging` module** provides a built-in, flexible framework for generating log messages from applications.

**Logging Levels** (arranged by increasing severity):

| Level | Numeric Value | Purpose |
|-------|--------------|---------|
| **DEBUG** | 10 | Detailed diagnostic information |
| **INFO** | 20 | Confirmation that operations function as expected |
| **WARNING** | 30 | Unexpected situations or potential problems |
| **ERROR** | 40 | Serious issue preventing proper execution |
| **CRITICAL** | 50 | Severe error requiring immediate attention |

**Basic Logging Configuration:**

```python
import logging

# Basic configuration
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    filename='pipeline.log',
    filemode='a'
)

# Create different types of logs
logging.debug("Variable has value: %s", path)
logging.info("Data has been transformed and will now be loaded")
logging.warning("Unexpected number of rows detected: %d", row_count)
logging.error("KeyError arose in execution: %s", str(e))
```

**Module-Level Logging Pattern (Recommended for Production):**

```python
import logging

# Create module-level logger
logger = logging.getLogger(__name__)

def process_data():
    logger.info("Starting data processing")
    try:
        # Processing logic
        logger.debug("Processing row %d", row_num)
    except Exception as e:
        logger.error("Processing failed: %s", str(e))
        raise
```

**Advanced Logging Configuration using `dictConfig`:**

```python
import logging.config

LOGGING_CONFIG = {
    'version': 1,
    'formatters': {
        'detailed': {
            'format': '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
        },
        'simple': {
            'format': '%(levelname)s: %(message)s'
        }
    },
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
            'level': 'INFO',
            'formatter': 'simple',
            'stream': 'ext://sys.stdout'
        },
        'file': {
            'class': 'logging.handlers.RotatingFileHandler',
            'level': 'DEBUG',
            'formatter': 'detailed',
            'filename': 'pipeline.log',
            'maxBytes': 10485760,       # 10 MB
            'backupCount': 5
        },
        'error_file': {
            'class': 'logging.handlers.RotatingFileHandler',
            'level': 'ERROR',
            'formatter': 'detailed',
            'filename': 'errors.log',
            'maxBytes': 10485760,
            'backupCount': 3
        }
    },
    'loggers': {
        'pipeline': {
            'handlers': ['console', 'file', 'error_file'],
            'level': 'DEBUG',
            'propagate': False
        }
    },
    'root': {
        'handlers': ['console'],
        'level': 'WARNING'
    }
}

logging.config.dictConfig(LOGGING_CONFIG)
logger = logging.getLogger('pipeline')
```

---

### 2. Monitoring and Observability

Monitoring and observability help understand how data pipelines behave in production. By tracking performance metrics and execution details, engineers can identify bottlenecks, detect failures quickly, and improve pipeline reliability.

**Pipeline Performance Monitoring using Decorators:**

```python
import time
import logging
from functools import wraps
from datetime import datetime

logger = logging.getLogger(__name__)

def monitor_pipeline(func):
    """Decorator to monitor pipeline execution"""
    @wraps(func)
    def wrapper(*args, **kwargs):
        start_time = time.time()
        start_datetime = datetime.now()

        logger.info(f"Starting {func.__name__} at {start_datetime}")

        try:
            result = func(*args, **kwargs)
            end_time = time.time()
            duration = end_time - start_time

            logger.info(
                f"Completed {func.__name__} in {duration:.2f} seconds. "
                f"Rows processed: {len(result) if hasattr(result, '__len__') else 'N/A'}"
            )
            return result

        except Exception as e:
            end_time = time.time()
            duration = end_time - start_time
            logger.error(f"Failed {func.__name__} after {duration:.2f} seconds: {str(e)}")
            raise

    return wrapper

@monitor_pipeline
def etl_pipeline():
    # Pipeline logic here
    pass
```

**Custom Metrics Collection:**

```python
import json
import os
from datetime import datetime

class PipelineMetrics:
    def __init__(self, pipeline_name):
        self.pipeline_name = pipeline_name
        self.metrics = {
            'pipeline': pipeline_name,
            'start_time': None,
            'end_time': None,
            'duration': None,
            'status': None,
            'rows_read': 0,
            'rows_written': 0,
            'errors': []
        }

    def start(self):
        self.metrics['start_time'] = datetime.now().isoformat()

    def stop(self, status='success'):
        self.metrics['end_time'] = datetime.now().isoformat()
        self.metrics['duration'] = (
            datetime.fromisoformat(self.metrics['end_time']) -
            datetime.fromisoformat(self.metrics['start_time'])
        ).total_seconds()
        self.metrics['status'] = status

    def add_error(self, error):
        self.metrics['errors'].append({
            'timestamp': datetime.now().isoformat(),
            'message': str(error)
        })

    def save(self, metrics_dir='metrics'):
        os.makedirs(metrics_dir, exist_ok=True)
        filename = f"{metrics_dir}/{self.pipeline_name}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        with open(filename, 'w') as f:
            json.dump(self.metrics, f, indent=2)

# Usage
metrics = PipelineMetrics('daily_etl')
metrics.start()
try:
    # Pipeline execution
    metrics.metrics['rows_read'] = 15000
    metrics.metrics['rows_written'] = 14980
    metrics.stop('success')
except Exception as e:
    metrics.add_error(e)
    metrics.stop('failure')
    raise
finally:
    metrics.save()
```

---

### 3. Error Handling Strategies

**Try-Except Blocks with Logging:**

```python
import logging
import pandas as pd

logger = logging.getLogger(__name__)

def extract_data(source_path):
    """Extract data from source with error handling"""
    try:
        logger.info(f"Extracting data from {source_path}")
        data = pd.read_csv(source_path)
        logger.info(f"Successfully extracted {len(data)} rows")
        return data

    except FileNotFoundError as e:
        logger.error(f"Source file not found: {source_path}")
        raise  # Re-raise after logging

    except pd.errors.EmptyDataError as e:
        logger.error(f"Source file is empty: {source_path}")
        raise

    except Exception as e:
        logger.error(
            f"Unexpected error during extraction: {str(e)}",
            exc_info=True
        )
        raise
```

**Retry Mechanism with Exponential Backoff:**

```python
import time
import logging

logger = logging.getLogger(__name__)

def retry_operation(operation, max_retries=3, initial_delay=1):
    """
    Retry an operation with exponential backoff

    Args:
        operation: Callable to retry
        max_retries: Maximum number of retry attempts
        initial_delay: Initial delay in seconds (doubles each retry)
    """
    for attempt in range(max_retries):
        try:
            logger.info(f"Attempt {attempt + 1}/{max_retries}")
            return operation()

        except Exception as e:
            wait_time = initial_delay * (2 ** attempt)

            if attempt < max_retries - 1:
                logger.warning(
                    f"Attempt {attempt + 1} failed: {str(e)}. "
                    f"Retrying in {wait_time} seconds..."
                )
                time.sleep(wait_time)
            else:
                # logger.exception() includes the traceback of the final failure.
                logger.exception(f"All {max_retries} attempts failed")
                raise  # Re-raise on final failure
```

**Data Validation and Quality Checks:**

```python
def validate_data(df, expected_columns, min_rows=1):
    """Validate dataframe quality"""
    errors = []

    if len(df) == 0:
        errors.append("DataFrame is empty")

    if len(df) < min_rows:
        errors.append(f"DataFrame has {len(df)} rows, minimum required: {min_rows}")

    missing_columns = set(expected_columns) - set(df.columns)
    if missing_columns:
        errors.append(f"Missing columns: {missing_columns}")

    for col in expected_columns:
        null_count = df[col].isnull().sum()
        if null_count > 0:
            errors.append(f"Column '{col}' has {null_count} null values")

    if errors:
        error_msg = "; ".join(errors)
        logger.error(f"Data validation failed: {error_msg}")
        raise ValueError(f"Data validation failed: {error_msg}")

    logger.info(f"Data validation passed: {len(df)} rows, {len(df.columns)} columns")
    return True
```

---

## Q3. Explain about different data storages and retrieval strategies in data pipelines.

### Theoretical Explanation

In ETL and ELT pipelines, data storage is not merely the final destination of processed data. The strategies used for storing and retrieving data significantly influence pipeline performance, scalability, reliability, and overall architecture. Selecting appropriate storage systems allows pipelines to efficiently process large volumes of data while controlling costs and ensuring long-term accessibility.

---

### 1. Storage Paradigms for Pipelines

#### a) Data Warehouses

A data warehouse is a centralized repository designed for **analytical processing (OLAP)**. It stores structured and processed data optimized for reporting, dashboards, and business intelligence.

**Key Characteristics:**
- **Schema-on-Write:** Data structure is enforced during the loading stage.
- **Optimized for Analytical Queries:** Uses indexing, partitioning, and columnar storage formats.
- **ACID Compliance:** Ensures data consistency and reliability.

**Common Platforms:** Amazon Redshift, Google BigQuery, Snowflake, Azure Synapse Analytics.

#### b) Data Lakes

A data lake is a large-scale storage repository designed to store **raw data in its native format**. Unlike warehouses, data lakes support structured, semi-structured, and unstructured data.

**Key Characteristics:**
- **Schema-on-Read:** Structure is applied only when data is analyzed.
- **Cost-Effective Storage:** Built on scalable object storage systems.
- **Flexible Data Formats:** Supports JSON, XML, images, log files, etc.

**Common Platforms:** AWS S3, Azure Data Lake Storage (ADLS), Google Cloud Storage (GCS).

#### c) Data Lakehouses

A data lakehouse is a **hybrid architecture** that combines the flexibility of data lakes with the data management features of data warehouses. This is achieved by adding a transactional metadata layer on top of data lake storage.

**Key Characteristics:**
- **ACID Transactions:** Supports reliable concurrent reads and writes.
- **Schema Evolution:** Allows schema changes without breaking existing datasets.
- **Time Travel:** Enables querying previous versions of data.
- **Open File Formats:** Data is typically stored in Parquet.

**Common Technologies:** Delta Lake, Apache Iceberg, Apache Hudi.

---

### 2. Key Data Storage Strategies

#### Data Partitioning

Data partitioning divides large datasets into smaller logical segments based on column values such as date, region, or category. This enables query engines to scan only relevant partitions instead of the entire dataset.

- **Without partitioning:** Queries must scan the full dataset.
- **With partitioning:** Queries access only the required partitions.

#### Data Replication

Data replication involves maintaining multiple copies of data across systems or geographic locations. Common uses include:
- Disaster recovery and fault tolerance
- Improved query performance through geographically distributed copies
- Separation between operational databases (OLTP) and analytical (OLAP)

#### Data Caching

Caching stores intermediate or frequently accessed data in high-speed storage systems to reduce latency. Typical use cases include:
- Storing intermediate ETL results
- Reusing computation results during pipeline reruns
- Accelerating dashboards and applications through cached aggregates

#### Hot vs. Cold Data Storage

Data tiering strategies classify data based on access frequency:
- **Hot Storage:** Frequently accessed data stored on high-performance storage.
- **Warm Storage:** Moderately accessed data stored on medium-cost storage.
- **Cold/Archive Storage:** Rarely accessed data stored on low-cost archival storage.

---

### 3. Python Examples for Storage and Retrieval

**Example 1: Partitioning Data for Efficient Retrieval (PySpark)**

```python
from pyspark.sql import SparkSession

# Initialize Spark Session
spark = SparkSession.builder.appName("PartitioningExample").getOrCreate()

# Assume 'sales_df' is a Spark DataFrame loaded earlier in the pipeline
# sales_df = spark.read.parquet("landing_zone/sales_data/")

output_path = "data_lake/sales/"

(sales_df.write
    .partitionBy("year", "month")     # Organizes data into year=YYYY/month=MM/ folders
    .mode("overwrite")                # Overwrite existing data
    .format("parquet")                # Efficient columnar storage format
    .save(output_path))

print(f"Data successfully written to {output_path} with year/month partitions.")

# Retrieval: Read only sales for a specific month
jan_sales_df = spark.read.parquet(output_path) \
    .where("year = '2024' AND month = '01'")  # Only scans relevant partitions
```

**Example 2: Config-Driven ETL Pipeline with Multiple Storage Destinations**

```python
import pandas as pd
import logging

logger = logging.getLogger(__name__)

class ETLPipeline:
    """A simple ETL pipeline with configurable storage destinations."""

    def __init__(self, config: dict):
        self.config = config
        self.data = None

    def extract(self) -> pd.DataFrame:
        logger.info(f"Extracting data from {self.config['source_path']}")
        self.data = pd.read_csv(self.config['source_path'])
        logger.info(f"Extracted {len(self.data)} rows.")
        return self.data

    def transform(self) -> pd.DataFrame:
        logger.info("Starting transformation...")
        if self.data is not None:
            if 'date' in self.data.columns:
                self.data['date'] = pd.to_datetime(self.data['date'])
            logger.info("Transformation complete.")
        return self.data

    def load(self):
        dest_type = self.config['destination_type']
        dest_path = self.config['destination_path']
        logger.info(f"Loading data to {dest_type} at {dest_path}")

        if dest_type == "data_lake":
            self.data.to_parquet(f"{dest_path}/raw_data.parquet", index=False)
            logger.info("Data written to data lake in Parquet format.")
        elif dest_type == "data_warehouse":
            logger.info(f"Loading transformed data into warehouse table: {dest_path}")
            # Example: self.data.to_sql('sales_table', connection, if_exists='append')
        else:
            raise ValueError(f"Unknown destination type: {dest_type}")

        logger.info("Load phase completed.")

# --- Usage ---
elt_config = {
    'source_path': 'sales_data_raw.csv',
    'destination_type': 'data_lake',
    'destination_path': 's3://my-data-lake-bronze/sales/'
}

etl_config = {
    'source_path': 'sales_data_raw.csv',
    'destination_type': 'data_warehouse',
    'destination_path': 'analytics.sales_fact'
}

pipeline = ETLPipeline(etl_config)  # or elt_config
pipeline.extract()
pipeline.transform()
pipeline.load()
```

**Comparison Table of Storage Paradigms:**

| Feature | Data Warehouse | Data Lake | Data Lakehouse |
|---------|---------------|-----------|----------------|
| Data Type | Structured | All types | All types |
| Schema | Schema-on-Write | Schema-on-Read | Both |
| Cost | Higher | Lower | Medium |
| Query Performance | Optimized | Variable | Optimized |
| ACID Support | Yes | No | Yes |
| Use Case | BI/Reporting | Raw storage | Unified analytics |

---

## Q4. What are DAGs in data pipelines? Explain task dependencies.

### Theoretical Explanation

A **DAG (Directed Acyclic Graph)** is a mathematical structure used to represent the workflow of a data pipeline. In the context of data engineering, a DAG defines the sequence of tasks, their dependencies, and the order in which they must execute.

**Key Properties of a DAG:**

- **Directed:** Each edge (connection between tasks) has a specific direction, indicating that one task must complete before another begins.
- **Acyclic:** There are no cycles or loops -- a task cannot directly or indirectly depend on itself. This ensures the pipeline always moves forward and eventually terminates.
- **Graph:** It is a collection of nodes (tasks) and edges (dependencies) that together form the pipeline structure.

**Why DAGs Matter in Data Pipelines:**

1. **Dependency Management:** DAGs explicitly define which tasks depend on which other tasks. This ensures that data is available before downstream processing begins.
2. **Parallel Execution:** Tasks that are independent of each other can be executed concurrently, improving pipeline throughput.
3. **Failure Isolation:** If a task fails, the orchestrator knows exactly which downstream tasks to skip or retry, without affecting independent branches.
4. **Visualization:** DAGs provide an intuitive visual representation of the pipeline workflow.

---

### Task Dependencies

Task dependencies define the relationships between tasks in a pipeline. The common types are:

- **Linear Dependencies:** Task B depends on Task A: `A -> B -> C`
- **Fan-out (Parallel):** Multiple tasks depend on the same upstream task: `A -> B, A -> C, A -> D`
- **Fan-in (Join):** A single task depends on multiple upstream tasks: `B -> D, C -> D`
- **Diamond Pattern:** Combination of fan-out and fan-in: `A -> B, A -> C, B -> D, C -> D`

---

### Example: DAG with Apache Airflow

```python
from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime, timedelta

# Define default arguments for the DAG
default_args = {
    'owner': 'data_team',
    'depends_on_past': False,
    'start_date': datetime(2024, 1, 1),
    'retries': 2,
    'retry_delay': timedelta(minutes=5),
    'email_on_failure': True,
    'email': ['data-alerts@company.com']
}

# Define the DAG
dag = DAG(
    'daily_sales_pipeline',
    default_args=default_args,
    description='Daily ETL pipeline for sales data',
    schedule='0 6 * * *',           # Run daily at 6 AM
                                    # (`schedule_interval` is deprecated in
                                    # Airflow 2.4+ — use `schedule` instead.)
    catchup=False
)

# Define task functions
def extract_sales():
    print("Extracting sales data from database...")

def extract_inventory():
    print("Extracting inventory data from API...")

def transform_data():
    print("Cleaning and transforming data...")

def validate_data():
    print("Running data quality checks...")

def load_to_warehouse():
    print("Loading data to warehouse...")

def generate_report():
    print("Generating daily report...")

# Create task instances
extract_sales_task = PythonOperator(
    task_id='extract_sales',
    python_callable=extract_sales,
    dag=dag
)

extract_inventory_task = PythonOperator(
    task_id='extract_inventory',
    python_callable=extract_inventory,
    dag=dag
)

transform_task = PythonOperator(
    task_id='transform_data',
    python_callable=transform_data,
    dag=dag
)

validate_task = PythonOperator(
    task_id='validate_data',
    python_callable=validate_data,
    dag=dag
)

load_task = PythonOperator(
    task_id='load_to_warehouse',
    python_callable=load_to_warehouse,
    dag=dag
)

report_task = PythonOperator(
    task_id='generate_report',
    python_callable=generate_report,
    dag=dag
)

# Define task dependencies (DAG structure)
# Fan-out: Both extractions run in parallel
# Fan-in: Transform waits for both extractions to complete
[extract_sales_task, extract_inventory_task] >> transform_task
transform_task >> validate_task
validate_task >> load_task
load_task >> report_task
```

**Visual Representation of the Above DAG:**

```
extract_sales ──┐
                ├──> transform_data ──> validate_data ──> load_to_warehouse ──> generate_report
extract_inventory┘
```

**Explanation of Dependencies:**
- `extract_sales` and `extract_inventory` run **in parallel** (fan-out from start).
- `transform_data` waits for **both** extractions to complete (fan-in / join).
- `validate_data`, `load_to_warehouse`, and `generate_report` run **sequentially** (linear dependency).

### Simple Python-Based DAG Implementation (Without Airflow)

```python
class Task:
    def __init__(self, name, function):
        self.name = name
        self.function = function
        self.dependencies = []
        self.completed = False

    def add_dependency(self, task):
        self.dependencies.append(task)

    def can_run(self):
        return all(dep.completed for dep in self.dependencies)

    def run(self):
        if self.can_run():
            print(f"Running task: {self.name}")
            self.function()
            self.completed = True
        else:
            print(f"Task {self.name} waiting on dependencies")

class DAGRunner:
    def __init__(self):
        self.tasks = []

    def add_task(self, task):
        self.tasks.append(task)

    def execute(self):
        """Execute tasks respecting dependencies"""
        pending = list(self.tasks)
        while pending:
            runnable = [t for t in pending if t.can_run()]
            if not runnable:
                raise RuntimeError("Circular dependency detected!")
            for task in runnable:
                task.run()
                pending.remove(task)

# Usage
dag = DAGRunner()

t1 = Task("extract", lambda: print("  Extracting data..."))
t2 = Task("transform", lambda: print("  Transforming data..."))
t3 = Task("load", lambda: print("  Loading data..."))

t2.add_dependency(t1)  # transform depends on extract
t3.add_dependency(t2)  # load depends on transform

dag.add_task(t1)
dag.add_task(t2)
dag.add_task(t3)
dag.execute()
```

**Output:**
```
Running task: extract
  Extracting data...
Running task: transform
  Transforming data...
Running task: load
  Loading data...
```

---

## Q5. Describe automated report generation. Write a function that generates HTML report.

### Theoretical Explanation

**Automated report generation** is the process of programmatically creating structured documents that present data analysis results without manual intervention. This ensures consistency, saves time, and enables regular distribution of insights.

**Definition:** Automated reporting involves pulling data from sources, processing it, formatting results into human-readable formats (Excel, HTML, PDF), and distributing them automatically on a schedule or trigger.

**Core Benefits:**

| Benefit | Description |
|---------|-------------|
| Time Efficiency | Eliminates repetitive manual reporting work |
| Accuracy | Reduces human error in data compilation and calculations |
| Consistency | Same format and quality every time reports are generated |
| Timeliness | Can be scheduled to run at optimal times or triggered by events |
| Scalability | Handle growing amounts of data and increasing report frequency easily |

**Automated Report Generation Workflow:**

```
Extract -> Transform -> Visualize -> Export -> Deliver
(Gather data)  (Process/analyze)  (Charts/tables)  (PDF/Excel/HTML)  (Email/upload)
```

**Key Python Libraries for Report Generation:**

| Library | Purpose | Use Case |
|---------|---------|----------|
| pandas | Data handling and manipulation | Core data processing for all reports |
| matplotlib / seaborn | Static visualizations | Charts and graphs for PDF/HTML reports |
| plotly | Interactive visualizations | Web-based dashboards and HTML reports |
| fpdf / ReportLab | PDF generation | Printable reports, formal documentation |
| openpyxl / xlsxwriter | Excel file creation | Spreadsheet reports with formulas |
| Jinja2 | HTML templating | Dynamic web-based reports |

---

### HTML Report Generation

**Key Concepts for HTML Reports:**
- **Templating:** Use Jinja2 to separate content from presentation.
- **Interactivity:** Embed JavaScript libraries like Plotly for interactive charts.
- **Responsive design:** Create reports that work on different devices.
- **Linking:** Connect related sections with hyperlinks.

**HTML Template (template.html):**

```html
<!DOCTYPE html>
<html>
<head>
    <title>{{ report_title }}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        h1 { color: #333; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #4CAF50; color: white; }
    </style>
</head>
<body>
    <h1>{{ report_title }}</h1>
    <p>Generated: {{ generation_date }}</p>

    <h2>Summary Statistics</h2>
    <table>
        <tr>
            <th>Metric</th>
            <th>Value</th>
        </tr>
        {% for item in summary_data %}
        <tr>
            <td>{{ item.Metric }}</td>
            <td>{{ item.Value }}</td>
        </tr>
        {% endfor %}
    </table>
</body>
</html>
```

**Function to Generate HTML Report:**

```python
import pandas as pd
from datetime import datetime
from jinja2 import Template

def generate_html_report(data_path, output_path="report.html"):
    """
    Generate a formatted HTML report from data.

    Args:
        data_path: Path to the source CSV data file
        output_path: Path to save the generated HTML report
    """
    # ---- EXTRACT: Read the data ----
    df = pd.read_csv(data_path)

    # ---- TRANSFORM: Compute summary statistics ----
    summary = pd.DataFrame({
        'Metric': ['Total Records', 'Total Revenue', 'Average Order Value',
                   'Maximum Order', 'Minimum Order'],
        'Value': [
            f"{len(df):,}",
            f"${df['amount'].sum():,.2f}",
            f"${df['amount'].mean():,.2f}",
            f"${df['amount'].max():,.2f}",
            f"${df['amount'].min():,.2f}"
        ]
    })

    # Convert summary to list of dicts for Jinja2 template
    summary_data = summary.to_dict('records')

    # Get top 10 records for detail table
    top_records = df.nlargest(10, 'amount').to_dict('records')

    # ---- HTML TEMPLATE ----
    html_template = Template("""
    <!DOCTYPE html>
    <html>
    <head>
        <title>{{ report_title }}</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 40px;
                background-color: #f5f5f5;
            }
            .container {
                max-width: 900px;
                margin: 0 auto;
                background: white;
                padding: 30px;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
            h2 { color: #34495e; margin-top: 30px; }
            table { border-collapse: collapse; width: 100%; margin: 15px 0; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
            th { background-color: #3498db; color: white; }
            tr:nth-child(even) { background-color: #f2f2f2; }
            tr:hover { background-color: #e8f4fd; }
            .metadata { color: #7f8c8d; font-size: 0.9em; }
            .highlight { background-color: #eafaf1; padding: 15px; border-radius: 5px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>{{ report_title }}</h1>
            <p class="metadata">Generated on: {{ generation_date }}</p>
            <p class="metadata">Data source: {{ data_source }}</p>

            <div class="highlight">
                <h2>Summary Statistics</h2>
                <table>
                    <tr>
                        <th>Metric</th>
                        <th>Value</th>
                    </tr>
                    {% for item in summary_data %}
                    <tr>
                        <td>{{ item.Metric }}</td>
                        <td>{{ item.Value }}</td>
                    </tr>
                    {% endfor %}
                </table>
            </div>

            <h2>Top 10 Records by Amount</h2>
            <table>
                <tr>
                    {% for col in columns %}
                    <th>{{ col }}</th>
                    {% endfor %}
                </tr>
                {% for record in top_records %}
                <tr>
                    {% for col in columns %}
                    <td>{{ record[col] }}</td>
                    {% endfor %}
                </tr>
                {% endfor %}
            </table>

            <p class="metadata">Report generated automatically by the Analytics Pipeline.</p>
        </div>
    </body>
    </html>
    """)

    # ---- RENDER: Fill template with data ----
    html_content = html_template.render(
        report_title="Daily Sales Report",
        generation_date=datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        data_source=data_path,
        summary_data=summary_data,
        top_records=top_records,
        columns=df.columns.tolist()
    )

    # ---- EXPORT: Write HTML file ----
    with open(output_path, 'w') as f:
        f.write(html_content)

    print(f"HTML report generated: {output_path}")
    return output_path

# Usage
generate_html_report("sales_data.csv", "daily_sales_report.html")
```

---

## Q6. A growing online education platform wants to track student activity, test performance, and revenue. Generate daily and monthly analytics reports automatically.Deliver reports in Excel (operations), HTML (dashboard), and PDF (management) formats.Eliminate manual reporting work

### Solution Architecture

```
[Source Systems] -> [Landing Zone] -> [Processing] -> [Serving Layer] -> [Reports]
```

- **Source Systems:** Student database (CSV), test scores (API), payment records (CSV)
- **Landing Zone:** Data Lake (raw storage)
- **Processing:** Python ETL jobs
- **Serving Layer:** Data Warehouse, Excel, PDF
- **Reports:** Excel (operations), HTML (dashboard), PDF (management)

---

### Complete Implementation

```python
import pandas as pd
import numpy as np
import logging
import os
from datetime import datetime
from jinja2 import Template

# ======================== LOGGING SETUP ========================
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    filename='education_pipeline.log',
    filemode='a'
)
logger = logging.getLogger('education_pipeline')

# ======================== COMPONENT 1: DATA EXTRACTION ========================
class DataExtractor:
    """Extract data from multiple source systems"""

    def extract_student_activity(self, source_path):
        """Extract student login and activity data"""
        logger.info(f"Extracting student activity from {source_path}")
        try:
            df = pd.read_csv(source_path)
            logger.info(f"Extracted {len(df)} student activity records")
            return df
        except FileNotFoundError:
            logger.warning(f"File not found: {source_path}. Generating sample data.")
            return self._generate_sample_activity()

    def extract_test_scores(self, source_path):
        """Extract test performance data"""
        logger.info(f"Extracting test scores from {source_path}")
        try:
            df = pd.read_csv(source_path)
            logger.info(f"Extracted {len(df)} test score records")
            return df
        except FileNotFoundError:
            logger.warning("Generating sample test scores.")
            return self._generate_sample_scores()

    def extract_revenue_data(self, source_path):
        """Extract payment and revenue data"""
        logger.info(f"Extracting revenue data from {source_path}")
        try:
            df = pd.read_csv(source_path)
            logger.info(f"Extracted {len(df)} revenue records")
            return df
        except FileNotFoundError:
            logger.warning("Generating sample revenue data.")
            return self._generate_sample_revenue()

    def _generate_sample_activity(self):
        np.random.seed(42)
        n = 500
        return pd.DataFrame({
            'student_id': [f'STU{str(i).zfill(4)}' for i in range(1, n+1)],
            'login_date': pd.date_range('2024-01-01', periods=n, freq='h'),
            'course': np.random.choice(['Python', 'Data Science', 'ML', 'Web Dev'], n),
            'time_spent_min': np.random.randint(10, 180, n),
            'lessons_completed': np.random.randint(0, 10, n)
        })

    def _generate_sample_scores(self):
        np.random.seed(42)
        n = 300
        return pd.DataFrame({
            'student_id': [f'STU{str(i).zfill(4)}' for i in np.random.randint(1, 200, n)],
            'test_date': pd.date_range('2024-01-01', periods=n, freq='2h'),
            'course': np.random.choice(['Python', 'Data Science', 'ML', 'Web Dev'], n),
            'score': np.random.randint(30, 100, n),
            'max_score': 100
        })

    def _generate_sample_revenue(self):
        np.random.seed(42)
        n = 200
        return pd.DataFrame({
            'transaction_id': [f'TXN{str(i).zfill(5)}' for i in range(1, n+1)],
            'student_id': [f'STU{str(i).zfill(4)}' for i in np.random.randint(1, 200, n)],
            'date': pd.date_range('2024-01-01', periods=n, freq='4h'),
            'amount': np.round(np.random.uniform(29.99, 299.99, n), 2),
            'course': np.random.choice(['Python', 'Data Science', 'ML', 'Web Dev'], n),
            'payment_method': np.random.choice(['Credit Card', 'PayPal', 'Bank Transfer'], n)
        })


# ======================== COMPONENT 2: DATA TRANSFORMATION ========================
class DataTransformer:
    """Clean, validate, and transform raw data into analytical structures"""

    def clean_activity_data(self, df):
        logger.info("Cleaning student activity data")
        df = df.drop_duplicates()
        df['login_date'] = pd.to_datetime(df['login_date'])
        df['time_spent_min'] = df['time_spent_min'].fillna(0).astype(int)
        logger.info(f"Cleaned activity data: {len(df)} records")
        return df

    def clean_score_data(self, df):
        logger.info("Cleaning test score data")
        df = df.drop_duplicates()
        df['test_date'] = pd.to_datetime(df['test_date'])
        df['score'] = df['score'].clip(0, df['max_score'])  # Cap scores
        df['percentage'] = (df['score'] / df['max_score'] * 100).round(2)
        logger.info(f"Cleaned score data: {len(df)} records")
        return df

    def clean_revenue_data(self, df):
        logger.info("Cleaning revenue data")
        df = df.drop_duplicates(subset=['transaction_id'])
        df['date'] = pd.to_datetime(df['date'])
        df['amount'] = df['amount'].fillna(0).astype(float)
        df = df[df['amount'] > 0]
        logger.info(f"Cleaned revenue data: {len(df)} records")
        return df

    def calculate_kpis(self, activity_df, scores_df, revenue_df):
        """Calculate key performance indicators"""
        logger.info("Calculating KPIs")

        kpis = {
            # Student Activity KPIs
            'total_active_students': activity_df['student_id'].nunique(),
            'avg_time_spent_min': round(activity_df['time_spent_min'].mean(), 1),
            'total_lessons_completed': int(activity_df['lessons_completed'].sum()),
            'most_popular_course': activity_df['course'].mode().iloc[0],

            # Test Performance KPIs
            'avg_test_score': round(scores_df['percentage'].mean(), 1),
            'pass_rate': round((scores_df['percentage'] >= 50).mean() * 100, 1),
            'top_performing_course': scores_df.groupby('course')['percentage']
                                             .mean().idxmax(),

            # Revenue KPIs
            'total_revenue': round(revenue_df['amount'].sum(), 2),
            'avg_transaction_value': round(revenue_df['amount'].mean(), 2),
            'total_transactions': len(revenue_df),
            'top_revenue_course': revenue_df.groupby('course')['amount']
                                            .sum().idxmax()
        }

        logger.info(f"KPIs calculated: {len(kpis)} metrics")
        return kpis


# ======================== COMPONENT 3: REPORT GENERATION ========================
class ReportGenerator:
    """Generate reports in multiple formats"""

    def __init__(self, output_dir='reports'):
        self.output_dir = output_dir
        os.makedirs(output_dir, exist_ok=True)

    # ---------- EXCEL REPORT (for Operations team) ----------
    def generate_excel_report(self, activity_df, scores_df, revenue_df, kpis,
                              report_type='daily'):
        """Generate detailed Excel report with multiple sheets"""
        logger.info(f"Generating Excel report ({report_type})")
        report_date = datetime.now().strftime('%Y-%m-%d')
        filepath = f"{self.output_dir}/education_report_{report_type}_{report_date}.xlsx"

        with pd.ExcelWriter(filepath, engine='openpyxl') as writer:
            # Sheet 1: KPI Summary
            kpi_df = pd.DataFrame(
                list(kpis.items()), columns=['KPI', 'Value']
            )
            kpi_df.to_excel(writer, sheet_name='KPI Summary', index=False)

            # Sheet 2: Course-wise Activity Summary
            course_activity = activity_df.groupby('course').agg({
                'student_id': 'nunique',
                'time_spent_min': ['mean', 'sum'],
                'lessons_completed': 'sum'
            }).round(2)
            course_activity.columns = ['Unique Students', 'Avg Time (min)',
                                        'Total Time (min)', 'Total Lessons']
            course_activity.to_excel(writer, sheet_name='Course Activity')

            # Sheet 3: Test Performance by Course
            course_scores = scores_df.groupby('course').agg({
                'percentage': ['mean', 'min', 'max', 'count']
            }).round(2)
            course_scores.columns = ['Avg Score %', 'Min Score %',
                                      'Max Score %', 'Tests Taken']
            course_scores.to_excel(writer, sheet_name='Test Performance')

            # Sheet 4: Revenue Breakdown
            revenue_summary = revenue_df.groupby('course').agg({
                'amount': ['sum', 'mean', 'count'],
                'student_id': 'nunique'
            }).round(2)
            revenue_summary.columns = ['Total Revenue', 'Avg Transaction',
                                        'Transactions', 'Unique Students']
            revenue_summary.to_excel(writer, sheet_name='Revenue')

            # Sheet 5: Raw Student Activity Data
            activity_df.to_excel(writer, sheet_name='Raw Activity', index=False)

            # Add metadata header
            workbook = writer.book
            summary_sheet = writer.sheets['KPI Summary']
            summary_sheet['D1'] = f"Report Generated: {datetime.now()}"

        logger.info(f"Excel report saved: {filepath}")
        return filepath

    # ---------- HTML REPORT (for Dashboard) ----------
    def generate_html_report(self, activity_df, scores_df, revenue_df, kpis,
                             report_type='daily'):
        """Generate interactive HTML dashboard report"""
        logger.info(f"Generating HTML report ({report_type})")
        report_date = datetime.now().strftime('%Y-%m-%d')
        filepath = f"{self.output_dir}/dashboard_{report_type}_{report_date}.html"

        # Prepare course-wise summaries for tables
        course_revenue = revenue_df.groupby('course')['amount'].agg(
            ['sum', 'mean', 'count']
        ).round(2).reset_index()
        course_revenue.columns = ['Course', 'Total Revenue', 'Avg Order', 'Transactions']

        course_scores = scores_df.groupby('course')['percentage'].agg(
            ['mean', 'count']
        ).round(2).reset_index()
        course_scores.columns = ['Course', 'Avg Score (%)', 'Tests Taken']

        html_template = Template("""
        <!DOCTYPE html>
        <html>
        <head>
            <title>Education Platform - Analytics Dashboard</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Segoe UI', Arial, sans-serif;
                       background: #f0f2f5; color: #333; }
                .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                          color: white; padding: 30px; text-align: center; }
                .header h1 { font-size: 2em; margin-bottom: 5px; }
                .header p { opacity: 0.9; }
                .container { max-width: 1100px; margin: 20px auto; padding: 0 20px; }
                .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr);
                            gap: 15px; margin: 20px 0; }
                .kpi-card { background: white; border-radius: 10px; padding: 20px;
                            text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
                .kpi-card .value { font-size: 1.8em; font-weight: bold; color: #667eea; }
                .kpi-card .label { font-size: 0.85em; color: #888; margin-top: 5px; }
                .section { background: white; border-radius: 10px; padding: 25px;
                           margin: 20px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
                .section h2 { color: #444; margin-bottom: 15px;
                              border-bottom: 2px solid #667eea; padding-bottom: 8px; }
                table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                th { background: #667eea; color: white; padding: 12px; text-align: left; }
                td { padding: 10px 12px; border-bottom: 1px solid #eee; }
                tr:hover { background: #f8f9ff; }
                .footer { text-align: center; padding: 20px; color: #999; font-size: 0.85em; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Education Platform Analytics</h1>
                <p>{{ report_type|capitalize }} Report - {{ report_date }}</p>
            </div>

            <div class="container">
                <div class="kpi-grid">
                    <div class="kpi-card">
                        <div class="value">{{ kpis.total_active_students }}</div>
                        <div class="label">Active Students</div>
                    </div>
                    <div class="kpi-card">
                        <div class="value">${{ "%.2f"|format(kpis.total_revenue) }}</div>
                        <div class="label">Total Revenue</div>
                    </div>
                    <div class="kpi-card">
                        <div class="value">{{ kpis.avg_test_score }}%</div>
                        <div class="label">Avg Test Score</div>
                    </div>
                    <div class="kpi-card">
                        <div class="value">{{ kpis.pass_rate }}%</div>
                        <div class="label">Pass Rate</div>
                    </div>
                </div>

                <div class="section">
                    <h2>Revenue by Course</h2>
                    <table>
                        <tr>
                            {% for col in revenue_columns %}
                            <th>{{ col }}</th>
                            {% endfor %}
                        </tr>
                        {% for row in revenue_data %}
                        <tr>
                            {% for col in revenue_columns %}
                            <td>{{ row[col] }}</td>
                            {% endfor %}
                        </tr>
                        {% endfor %}
                    </table>
                </div>

                <div class="section">
                    <h2>Test Performance by Course</h2>
                    <table>
                        <tr>
                            {% for col in score_columns %}
                            <th>{{ col }}</th>
                            {% endfor %}
                        </tr>
                        {% for row in score_data %}
                        <tr>
                            {% for col in score_columns %}
                            <td>{{ row[col] }}</td>
                            {% endfor %}
                        </tr>
                        {% endfor %}
                    </table>
                </div>

                <div class="section">
                    <h2>Additional KPIs</h2>
                    <table>
                        <tr><th>Metric</th><th>Value</th></tr>
                        <tr><td>Avg Time Spent</td><td>{{ kpis.avg_time_spent_min }} min</td></tr>
                        <tr><td>Total Lessons Completed</td>
                            <td>{{ kpis.total_lessons_completed }}</td></tr>
                        <tr><td>Most Popular Course</td>
                            <td>{{ kpis.most_popular_course }}</td></tr>
                        <tr><td>Top Revenue Course</td>
                            <td>{{ kpis.top_revenue_course }}</td></tr>
                        <tr><td>Avg Transaction Value</td>
                            <td>${{ "%.2f"|format(kpis.avg_transaction_value) }}</td></tr>
                        <tr><td>Total Transactions</td>
                            <td>{{ kpis.total_transactions }}</td></tr>
                    </table>
                </div>
            </div>

            <div class="footer">
                <p>Auto-generated by Education Analytics Pipeline | {{ timestamp }}</p>
            </div>
        </body>
        </html>
        """)

        html_content = html_template.render(
            report_date=report_date,
            report_type=report_type,
            timestamp=datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            kpis=kpis,
            revenue_data=course_revenue.to_dict('records'),
            revenue_columns=course_revenue.columns.tolist(),
            score_data=course_scores.to_dict('records'),
            score_columns=course_scores.columns.tolist()
        )

        with open(filepath, 'w') as f:
            f.write(html_content)

        logger.info(f"HTML report saved: {filepath}")
        return filepath

    # ---------- PDF REPORT (for Management) ----------
    def generate_pdf_report(self, kpis, report_type='daily'):
        """Generate executive PDF summary for management"""
        logger.info(f"Generating PDF report ({report_type})")
        # Use `pip install fpdf2` (the maintained fork; same `from fpdf import FPDF`).
        from fpdf import FPDF

        report_date = datetime.now().strftime('%Y-%m-%d')
        filepath = f"{self.output_dir}/executive_report_{report_type}_{report_date}.pdf"

        pdf = FPDF()
        pdf.add_page()

        # Title
        pdf.set_font('Arial', 'B', 18)
        pdf.cell(0, 15,
                 f"Education Platform - {report_type.capitalize()} Executive Report",
                 ln=True, align='C')
        pdf.set_font('Arial', '', 11)
        pdf.cell(0, 10, f"Date: {report_date}", ln=True, align='C')
        pdf.ln(10)

        # Student Engagement Section
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, 'Student Engagement', ln=True)
        pdf.set_font('Arial', '', 11)
        pdf.cell(0, 8, f"Active Students: {kpis['total_active_students']}", ln=True)
        pdf.cell(0, 8, f"Avg Time Spent: {kpis['avg_time_spent_min']} minutes", ln=True)
        pdf.cell(0, 8, f"Total Lessons Completed: {kpis['total_lessons_completed']}", ln=True)
        pdf.cell(0, 8, f"Most Popular Course: {kpis['most_popular_course']}", ln=True)
        pdf.ln(8)

        # Academic Performance Section
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, 'Academic Performance', ln=True)
        pdf.set_font('Arial', '', 11)
        pdf.cell(0, 8, f"Average Test Score: {kpis['avg_test_score']}%", ln=True)
        pdf.cell(0, 8, f"Pass Rate: {kpis['pass_rate']}%", ln=True)
        pdf.cell(0, 8, f"Top Performing Course: {kpis['top_performing_course']}", ln=True)
        pdf.ln(8)

        # Revenue Section
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, 'Revenue Summary', ln=True)
        pdf.set_font('Arial', '', 11)
        pdf.cell(0, 8, f"Total Revenue: ${kpis['total_revenue']:,.2f}", ln=True)
        pdf.cell(0, 8, f"Avg Transaction Value: ${kpis['avg_transaction_value']:,.2f}", ln=True)
        pdf.cell(0, 8, f"Total Transactions: {kpis['total_transactions']}", ln=True)
        pdf.cell(0, 8, f"Top Revenue Course: {kpis['top_revenue_course']}", ln=True)

        # Footer
        pdf.ln(20)
        pdf.set_font('Arial', 'I', 9)
        pdf.cell(0, 8, 'Auto-generated by Education Analytics Pipeline', align='C')

        pdf.output(filepath)
        logger.info(f"PDF report saved: {filepath}")
        return filepath


# ======================== COMPONENT 4: PIPELINE ORCHESTRATOR ========================
class EducationAnalyticsPipeline:
    """End-to-end orchestrator that coordinates all components"""

    def __init__(self, config):
        self.config = config
        self.extractor = DataExtractor()
        self.transformer = DataTransformer()
        self.reporter = ReportGenerator(config.get('output_dir', 'reports'))

    def run(self, report_type='daily'):
        """
        Execute the full pipeline.

        Args:
            report_type: 'daily' (last 24 hours of data) or
                         'monthly' (last 30 days of data).
        """
        from datetime import timedelta

        if report_type not in ('daily', 'monthly'):
            raise ValueError(
                f"Unknown report_type: {report_type!r}. Use 'daily' or 'monthly'."
            )

        logger.info("=" * 60)
        logger.info(f"STARTING Education Analytics Pipeline ({report_type})")
        logger.info("=" * 60)

        try:
            # ---- EXTRACT ----
            logger.info("Phase 1: EXTRACTION")
            raw_activity = self.extractor.extract_student_activity(
                self.config['activity_source'])
            raw_scores = self.extractor.extract_test_scores(
                self.config['scores_source'])
            raw_revenue = self.extractor.extract_revenue_data(
                self.config['revenue_source'])

            # ---- TRANSFORM ----
            logger.info("Phase 2: TRANSFORMATION")
            clean_activity = self.transformer.clean_activity_data(raw_activity)
            clean_scores = self.transformer.clean_score_data(raw_scores)
            clean_revenue = self.transformer.clean_revenue_data(raw_revenue)

            # ---- FILTER BY PERIOD ----
            # Daily reports cover the last 24 hours; monthly reports cover the
            # last 30 days. (For a strict calendar-month report, replace the
            # cutoff with `datetime(now.year, now.month - 1, 1)`.)
            window_days = 1 if report_type == 'daily' else 30
            cutoff = datetime.now() - timedelta(days=window_days)
            logger.info(
                f"Filtering to {report_type} window: records on or after {cutoff}"
            )
            clean_activity = clean_activity[clean_activity['login_date'] >= cutoff]
            clean_scores = clean_scores[clean_scores['test_date'] >= cutoff]
            clean_revenue = clean_revenue[clean_revenue['date'] >= cutoff]

            # ---- CALCULATE KPIs ----
            logger.info("Phase 3: KPI CALCULATION")
            kpis = self.transformer.calculate_kpis(
                clean_activity, clean_scores, clean_revenue)

            # ---- GENERATE REPORTS ----
            logger.info("Phase 4: REPORT GENERATION")
            excel_path = self.reporter.generate_excel_report(
                clean_activity, clean_scores, clean_revenue, kpis,
                report_type=report_type)
            html_path = self.reporter.generate_html_report(
                clean_activity, clean_scores, clean_revenue, kpis,
                report_type=report_type)
            pdf_path = self.reporter.generate_pdf_report(
                kpis, report_type=report_type)

            logger.info("=" * 60)
            logger.info(f"Pipeline COMPLETED SUCCESSFULLY ({report_type})")
            logger.info(f"  Excel Report:   {excel_path}")
            logger.info(f"  HTML Dashboard: {html_path}")
            logger.info(f"  PDF Report:     {pdf_path}")
            logger.info("=" * 60)

            return {
                'status': 'success',
                'report_type': report_type,
                'reports': {
                    'excel': excel_path,
                    'html': html_path,
                    'pdf': pdf_path
                },
                'kpis': kpis
            }

        except Exception:
            # logger.exception captures the full traceback automatically.
            logger.exception(f"Pipeline FAILED ({report_type})")
            raise


# ======================== SCHEDULING WITH CRON / SCHEDULE ========================
def schedule_pipeline():
    """Schedule the pipeline to run daily and (approximately) monthly."""
    import schedule
    import time

    config = {
        'activity_source': 'data/student_activity.csv',
        'scores_source': 'data/test_scores.csv',
        'revenue_source': 'data/revenue.csv',
        'output_dir': 'reports'
    }

    pipeline = EducationAnalyticsPipeline(config)

    def run_daily():
        pipeline.run(report_type='daily')

    def run_monthly_if_first_of_month():
        # The `schedule` library has no native "first of every month" trigger,
        # so we check the calendar day inside a daily-fired wrapper.
        # For production, prefer system CRON: `0 7 1 * * /path/to/pipeline.py monthly`
        if datetime.now().day == 1:
            pipeline.run(report_type='monthly')

    # Daily report at 06:00; monthly report at 07:00 on the 1st of each month.
    schedule.every().day.at("06:00").do(run_daily)
    schedule.every().day.at("07:00").do(run_monthly_if_first_of_month)

    while True:
        schedule.run_pending()
        time.sleep(60)


# ======================== MAIN EXECUTION ========================
if __name__ == "__main__":
    config = {
        'activity_source': 'data/student_activity.csv',
        'scores_source': 'data/test_scores.csv',
        'revenue_source': 'data/revenue.csv',
        'output_dir': 'reports'
    }

    pipeline = EducationAnalyticsPipeline(config)

    # Generate both report types in one run (the typical first-of-month case).
    daily_result = pipeline.run(report_type='daily')
    monthly_result = pipeline.run(report_type='monthly')

    print(f"Daily pipeline status:   {daily_result['status']}")
    print(f"Monthly pipeline status: {monthly_result['status']}")
```

### Key Design Principles Demonstrated

| Principle | Implementation |
|-----------|---------------|
| **Separation of Concerns** | Each component (Extractor, Transformer, Reporter) has a single responsibility |
| **Idempotency** | Pipeline can be safely re-run without side effects |
| **Observability** | Logging and metrics at every step |
| **Error Handling** | Graceful failure with detailed logs |
| **Configuration-Driven** | All settings externalized in config dict |
| **Multi-Format Output** | Excel (operations), HTML (dashboard), PDF (management) |
| **Automated Scheduling** | Uses `schedule` library for daily execution |

---

## Q7. Write short notes on:

### a. Data Science Vs Data Engineering

**Data Science** and **Data Engineering** are distinct but highly complementary roles in the data ecosystem.

| Aspect | Data Science | Data Engineering |
|--------|-------------|-----------------|
| **Primary Focus** | Analyzing data to solve business problems | Building and maintaining data infrastructure |
| **Typical Tasks** | Statistical analysis, building ML models, creating visualizations, communicating insights | Design ETL/ELT pipelines, ensure data quality, manage data storage, optimize retrieval |
| **Key Tools** | Python (pandas, scikit-learn), R, Jupyter notebooks, matplotlib, TensorFlow | SQL, Spark, cloud platforms (AWS, GCP, Azure), workflow managers (Airflow) |
| **Output** | Predictive models, reports, dashboards, recommendations | Data pipelines, data warehouses, clean datasets, automated workflows |
| **Skill Emphasis** | Statistics, machine learning, domain knowledge, communication | Software engineering, distributed systems, database design, DevOps |

**The Relationship:**
The handoff between these roles is a critical point in any project. A well-structured data engineering foundation allows data scientists to focus on core competencies without being bogged down by data acquisition and cleaning. Data engineers build the infrastructure; data scientists extract value from the data that flows through it.

```
Data Engineering                    Data Science
[Collect] -> [Clean] -> [Store] --> [Analyze] -> [Model] -> [Visualize]
  (ETL Pipelines, Storage)            (Statistics, ML, Insights)
```

---

### b. ETL Vs ELT

**ETL (Extract, Transform, Load)** and **ELT (Extract, Load, Transform)** are two approaches for moving data from sources to destinations. The key difference is **where and when** the transformation happens.

| Aspect | ETL | ELT |
|--------|-----|-----|
| **Process Order** | Extract -> Transform -> Load | Extract -> Load -> Transform |
| **Transform Location** | On a separate processing server (middleware) | Inside the destination warehouse/lake |
| **Performance** | Limited by ETL server capacity | Leverages powerful warehouse compute (e.g., BigQuery, Snowflake) |
| **Raw Data Availability** | Raw data is lost after transformation | Raw data is preserved in the data lake |
| **Scalability** | Harder to scale (server bottleneck) | Highly scalable (cloud warehouse handles compute) |
| **Best Use Case** | Smaller datasets, on-premise systems, limited warehouse power | Large datasets, cloud data warehouses, big data |
| **Data Quality** | Data is cleaned before loading | Data may contain quality issues until transformed |
| **Flexibility** | Transformations fixed at build time | Transformations can be re-done on raw data anytime |

```python
# ETL Approach: Transform BEFORE loading
def etl_pipeline():
    data = extract_from_source()      # Step 1: Extract
    cleaned = transform(data)          # Step 2: Transform (on ETL server)
    load_to_warehouse(cleaned)         # Step 3: Load clean data

# ELT Approach: Transform AFTER loading
def elt_pipeline():
    data = extract_from_source()       # Step 1: Extract
    load_to_data_lake(data)            # Step 2: Load raw data
    transform_in_warehouse()           # Step 3: Transform (using SQL in warehouse)
```

**When to Use Which:**
- **ETL:** When you have limited warehouse compute power, need strict data quality before loading, or are working with on-premise systems.
- **ELT:** When using modern cloud data warehouses (Snowflake, BigQuery, Redshift) that have powerful compute engines, and you want to preserve raw data for future reprocessing.

---

### c. Scheduler Vs CRON

**Schedulers** (like the Python `schedule` library) and **CRON** (Unix/Linux system scheduler) are both used for automating recurring tasks, but they differ in scope, platform, and implementation.

| Aspect | CRON | Python `schedule` Library |
|--------|------|--------------------------|
| **Type** | System-level daemon (OS service) | In-process Python scheduler |
| **Platform** | Unix/Linux only (natively) | Cross-platform (Windows, Mac, Linux) |
| **Language** | Crontab syntax (shell commands) | Python code (function-based) |
| **Granularity** | Minute-level minimum | Second-level possible |
| **Persistence** | Survives system reboots (daemon) | Stops when Python process ends |
| **Dependencies** | Runs any shell command or script | Runs Python functions only |
| **Configuration** | `crontab -e` file | Python script |
| **Monitoring** | System logs (`/var/log/syslog`) | Custom logging within Python |

**CRON Syntax and Examples:**

```bash
# Crontab structure:
# MINUTE  HOUR  DAY_OF_MONTH  MONTH  DAY_OF_WEEK  COMMAND

# Run ETL pipeline every day at 6:00 AM
0 6 * * * /usr/bin/python3 /home/user/etl_pipeline.py

# Run every Monday at 9:00 AM
0 9 * * 1 /usr/bin/python3 /home/user/weekly_report.py

# Run every 30 minutes
*/30 * * * * /usr/bin/python3 /home/user/data_check.py

# Special characters:
# *   = every (wildcard)
# ,   = list of values (e.g., 0,30 = minute 0 and 30)
# -   = range (e.g., 1-5 = Monday to Friday)
# */  = step value (e.g., */10 = every 10 units)

# Managing crontab:
# crontab -e   : Edit crontab
# crontab -l   : List current cronjobs
# crontab -r   : Remove all cronjobs
```

**Python `schedule` Library Examples:**

```python
import schedule
import time

def daily_etl():
    print("Running daily ETL pipeline...")

def weekly_report():
    print("Generating weekly report...")

# Schedule tasks
schedule.every().day.at("06:00").do(daily_etl)           # Daily at 6 AM
schedule.every().monday.at("09:00").do(weekly_report)     # Every Monday 9 AM
schedule.every(10).minutes.do(daily_etl)                  # Every 10 minutes
schedule.every().hour.do(daily_etl)                       # Every hour
schedule.every(30).seconds.do(daily_etl)                  # Every 30 seconds

# Keep the scheduler running
while True:
    schedule.run_pending()
    time.sleep(1)
```

**When to Use Which:**
- **CRON:** Best for production Linux servers, system-level automation, when you need persistence across reboots, and when running any type of script or command (not just Python).
- **Python `schedule`:** Best for cross-platform development, when you want scheduling logic embedded within a Python application, when you need sub-minute scheduling, and for simpler setups without system access.

---
