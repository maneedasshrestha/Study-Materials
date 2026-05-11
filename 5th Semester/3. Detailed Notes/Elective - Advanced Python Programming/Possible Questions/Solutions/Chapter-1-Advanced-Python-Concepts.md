# Advanced Python Programming - Important Questions & Solutions

> **Subject:** ENCT 325 - Advanced Python Programming for Data Science
> **Chapter:** 1 - Advanced Python Concepts and Best Practices
> **College:** IOE TU | Khwopa College of Engineering

---

## Q1. Explain different types of arguments in python function with example.

In Python, a **function argument** is a value passed to a function when it is called. Python supports several types of arguments, each serving a different purpose and providing flexibility in how functions are invoked.

---

### 1. Positional Arguments

Positional arguments are the most basic type. They are passed to the function **in the same order** as the parameters are defined. The number and position of arguments must match the function definition exactly.

```python
def greet(name, message):
    print(f"{message}, {name}!")

greet("Alice", "Good morning")
# Output: Good morning, Alice!

greet("Good morning", "Alice")
# Output: Alice, Good morning!   <-- Wrong order changes meaning
```

If you pass fewer or more arguments than expected, Python raises a `TypeError`.

---

### 2. Keyword Arguments

Keyword arguments are passed by explicitly **naming the parameter**. This makes the order irrelevant and improves code readability.

```python
def greet(name, message):
    print(f"{message}, {name}!")

greet(message="Good morning", name="Alice")
# Output: Good morning, Alice!

greet(name="Bob", message="Hello")
# Output: Hello, Bob!
```

Keyword arguments are especially useful when a function has many parameters, as they make the call self-documenting.

**Rule:** Positional arguments must come before keyword arguments in a function call.

```python
greet("Alice", message="Hello")   # Valid
# greet(name="Alice", "Hello")    # SyntaxError: positional argument follows keyword argument
```

---

### 3. Default Arguments

Default arguments have a **pre-assigned value** in the function definition. If the caller does not provide a value for that parameter, the default is used.

```python
def greet(name, message="Hello"):
    print(f"{message}, {name}!")

greet("Alice")
# Output: Hello, Alice!

greet("Alice", "Good evening")
# Output: Good evening, Alice!
```

**Important rules:**
- Default parameters must come **after** non-default parameters in the function definition.
- Avoid using mutable objects (like lists or dictionaries) as default values, because they are shared across calls.

```python
# Problematic mutable default
def append_item(item, lst=[]):
    lst.append(item)
    return lst

print(append_item(1))   # Output: [1]
print(append_item(2))   # Output: [1, 2]  <-- Unexpected! Same list reused

# Correct approach
def append_item(item, lst=None):
    if lst is None:
        lst = []
    lst.append(item)
    return lst
```

---

### 4. Variable-Length Positional Arguments (`*args`)

When you prefix a parameter with `*`, Python collects **all extra positional arguments** into a **tuple**. This allows the function to accept any number of positional arguments.

```python
def add_all(*args):
    print(f"Type of args: {type(args)}")  # <class 'tuple'>
    total = 0
    for num in args:
        total += num
    return total

print(add_all(1, 2, 3))
# Output:
# Type of args: <class 'tuple'>
# 6

print(add_all(10, 20, 30, 40, 50))
# Output:
# Type of args: <class 'tuple'>
# 150

print(add_all())
# Output:
# Type of args: <class 'tuple'>
# 0
```

`*args` can be combined with regular parameters:

```python
def introduce(greeting, *names):
    for name in names:
        print(f"{greeting}, {name}!")

introduce("Hello", "Alice", "Bob", "Charlie")
# Output:
# Hello, Alice!
# Hello, Bob!
# Hello, Charlie!
```

---

### 5. Variable-Length Keyword Arguments (`**kwargs`)

When you prefix a parameter with `**`, Python collects **all extra keyword arguments** into a **dictionary**. This allows the function to accept any number of keyword arguments.

```python
def display_info(**kwargs):
    print(f"Type of kwargs: {type(kwargs)}")  # <class 'dict'>
    for key, value in kwargs.items():
        print(f"{key}: {value}")

display_info(name="Alice", age=25, city="Bhaktapur")
# Output:
# Type of kwargs: <class 'dict'>
# name: Alice
# age: 25
# city: Bhaktapur
```

---

### 6. Combining All Argument Types

Python allows mixing all argument types, but they must follow a **strict order**:

```
def func(positional, default=value, *args, **kwargs):
```

```python
def demo(a, b=10, *args, **kwargs):
    print(f"a = {a}")
    print(f"b = {b}")
    print(f"args = {args}")
    print(f"kwargs = {kwargs}")

demo(1, 2, 3, 4, x=100, y=200)
# Output:
# a = 1
# b = 2
# args = (3, 4)
# kwargs = {'x': 100, 'y': 200}
```

---

### Summary Table

| Argument Type | Syntax | Description |
|---|---|---|
| Positional | `func(a, b)` | Matched by position; order matters |
| Keyword | `func(a=1, b=2)` | Matched by name; order does not matter |
| Default | `def func(a, b=10)` | Uses default value if not provided |
| Variable-Length Positional | `def func(*args)` | Collects extra positional args into a tuple |
| Variable-Length Keyword | `def func(**kwargs)` | Collects extra keyword args into a dictionary |

---

## Q2. Explain lambda expressions. How do you use lambda expressions in filter, map and reduce. Explain with example.

### What is a Lambda Expression?

A **lambda expression** (also called an **anonymous function**) is a small, one-line function defined without a name using the `lambda` keyword. It can have any number of arguments but only **one expression**, which is evaluated and returned automatically.

**Syntax:**

```python
lambda arguments: expression
```

**Key characteristics:**
- No `def` keyword or function name needed.
- Can take multiple arguments but only one expression.
- The expression is implicitly returned (no `return` keyword).
- Commonly used for short, throwaway functions passed as arguments to higher-order functions like `map()`, `filter()`, and `reduce()`.

```python
# Regular function
def square(x):
    return x ** 2

# Equivalent lambda
square_lambda = lambda x: x ** 2

print(square(5))         # Output: 25
print(square_lambda(5))  # Output: 25

# Lambda with multiple arguments
add = lambda a, b: a + b
print(add(3, 7))         # Output: 10
```

---

### 1. Lambda with `filter()`

`filter(function, iterable)` applies the function to each element of the iterable and **returns only those elements for which the function returns `True`**.

```python
# Filter even numbers from a list
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print(even_numbers)
# Output: [2, 4, 6, 8, 10]

# Filter names that start with 'A'
names = ["Alice", "Bob", "Ava", "Charlie", "Arun"]
a_names = list(filter(lambda name: name.startswith('A'), names))
print(a_names)
# Output: ['Alice', 'Ava', 'Arun']

# Filter students with marks above 60
marks = [45, 78, 56, 89, 34, 92, 61]
passed = list(filter(lambda m: m > 60, marks))
print(passed)
# Output: [78, 89, 92, 61]
```

**How it works:**
- `filter()` passes each element to the lambda.
- If the lambda returns `True`, the element is included in the result.
- If the lambda returns `False`, the element is excluded.

---

### 2. Lambda with `map()`

`map(function, iterable)` applies the function to **every element** of the iterable and returns a new iterable with the transformed values.

```python
# Square every number
numbers = [1, 2, 3, 4, 5]

squared = list(map(lambda x: x ** 2, numbers))
print(squared)
# Output: [1, 4, 9, 16, 25]

# Convert temperatures from Celsius to Fahrenheit
celsius = [0, 20, 37, 100]
fahrenheit = list(map(lambda c: (c * 9/5) + 32, celsius))
print(fahrenheit)
# Output: [32.0, 68.0, 98.6, 212.0]

# Convert list of names to uppercase
names = ["alice", "bob", "charlie"]
upper_names = list(map(lambda name: name.upper(), names))
print(upper_names)
# Output: ['ALICE', 'BOB', 'CHARLIE']

# map() with multiple iterables
a = [1, 2, 3]
b = [10, 20, 30]
result = list(map(lambda x, y: x + y, a, b))
print(result)
# Output: [11, 22, 33]
```

**How it works:**
- `map()` passes each element to the lambda.
- The lambda's return value becomes the corresponding element in the output.
- Unlike `filter()`, `map()` always returns the same number of elements.

---

### 3. Lambda with `reduce()`

`reduce(function, iterable)` applies the function **cumulatively** to the elements of the iterable, reducing the entire iterable to a **single value**. It is available in the `functools` module.

```python
from functools import reduce

# Sum of all numbers
numbers = [1, 2, 3, 4, 5]
total = reduce(lambda a, b: a + b, numbers)
print(total)
# Output: 15
# Step-by-step: ((((1+2)+3)+4)+5) = 15

# Product of all numbers
product = reduce(lambda a, b: a * b, numbers)
print(product)
# Output: 120
# Step-by-step: ((((1*2)*3)*4)*5) = 120

# Find maximum value
maximum = reduce(lambda a, b: a if a > b else b, numbers)
print(maximum)
# Output: 5

# Concatenate strings
words = ["Advanced", "Python", "Programming"]
sentence = reduce(lambda a, b: a + " " + b, words)
print(sentence)
# Output: Advanced Python Programming

# reduce() with an initial value
total_with_init = reduce(lambda a, b: a + b, numbers, 100)
print(total_with_init)
# Output: 115  (100 + 1 + 2 + 3 + 4 + 5)
```

**How it works:**
1. Takes the first two elements, applies the function, gets a result.
2. Takes that result and the next element, applies the function again.
3. Continues until all elements are processed.
4. Returns the final accumulated value.

---

### Comparison Table

| Function | Purpose | Input | Output |
|---|---|---|---|
| `filter()` | Select elements that satisfy a condition | Iterable of n elements | Iterable of <= n elements |
| `map()` | Transform every element | Iterable of n elements | Iterable of exactly n elements |
| `reduce()` | Accumulate all elements into one value | Iterable of n elements | Single value |

---

### Combined Example

```python
from functools import reduce

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Step 1: Filter even numbers
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)       # Output: [2, 4, 6, 8, 10]

# Step 2: Square the even numbers
squared = list(map(lambda x: x ** 2, evens))
print(squared)     # Output: [4, 16, 36, 64, 100]

# Step 3: Sum of squared even numbers
total = reduce(lambda a, b: a + b, squared)
print(total)       # Output: 220
```

---

## Q3. What are decorators and generators in python. Explain with example.

### Part A: Decorators

A **decorator** is a design pattern in Python that allows you to **modify or extend the behavior of a function or method without changing its source code**. Decorators are higher-order functions -- they take a function as input, add some functionality, and return a modified function.

**Core concept:** In Python, functions are **first-class objects** -- they can be passed as arguments, returned from other functions, and assigned to variables.

---

#### Basic Decorator Syntax

```python
# Without @ syntax
def my_decorator(func):
    def wrapper():
        print("Something before the function.")
        func()
        print("Something after the function.")
    return wrapper

def say_hello():
    print("Hello!")

# Manually decorating
say_hello = my_decorator(say_hello)
say_hello()
# Output:
# Something before the function.
# Hello!
# Something after the function.
```

```python
# With @ syntax (syntactic sugar) -- equivalent to above
def my_decorator(func):
    def wrapper():
        print("Something before the function.")
        func()
        print("Something after the function.")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
# Output:
# Something before the function.
# Hello!
# Something after the function.
```

---

#### Decorator with Arguments

When the original function accepts arguments, the wrapper must accept and forward them using `*args` and `**kwargs`.

```python
def log_function_call(func):
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@log_function_call
def add(a, b):
    return a + b

result = add(3, 5)
# Output:
# Calling add with args=(3, 5), kwargs={}
# add returned 8

print(result)
# Output: 8
```

---

#### Practical Example: Execution Timer

```python
import time

def timer(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    print("Done!")

slow_function()
# Output:
# Done!
# slow_function took 1.0012 seconds
```

---

#### Chaining (Stacking) Decorators

Multiple decorators can be applied to a single function. They are applied **bottom-up** (closest to the function first).

```python
def bold(func):
    def wrapper(*args, **kwargs):
        return "<b>" + func(*args, **kwargs) + "</b>"
    return wrapper

def italic(func):
    def wrapper(*args, **kwargs):
        return "<i>" + func(*args, **kwargs) + "</i>"
    return wrapper

@bold
@italic
def greet(name):
    return f"Hello, {name}"

print(greet("Alice"))
# Output: <b><i>Hello, Alice</i></b>
# italic is applied first, then bold wraps around it
```

---

### Part B: Generators

A **generator** is a special type of iterator that generates values **lazily** (one at a time, on demand) instead of storing them all in memory at once. Generators are defined using the `yield` keyword instead of `return`.

**Key differences from regular functions:**
- A regular function computes and returns a value, then **forgets its state**.
- A generator function **pauses** at each `yield`, **remembers its state**, and **resumes** from where it left off when `next()` is called.

---

#### Generator Function (using `yield`)

```python
def count_up_to(n):
    i = 1
    while i <= n:
        yield i    # Pause and produce a value
        i += 1     # Resume here on next call

# Using the generator
gen = count_up_to(5)

print(next(gen))  # Output: 1
print(next(gen))  # Output: 2
print(next(gen))  # Output: 3

# Iterate over remaining values
for num in gen:
    print(num)
# Output:
# 4
# 5
```

---

#### Generator for Fibonacci Sequence

```python
def fibonacci(limit):
    a, b = 0, 1
    while a < limit:
        yield a
        a, b = b, a + b

# Using in a for loop
for num in fibonacci(50):
    print(num, end=" ")
# Output: 0 1 1 2 3 5 8 13 21 34

# Converting to list
fib_list = list(fibonacci(100))
print(fib_list)
# Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
```

---

#### Generator Expression

Similar to list comprehensions but uses **parentheses** instead of brackets. They produce values lazily.

```python
# List comprehension -- creates entire list in memory
squares_list = [x ** 2 for x in range(1000000)]

# Generator expression -- produces values one at a time
squares_gen = (x ** 2 for x in range(1000000))

print(type(squares_list))  # <class 'list'>
print(type(squares_gen))   # <class 'generator'>

# Sum using generator expression (memory efficient)
total = sum(x ** 2 for x in range(1, 11))
print(total)
# Output: 385
```

---

#### Memory Efficiency of Generators

```python
import sys

# List stores all values in memory
big_list = [x for x in range(1000000)]
print(sys.getsizeof(big_list))
# Output: ~8448728 bytes (about 8 MB)

# Generator stores only the logic, not the values
big_gen = (x for x in range(1000000))
print(sys.getsizeof(big_gen))
# Output: ~200 bytes (negligible)
```

---

#### Comparison: Decorators vs Generators

| Feature | Decorator | Generator |
|---|---|---|
| Purpose | Modify/extend function behavior | Produce a sequence of values lazily |
| Keyword | Uses `def` and nested functions | Uses `yield` keyword |
| Returns | A modified function | An iterator object |
| Use case | Logging, timing, access control, caching | Large data streams, infinite sequences |
| Memory | No special memory benefit | Highly memory-efficient |

---

## Q4. Explain exception handling in python with try, except and finally. Also show customized exceptions in python.

### What is Exception Handling?

An **exception** is an error that occurs during the execution of a program. If not handled, exceptions cause the program to crash. Python provides a structured mechanism using `try`, `except`, `else`, and `finally` blocks to gracefully handle runtime errors.

---

### The try/except/else/finally Flow

```
try:
    # Code that might raise an exception
except ExceptionType:
    # Code that runs if the specified exception occurs
else:
    # Code that runs if NO exception occurred (optional)
finally:
    # Code that ALWAYS runs, whether exception occurred or not (optional)
```

**Execution flow:**

```
Start
  |
  v
[try block]
  |
  +--(exception occurs)--> [except block] --> [finally block] --> Continue
  |
  +--(no exception)------> [else block] ----> [finally block] --> Continue
```

---

### Basic try/except

```python
try:
    num = int(input("Enter a number: "))  # User enters "abc"
    print(f"You entered: {num}")
except ValueError:
    print("Invalid input! Please enter a valid integer.")

# Output (if user enters "abc"):
# Invalid input! Please enter a valid integer.
```

---

### Multiple except Blocks

You can catch different exception types with separate `except` blocks.

```python
def divide(a, b):
    try:
        result = a / b
        print(f"Result: {result}")
    except ZeroDivisionError:
        print("Error: Cannot divide by zero!")
    except TypeError:
        print("Error: Both arguments must be numbers!")

divide(10, 2)      # Output: Result: 5.0
divide(10, 0)      # Output: Error: Cannot divide by zero!
divide(10, "abc")  # Output: Error: Both arguments must be numbers!
```

---

### Catching Multiple Exceptions in One Block

```python
try:
    value = int("abc")
except (ValueError, TypeError) as e:
    print(f"Error occurred: {e}")
# Output: Error occurred: invalid literal for int() with base 10: 'abc'
```

---

### The else Block

The `else` block executes **only when no exception occurs** in the `try` block. It is useful for code that should run only on success.

```python
try:
    num = int("42")
except ValueError:
    print("Conversion failed!")
else:
    print(f"Conversion successful! Number is {num}")

# Output: Conversion successful! Number is 42
```

---

### The finally Block

The `finally` block **always executes**, regardless of whether an exception occurred or not. It is commonly used for cleanup operations like closing files or database connections.

```python
def read_file(filename):
    f = None
    try:
        f = open(filename, 'r')
        content = f.read()
        print(content)
    except FileNotFoundError:
        print(f"Error: File '{filename}' not found!")
    finally:
        if f:
            f.close()
            print("File closed.")
        print("finally block always executes.")

read_file("nonexistent.txt")
# Output:
# Error: File 'nonexistent.txt' not found!
# finally block always executes.
```

---

### Complete try/except/else/finally Example

```python
def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Error: Division by zero!")
        return None
    except TypeError:
        print("Error: Invalid operand types!")
        return None
    else:
        print(f"Division successful: {a} / {b} = {result}")
        return result
    finally:
        print("Operation completed (finally block).\n")

safe_divide(10, 3)
# Output:
# Division successful: 10 / 3 = 3.3333333333333335
# Operation completed (finally block).

safe_divide(10, 0)
# Output:
# Error: Division by zero!
# Operation completed (finally block).

safe_divide(10, "a")
# Output:
# Error: Invalid operand types!
# Operation completed (finally block).
```

---

### Raising Exceptions Manually

You can raise exceptions explicitly using the `raise` keyword.

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative!")
    if age > 150:
        raise ValueError("Age seems unrealistic!")
    print(f"Age set to {age}")

try:
    set_age(-5)
except ValueError as e:
    print(f"Caught: {e}")
# Output: Caught: Age cannot be negative!
```

---

### Custom (User-Defined) Exceptions

Custom exceptions are created by inheriting from Python's built-in `Exception` class (or any subclass of it). This allows you to define application-specific error types with meaningful names and messages.

```python
# Define custom exception classes
class InsufficientFundsError(Exception):
    """Raised when a withdrawal exceeds the available balance."""
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        self.deficit = amount - balance
        super().__init__(
            f"Cannot withdraw Rs.{amount}. "
            f"Balance is Rs.{balance}. "
            f"Deficit: Rs.{self.deficit}"
        )

class NegativeAmountError(Exception):
    """Raised when a negative amount is used in a transaction."""
    def __init__(self, amount):
        self.amount = amount
        super().__init__(f"Amount cannot be negative: Rs.{amount}")

# Use the custom exceptions
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount < 0:
            raise NegativeAmountError(amount)
        if amount > self.balance:
            raise InsufficientFundsError(self.balance, amount)
        self.balance -= amount
        print(f"Withdrawn Rs.{amount}. Remaining balance: Rs.{self.balance}")

# Testing
account = BankAccount("Ram", 1000)

try:
    account.withdraw(500)
except (InsufficientFundsError, NegativeAmountError) as e:
    print(f"Transaction failed: {e}")
# Output: Withdrawn Rs.500. Remaining balance: Rs.500

try:
    account.withdraw(800)
except (InsufficientFundsError, NegativeAmountError) as e:
    print(f"Transaction failed: {e}")
# Output: Transaction failed: Cannot withdraw Rs.800. Balance is Rs.500. Deficit: Rs.300

try:
    account.withdraw(-100)
except (InsufficientFundsError, NegativeAmountError) as e:
    print(f"Transaction failed: {e}")
# Output: Transaction failed: Amount cannot be negative: Rs.-100
```

---

### Hierarchy of Custom Exceptions

For larger applications, you can create an exception hierarchy:

```python
class ApplicationError(Exception):
    """Base exception for the application."""
    pass

class DatabaseError(ApplicationError):
    """Raised for database-related errors."""
    pass

class ValidationError(ApplicationError):
    """Raised for input validation errors."""
    pass

class AuthenticationError(ApplicationError):
    """Raised for authentication failures."""
    pass

# Catching at different levels
try:
    raise DatabaseError("Connection timeout")
except ApplicationError as e:
    print(f"Application error: {e}")
# Output: Application error: Connection timeout
# (DatabaseError is caught because it inherits from ApplicationError)
```

---

## Q5. Explain python logging with different types of logging levels. Also write a program to write exception information to the log file.

### What is Logging?

**Logging** is the process of recording events, errors, and informational messages during program execution. Python provides a built-in `logging` module that offers a flexible framework for emitting log messages from Python programs.

**Why logging instead of `print()`?**
- Logging can be directed to files, console, network, or other destinations.
- Log messages have **severity levels** for filtering.
- Logging can be configured without modifying source code.
- Log messages include timestamps, source information, and other metadata.
- Logging can be enabled/disabled globally without removing statements.

---

### Logging Levels

Python's logging module defines five standard severity levels, in increasing order of severity:

| Level | Numeric Value | Purpose | When to Use |
|---|---|---|---|
| `DEBUG` | 10 | Detailed diagnostic information | During development/debugging |
| `INFO` | 20 | Confirmation that things are working | General operational messages |
| `WARNING` | 30 | Something unexpected happened but program still works | Potential issues, default level |
| `ERROR` | 40 | A serious problem; some functionality failed | Errors that need attention |
| `CRITICAL` | 50 | A very serious error; program may crash | Fatal errors |

The default logging level is `WARNING`, meaning only WARNING, ERROR, and CRITICAL messages are displayed by default.

---

### Basic Logging Usage

```python
import logging

# Default behavior -- only WARNING and above are shown
logging.debug("This is a debug message")       # Not displayed
logging.info("This is an info message")         # Not displayed
logging.warning("This is a warning message")    # Displayed
logging.error("This is an error message")       # Displayed
logging.critical("This is a critical message")  # Displayed

# Output:
# WARNING:root:This is a warning message
# ERROR:root:This is an error message
# CRITICAL:root:This is a critical message
```

---

### Configuring Logging with `basicConfig()`

`basicConfig()` configures the root logger with a specified level, format, and output destination.

```python
import logging

logging.basicConfig(
    level=logging.DEBUG,    # Set minimum level to DEBUG (show all messages)
    format='%(asctime)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)

logging.debug("Debug message")
logging.info("Info message")
logging.warning("Warning message")
logging.error("Error message")
logging.critical("Critical message")

# Output:
# 2026-03-28 10:30:00 - DEBUG - Debug message
# 2026-03-28 10:30:00 - INFO - Info message
# 2026-03-28 10:30:00 - WARNING - Warning message
# 2026-03-28 10:30:00 - ERROR - Error message
# 2026-03-28 10:30:00 - CRITICAL - Critical message
```

**Common format placeholders:**

| Placeholder | Description |
|---|---|
| `%(asctime)s` | Timestamp of the log message |
| `%(levelname)s` | Severity level name (DEBUG, INFO, etc.) |
| `%(message)s` | The actual log message |
| `%(name)s` | Logger name (default: root) |
| `%(filename)s` | Name of the source file |
| `%(lineno)d` | Line number where the log call was made |
| `%(funcName)s` | Name of the function containing the log call |

---

### Logging to a File

```python
import logging

logging.basicConfig(
    filename='app.log',           # Write to file instead of console
    filemode='w',                 # 'w' = overwrite, 'a' = append (default)
    level=logging.DEBUG,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

logging.info("Application started")
logging.warning("Low disk space")
logging.error("Failed to connect to database")

# Contents of app.log:
# 2026-03-28 10:30:00,123 - root - INFO - Application started
# 2026-03-28 10:30:00,124 - root - WARNING - Low disk space
# 2026-03-28 10:30:00,124 - root - ERROR - Failed to connect to database
```

---

### Using FileHandler for More Control

```python
import logging

# Create a custom logger
logger = logging.getLogger('my_app')
logger.setLevel(logging.DEBUG)

# Create a file handler
file_handler = logging.FileHandler('my_app.log')
file_handler.setLevel(logging.WARNING)  # Only WARNING+ goes to file

# Create a console handler
console_handler = logging.StreamHandler()
console_handler.setLevel(logging.DEBUG)  # All levels go to console

# Create formatter and attach to handlers
formatter = logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
file_handler.setFormatter(formatter)
console_handler.setFormatter(formatter)

# Add handlers to the logger
logger.addHandler(file_handler)
logger.addHandler(console_handler)

# Test
logger.debug("This goes to console only")
logger.warning("This goes to both console and file")
logger.error("This also goes to both")
```

---

### Program: Writing Exception Information to a Log File

```python
import logging

# Configure logging to write to a file
logging.basicConfig(
    filename='exception_log.log',
    filemode='w',
    level=logging.DEBUG,
    format='%(asctime)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)

logger = logging.getLogger(__name__)

def divide(a, b):
    """Divides two numbers with exception logging."""
    try:
        logger.info(f"Attempting to divide {a} by {b}")
        result = a / b
        logger.info(f"Division successful: {a} / {b} = {result}")
        return result
    except ZeroDivisionError:
        logger.exception("ZeroDivisionError occurred!")  # Logs traceback automatically
        return None
    except TypeError:
        logger.exception("TypeError occurred!")
        return None

def read_file(filename):
    """Reads a file with exception logging."""
    try:
        logger.info(f"Attempting to read file: {filename}")
        with open(filename, 'r') as f:
            content = f.read()
        logger.info(f"File read successfully: {filename}")
        return content
    except FileNotFoundError:
        logger.exception(f"File not found: {filename}")
        return None

def parse_number(text):
    """Parses a string to integer with exception logging."""
    try:
        logger.info(f"Attempting to parse '{text}' to integer")
        num = int(text)
        logger.info(f"Parsed successfully: {num}")
        return num
    except ValueError:
        logger.exception(f"Failed to parse '{text}' to integer")
        return None

# Main program
if __name__ == "__main__":
    logger.info("=" * 50)
    logger.info("Program started")
    logger.info("=" * 50)

    # Test 1: Successful division
    divide(10, 3)

    # Test 2: Division by zero
    divide(10, 0)

    # Test 3: Type error in division
    divide(10, "abc")

    # Test 4: File not found
    read_file("nonexistent_file.txt")

    # Test 5: Invalid number parsing
    parse_number("hello")

    # Test 6: Successful parsing
    parse_number("42")

    logger.info("Program completed")
```

**Contents of `exception_log.log` after running:**

```
2026-03-28 10:30:00 - INFO - ==================================================
2026-03-28 10:30:00 - INFO - Program started
2026-03-28 10:30:00 - INFO - ==================================================
2026-03-28 10:30:00 - INFO - Attempting to divide 10 by 3
2026-03-28 10:30:00 - INFO - Division successful: 10 / 3 = 3.3333333333333335
2026-03-28 10:30:00 - INFO - Attempting to divide 10 by 0
2026-03-28 10:30:00 - ERROR - ZeroDivisionError occurred!
Traceback (most recent call last):
  File "program.py", line 14, in divide
    result = a / b
ZeroDivisionError: division by zero
2026-03-28 10:30:00 - INFO - Attempting to divide 10 by abc
2026-03-28 10:30:00 - ERROR - TypeError occurred!
Traceback (most recent call last):
  File "program.py", line 14, in divide
    result = a / b
TypeError: unsupported operand type(s) for /: 'int' and 'str'
2026-03-28 10:30:00 - INFO - Attempting to read file: nonexistent_file.txt
2026-03-28 10:30:00 - ERROR - File not found: nonexistent_file.txt
Traceback (most recent call last):
  File "program.py", line 25, in read_file
    with open(filename, 'r') as f:
FileNotFoundError: [Errno 2] No such file or directory: 'nonexistent_file.txt'
2026-03-28 10:30:00 - INFO - Attempting to parse 'hello' to integer
2026-03-28 10:30:00 - ERROR - Failed to parse 'hello' to integer
Traceback (most recent call last):
  File "program.py", line 35, in parse_number
    num = int(text)
ValueError: invalid literal for int() with base 10: 'hello'
2026-03-28 10:30:00 - INFO - Attempting to parse '42' to integer
2026-03-28 10:30:00 - INFO - Parsed successfully: 42
2026-03-28 10:30:00 - INFO - Program completed
```

**Key point:** `logger.exception()` automatically includes the full traceback of the current exception in the log, which is extremely valuable for debugging.

---

## Q6. Why do you need Assertion in python. Differentiate between exception handling and assertions.

### What is an Assertion?

An **assertion** is a debugging statement that tests a condition. If the condition is `True`, the program continues normally. If the condition is `False`, the program raises an `AssertionError` exception.

**Syntax:**

```python
assert condition, "optional error message"
```

This is equivalent to:

```python
if not condition:
    raise AssertionError("optional error message")
```

---

### Why Do We Need Assertions?

1. **Debugging tool:** Assertions help catch bugs early during development by verifying assumptions.
2. **Documentation:** They serve as executable documentation of what the programmer believes must be true at a particular point.
3. **Invariant checking:** They verify that internal conditions (invariants) hold true.
4. **Fail-fast approach:** They cause the program to fail immediately with a clear message when something unexpected happens, instead of propagating bad data.

---

### Examples of Assertions

```python
# 1. Checking function preconditions
def calculate_average(numbers):
    assert len(numbers) > 0, "List must not be empty"
    return sum(numbers) / len(numbers)

print(calculate_average([10, 20, 30]))
# Output: 20.0

# calculate_average([])
# AssertionError: List must not be empty

# 2. Checking variable types
def process_age(age):
    assert isinstance(age, int), f"Age must be an integer, got {type(age)}"
    assert 0 <= age <= 150, f"Age must be between 0 and 150, got {age}"
    print(f"Processing age: {age}")

process_age(25)
# Output: Processing age: 25

# process_age(-5)
# AssertionError: Age must be between 0 and 150, got -5

# 3. Checking postconditions (results)
def factorial(n):
    assert n >= 0, "n must be non-negative"
    if n == 0 or n == 1:
        return 1
    result = n * factorial(n - 1)
    assert result > 0, "Factorial result must be positive"
    return result

print(factorial(5))
# Output: 120

# 4. Checking internal state
def withdraw(balance, amount):
    assert balance >= 0, "Balance should never be negative before withdrawal"
    assert amount > 0, "Withdrawal amount must be positive"
    new_balance = balance - amount
    assert new_balance >= 0, "Insufficient funds"
    return new_balance
```

---

### Important Notes About Assertions

- Assertions can be **globally disabled** by running Python with the `-O` (optimize) flag: `python -O script.py`. When disabled, all `assert` statements are ignored.
- Because assertions can be disabled, they should **never** be used for:
  - Validating user input
  - Enforcing security checks
  - Handling runtime errors in production
- Assertions are meant for **development-time checks** only.

---

### Difference Between Exception Handling and Assertions

| Feature | Exception Handling | Assertions |
|---|---|---|
| **Purpose** | Handle expected runtime errors gracefully | Catch programming errors and bugs during development |
| **When to use** | For errors that can occur in normal execution (file not found, network failure, invalid user input) | For conditions that should never be False if the code is correct |
| **Can be disabled?** | No, always active | Yes, disabled with `python -O` flag |
| **Syntax** | `try/except/finally` blocks | `assert condition, message` |
| **Error type** | Catches specific exception classes (`ValueError`, `TypeError`, etc.) | Always raises `AssertionError` |
| **Use in production** | Yes, essential for robust programs | No, should not be relied upon in production |
| **Handles user input?** | Yes, primary use case | No, never use for user input validation |
| **Recovery** | Program can recover and continue | Program typically terminates |
| **Example** | `try: int(user_input) except ValueError: ...` | `assert len(data) > 0, "Data must not be empty"` |

---

### When to Use Which?

```python
# USE EXCEPTION HANDLING for external/user errors
def get_user_age():
    try:
        age = int(input("Enter your age: "))
        if age < 0 or age > 150:
            raise ValueError("Age out of valid range")
        return age
    except ValueError as e:
        print(f"Invalid input: {e}")
        return None

# USE ASSERTIONS for internal programmer errors
def _calculate_discount(price, discount_percent):
    # These are internal checks -- if they fail, it is a bug in OUR code
    assert isinstance(price, (int, float)), "Bug: price must be numeric"
    assert 0 <= discount_percent <= 100, "Bug: discount must be 0-100"

    discounted = price * (1 - discount_percent / 100)

    # Postcondition: discounted price should not exceed original
    assert discounted <= price, "Bug: discounted price exceeds original"
    return discounted
```

---

## Q7. Why do you need __super__ function in python ? Explain with example.

### What is the `super()` Function?

The `super()` function returns a **proxy object** that allows you to call methods of a **parent (super) class** from within a child class. It is most commonly used to call the parent class's `__init__()` method, but it can be used to call any parent method.

**Note:** The question mentions `__super__`, but the correct Python construct is the built-in `super()` function.

---

### Why Do We Need `super()`?

1. **Avoid code duplication:** Instead of rewriting parent class initialization logic, `super()` lets you reuse it.
2. **Proper initialization:** Ensures the parent class is properly initialized before the child adds its own attributes.
3. **Support for multiple inheritance:** `super()` follows the **Method Resolution Order (MRO)**, ensuring each class in the hierarchy is initialized exactly once.
4. **Maintainability:** If the parent class name changes, you do not need to update every child class (unlike calling `ParentClass.__init__()` directly).

---

### Basic Usage: Calling Parent `__init__()`

```python
# Without super() -- hardcoding parent class name
class Animal:
    def __init__(self, name, species):
        self.name = name
        self.species = species
        print(f"Animal created: {self.name} ({self.species})")

class Dog(Animal):
    def __init__(self, name, breed):
        Animal.__init__(self, name, "Dog")  # Hardcoded parent class name
        self.breed = breed
        print(f"Dog breed: {self.breed}")

# With super() -- recommended approach
class Cat(Animal):
    def __init__(self, name, color):
        super().__init__(name, "Cat")  # Calls Animal.__init__() via super()
        self.color = color
        print(f"Cat color: {self.color}")

dog = Dog("Buddy", "Labrador")
# Output:
# Animal created: Buddy (Dog)
# Dog breed: Labrador

cat = Cat("Whiskers", "Orange")
# Output:
# Animal created: Whiskers (Cat)
# Cat color: Orange
```

---

### Using `super()` with Other Methods

`super()` is not limited to `__init__`. It can call any parent method.

```python
class Shape:
    def __init__(self, color):
        self.color = color

    def describe(self):
        return f"I am a {self.color} shape"

class Circle(Shape):
    def __init__(self, color, radius):
        super().__init__(color)
        self.radius = radius

    def describe(self):
        parent_description = super().describe()  # Call parent's describe()
        return f"{parent_description}. Specifically, a circle with radius {self.radius}."

c = Circle("red", 5)
print(c.describe())
# Output: I am a red shape. Specifically, a circle with radius 5.
```

---

### `super()` and Method Resolution Order (MRO)

In **multiple inheritance**, `super()` follows the **Method Resolution Order (MRO)** -- a specific order in which Python looks up methods across the class hierarchy. Python uses the **C3 Linearization** algorithm to determine MRO.

```python
class A:
    def __init__(self):
        print("A.__init__")
        super().__init__()

class B(A):
    def __init__(self):
        print("B.__init__")
        super().__init__()

class C(A):
    def __init__(self):
        print("C.__init__")
        super().__init__()

class D(B, C):
    def __init__(self):
        print("D.__init__")
        super().__init__()

# Check the MRO
print(D.__mro__)
# Output: (<class 'D'>, <class 'B'>, <class 'C'>, <class 'A'>, <class 'object'>)

d = D()
# Output:
# D.__init__
# B.__init__
# C.__init__
# A.__init__
```

**Explanation:** `super()` does not simply call the direct parent. It calls the **next class in the MRO**. So when `B.__init__` calls `super().__init__()`, it calls `C.__init__` (not `A.__init__`), because `C` comes after `B` in the MRO of `D`.

---

### The Diamond Problem

The diamond problem occurs when a class inherits from two classes that share a common ancestor. Without `super()`, the common ancestor's `__init__` might be called multiple times. `super()` with MRO solves this — but for it to work when the participating classes have **different parameter signatures**, each class must accept and forward `**kwargs`. This is called **cooperative multiple inheritance**.

```python
class Person:
    def __init__(self, name, **kwargs):
        print(f"Person.__init__({name})")
        super().__init__(**kwargs)
        self.name = name

class Student(Person):
    def __init__(self, student_id, **kwargs):
        print(f"Student.__init__({student_id})")
        super().__init__(**kwargs)
        self.student_id = student_id

class Employee(Person):
    def __init__(self, emp_id, **kwargs):
        print(f"Employee.__init__({emp_id})")
        super().__init__(**kwargs)
        self.emp_id = emp_id

class WorkingStudent(Student, Employee):
    def __init__(self, name, student_id, emp_id):
        print(f"WorkingStudent.__init__({name}, {student_id}, {emp_id})")
        # Pass every parameter as a keyword so each class along the MRO
        # picks up exactly the one it needs.
        super().__init__(name=name, student_id=student_id, emp_id=emp_id)

print(WorkingStudent.__mro__)
# (<class 'WorkingStudent'>, <class 'Student'>, <class 'Employee'>, <class 'Person'>, <class 'object'>)

ws = WorkingStudent("Alice", "S001", "E001")
# Output:
# WorkingStudent.__init__(Alice, S001, E001)
# Student.__init__(S001)
# Employee.__init__(E001)
# Person.__init__(Alice)
```

**Why `**kwargs` is required:** in `WorkingStudent`'s MRO, `Student.__init__` calls `super().__init__(...)` and ends up at `Employee.__init__` (not directly at `Person`). If `Student` only forwarded `name`, `Employee` would crash because it requires `emp_id`. Each class in the chain therefore takes only the argument it owns and passes the rest along through `**kwargs`. `Person.__init__` is still called exactly once.

---

### `super()` vs Direct Parent Call

| Feature | `super()` | `ParentClass.method()` |
|---|---|---|
| Follows MRO | Yes | No |
| Works with multiple inheritance | Correctly | May call ancestor multiple times |
| Requires parent class name | No | Yes |
| Recommended | Yes | Only in special cases |

---

## Q8. Explain different types of variables and methods in python with examples.

### Part A: Types of Variables

---

#### 1. Instance Variables

Instance variables are **unique to each object** of a class. They are defined inside the constructor (`__init__`) using `self` and each object maintains its own copy.

```python
class Student:
    def __init__(self, name, age):
        self.name = name    # Instance variable
        self.age = age      # Instance variable

s1 = Student("Alice", 20)
s2 = Student("Bob", 22)

print(s1.name, s1.age)   # Output: Alice 20
print(s2.name, s2.age)   # Output: Bob 22

# Changing one object's variable does not affect the other
s1.age = 21
print(s1.age)   # Output: 21
print(s2.age)   # Output: 22 (unchanged)
```

---

#### 2. Class Variables (Static Variables)

Class variables are **shared across all instances** of a class. They are defined inside the class body but outside any method. All objects access the same copy.

```python
class Student:
    school = "Khwopa College of Engineering"  # Class variable
    student_count = 0                          # Class variable

    def __init__(self, name):
        self.name = name              # Instance variable
        Student.student_count += 1    # Modify class variable

s1 = Student("Alice")
s2 = Student("Bob")
s3 = Student("Charlie")

print(Student.student_count)    # Output: 3
print(s1.school)                # Output: Khwopa College of Engineering
print(s2.school)                # Output: Khwopa College of Engineering

# Changing class variable affects all instances
Student.school = "IOE TU"
print(s1.school)    # Output: IOE TU
print(s2.school)    # Output: IOE TU
```

---

#### 3. Local Variables

Local variables are defined **inside a method** and exist only during that method's execution. They cannot be accessed outside the method.

```python
class Calculator:
    def add(self, a, b):
        result = a + b    # 'result' is a local variable
        return result

calc = Calculator()
print(calc.add(3, 5))   # Output: 8
# print(result)          # NameError: name 'result' is not defined
```

---

#### Comparison of Variable Types

| Feature | Instance Variable | Class Variable | Local Variable |
|---|---|---|---|
| Defined in | `__init__` using `self` | Class body (outside methods) | Inside a method |
| Belongs to | Individual object | Class (shared by all objects) | Method only |
| Accessed via | `self.var` or `obj.var` | `ClassName.var` or `obj.var` | Variable name directly |
| Lifetime | As long as the object exists | As long as the class exists | Only during method execution |
| Shared? | No, unique per object | Yes, shared across all objects | No, exists only in method scope |

---

### Part B: Types of Methods

---

#### 1. Instance Methods

Instance methods are the most common type. They take `self` as the first parameter and can access/modify **instance variables** and **class variables**.

```python
class Circle:
    pi = 3.14159    # Class variable

    def __init__(self, radius):
        self.radius = radius    # Instance variable

    def area(self):    # Instance method
        return Circle.pi * self.radius ** 2

    def circumference(self):    # Instance method
        return 2 * Circle.pi * self.radius

c = Circle(5)
print(f"Area: {c.area()}")              # Output: Area: 78.53975
print(f"Circumference: {c.circumference()}")  # Output: Circumference: 31.4159
```

---

#### 2. Class Methods (`@classmethod`)

Class methods take `cls` (the class itself) as the first parameter instead of `self`. They can access/modify **class variables** but cannot access instance variables. Defined using the `@classmethod` decorator.

```python
class Employee:
    company = "Tech Corp"    # Class variable
    emp_count = 0

    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
        Employee.emp_count += 1

    @classmethod
    def get_company(cls):
        return cls.company

    @classmethod
    def get_emp_count(cls):
        return cls.emp_count

    @classmethod
    def change_company(cls, new_name):
        cls.company = new_name

    # Class method as alternative constructor
    @classmethod
    def from_string(cls, emp_string):
        name, salary = emp_string.split('-')
        return cls(name, int(salary))

e1 = Employee("Alice", 50000)
e2 = Employee.from_string("Bob-60000")    # Using class method as factory

print(Employee.get_company())     # Output: Tech Corp
print(Employee.get_emp_count())   # Output: 2

Employee.change_company("New Tech Corp")
print(e1.get_company())           # Output: New Tech Corp
```

---

#### 3. Static Methods (`@staticmethod`)

Static methods do not take `self` or `cls` as a parameter. They behave like regular functions but logically belong to the class. They **cannot** access or modify instance or class variables.

```python
class MathUtils:
    @staticmethod
    def add(a, b):
        return a + b

    @staticmethod
    def is_even(n):
        return n % 2 == 0

    @staticmethod
    def factorial(n):
        if n == 0 or n == 1:
            return 1
        result = 1
        for i in range(2, n + 1):
            result *= i
        return result

# Can be called without creating an object
print(MathUtils.add(3, 5))        # Output: 8
print(MathUtils.is_even(4))       # Output: True
print(MathUtils.factorial(5))     # Output: 120

# Can also be called on an instance
m = MathUtils()
print(m.add(10, 20))              # Output: 30
```

---

#### Comparison of Method Types

| Feature | Instance Method | Class Method | Static Method |
|---|---|---|---|
| Decorator | None | `@classmethod` | `@staticmethod` |
| First parameter | `self` (instance) | `cls` (class) | None |
| Can access instance variables? | Yes | No | No |
| Can access class variables? | Yes | Yes | No (unless via class name) |
| Can modify instance state? | Yes | No | No |
| Can modify class state? | Yes | Yes | No |
| Called on | Instance or class | Class or instance | Class or instance |
| Use case | Operations on object data | Factory methods, class-level operations | Utility functions related to class |

---

### Complete Example Using All Types

```python
class BankAccount:
    # Class variable
    bank_name = "Nepal Bank Ltd"
    total_accounts = 0
    interest_rate = 0.05

    def __init__(self, owner, balance=0):
        # Instance variables
        self.owner = owner
        self.balance = balance
        BankAccount.total_accounts += 1

    # Instance method
    def deposit(self, amount):
        self.balance += amount
        print(f"Deposited Rs.{amount}. New balance: Rs.{self.balance}")

    # Instance method
    def get_balance(self):
        return self.balance

    # Class method
    @classmethod
    def set_interest_rate(cls, rate):
        cls.interest_rate = rate
        print(f"Interest rate updated to {rate * 100}%")

    # Class method as alternative constructor
    @classmethod
    def from_dict(cls, data):
        return cls(data['owner'], data.get('balance', 0))

    # Static method
    @staticmethod
    def validate_amount(amount):
        return isinstance(amount, (int, float)) and amount > 0

# Usage
acc = BankAccount("Ram", 1000)
acc.deposit(500)                              # Output: Deposited Rs.500. New balance: Rs.1500

BankAccount.set_interest_rate(0.08)           # Output: Interest rate updated to 8.0%

print(BankAccount.validate_amount(100))       # Output: True
print(BankAccount.validate_amount(-50))       # Output: False

acc2 = BankAccount.from_dict({'owner': 'Sita', 'balance': 2000})
print(f"{acc2.owner}: Rs.{acc2.balance}")     # Output: Sita: Rs.2000
print(f"Total accounts: {BankAccount.total_accounts}")  # Output: Total accounts: 2
```

---

## Q9. Differentiate between IS-A relationship and HAS-A relationship in python with example.

### What are IS-A and HAS-A Relationships?

In Object-Oriented Programming, classes can relate to each other in two primary ways:

- **IS-A relationship (Inheritance):** A child class "is a" type of the parent class. It inherits properties and behaviors.
- **HAS-A relationship (Composition/Aggregation):** A class "has a" reference to another class as one of its attributes. It uses another object as part of its structure.

---

### IS-A Relationship (Inheritance)

In an IS-A relationship, a class **inherits** from another class, gaining all its attributes and methods. The child class "is a" specialized version of the parent.

```python
# IS-A: A Dog IS-A Animal
class Animal:
    def __init__(self, name, species):
        self.name = name
        self.species = species

    def speak(self):
        return f"{self.name} makes a sound"

    def info(self):
        return f"{self.name} is a {self.species}"

class Dog(Animal):    # Dog IS-A Animal
    def __init__(self, name, breed):
        super().__init__(name, "Dog")
        self.breed = breed

    def speak(self):    # Override parent method
        return f"{self.name} barks: Woof!"

    def fetch(self):    # New method specific to Dog
        return f"{self.name} fetches the ball!"

class Cat(Animal):    # Cat IS-A Animal
    def __init__(self, name, color):
        super().__init__(name, "Cat")
        self.color = color

    def speak(self):
        return f"{self.name} meows: Meow!"

# Usage
dog = Dog("Buddy", "Labrador")
cat = Cat("Whiskers", "Orange")

print(dog.info())      # Output: Buddy is a Dog       (inherited method)
print(dog.speak())     # Output: Buddy barks: Woof!   (overridden method)
print(dog.fetch())     # Output: Buddy fetches the ball!

print(cat.info())      # Output: Whiskers is a Cat
print(cat.speak())     # Output: Whiskers meows: Meow!

# IS-A verification
print(isinstance(dog, Animal))   # Output: True  (Dog IS-A Animal)
print(isinstance(cat, Animal))   # Output: True  (Cat IS-A Animal)
print(isinstance(dog, Dog))      # Output: True
print(isinstance(dog, Cat))      # Output: False (Dog is NOT a Cat)
```

---

### HAS-A Relationship (Composition)

In a HAS-A relationship, a class **contains** an object of another class as an attribute. The container class uses the contained object but does not inherit from it.

```python
# HAS-A: A Car HAS-A Engine and HAS-A Wheels

class Engine:
    def __init__(self, horsepower, fuel_type):
        self.horsepower = horsepower
        self.fuel_type = fuel_type

    def start(self):
        return f"Engine ({self.horsepower}HP, {self.fuel_type}) started"

    def stop(self):
        return "Engine stopped"

class Wheel:
    def __init__(self, size, brand):
        self.size = size
        self.brand = brand

    def info(self):
        return f"{self.brand} {self.size}-inch wheel"

class Car:
    def __init__(self, name, engine_hp, fuel, wheel_size, wheel_brand):
        self.name = name
        self.engine = Engine(engine_hp, fuel)          # Car HAS-A Engine
        self.wheels = [Wheel(wheel_size, wheel_brand)  # Car HAS Wheels
                       for _ in range(4)]

    def start(self):
        engine_msg = self.engine.start()       # Delegates to Engine
        return f"{self.name}: {engine_msg}"

    def display_wheels(self):
        for i, wheel in enumerate(self.wheels, 1):
            print(f"  Wheel {i}: {wheel.info()}")

# Usage
car = Car("Toyota Camry", 200, "Petrol", 17, "Michelin")

print(car.start())
# Output: Toyota Camry: Engine (200HP, Petrol) started

car.display_wheels()
# Output:
#   Wheel 1: Michelin 17-inch wheel
#   Wheel 2: Michelin 17-inch wheel
#   Wheel 3: Michelin 17-inch wheel
#   Wheel 4: Michelin 17-inch wheel

# HAS-A verification
print(isinstance(car, Engine))    # Output: False (Car is NOT an Engine)
print(hasattr(car, 'engine'))     # Output: True  (Car HAS an engine attribute)
```

---

### Another Example: University System

```python
# IS-A relationship
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

class Student(Person):    # Student IS-A Person
    def __init__(self, name, age, roll_no):
        super().__init__(name, age)
        self.roll_no = roll_no

class Teacher(Person):    # Teacher IS-A Person
    def __init__(self, name, age, subject):
        super().__init__(name, age)
        self.subject = subject

# HAS-A relationship
class Department:
    def __init__(self, dept_name):
        self.dept_name = dept_name
        self.teachers = []    # Department HAS Teachers
        self.students = []    # Department HAS Students

    def add_teacher(self, teacher):
        self.teachers.append(teacher)

    def add_student(self, student):
        self.students.append(student)

    def display(self):
        print(f"\nDepartment: {self.dept_name}")
        print("Teachers:")
        for t in self.teachers:
            print(f"  - {t.name} ({t.subject})")
        print("Students:")
        for s in self.students:
            print(f"  - {s.name} (Roll: {s.roll_no})")

# Usage
dept = Department("Computer Engineering")
dept.add_teacher(Teacher("Dr. Sharma", 45, "Python"))
dept.add_teacher(Teacher("Prof. Thapa", 38, "Data Science"))
dept.add_student(Student("Ram", 20, "KCE001"))
dept.add_student(Student("Sita", 21, "KCE002"))

dept.display()
# Output:
# Department: Computer Engineering
# Teachers:
#   - Dr. Sharma (Python)
#   - Prof. Thapa (Data Science)
# Students:
#   - Ram (Roll: KCE001)
#   - Sita (Roll: KCE002)
```

---

### Comparison Table

| Feature | IS-A (Inheritance) | HAS-A (Composition) |
|---|---|---|
| **Relationship** | Parent-child (generalization-specialization) | Whole-part (container-component) |
| **Keyword** | `class Child(Parent)` | Object created as attribute inside class |
| **Example** | Dog IS-A Animal | Car HAS-A Engine |
| **Code reuse** | Inherits all methods and attributes | Uses methods of contained object via delegation |
| **Coupling** | Tightly coupled (child depends on parent structure) | Loosely coupled (can change component independently) |
| **`isinstance()` check** | `isinstance(dog, Animal)` is `True` | `isinstance(car, Engine)` is `False` |
| **Flexibility** | Less flexible (fixed hierarchy) | More flexible (can swap components) |
| **When to use** | When child is genuinely a specialized version of parent | When a class needs to use another class's functionality |

---

### General Guideline

> **"Favor composition over inheritance"** is a well-known design principle. Use IS-A only when the child truly is a more specific type of the parent. Use HAS-A when one class merely needs to use another class's capabilities.

---

## Q10. Explain different types of inheritance in python with examples.

### What is Inheritance?

**Inheritance** is an OOP mechanism that allows a new class (child/derived class) to inherit attributes and methods from an existing class (parent/base class). It promotes code reuse and establishes a natural hierarchy between classes.

Python supports five types of inheritance:

---

### 1. Single Inheritance

A child class inherits from **one parent class** only.

```
    Parent
      |
    Child
```

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(f"{self.name} is eating")

class Dog(Animal):
    def bark(self):
        print(f"{self.name} says: Woof!")

dog = Dog("Buddy")
dog.eat()     # Output: Buddy is eating     (inherited from Animal)
dog.bark()    # Output: Buddy says: Woof!   (own method)
```

---

### 2. Multiple Inheritance

A child class inherits from **two or more parent classes**.

```
  Parent1    Parent2
      \       /
       Child
```

```python
class Flyable:
    def fly(self):
        print(f"{self.name} is flying")

class Swimmable:
    def swim(self):
        print(f"{self.name} is swimming")

class Duck(Flyable, Swimmable):
    def __init__(self, name):
        self.name = name

    def quack(self):
        print(f"{self.name} says: Quack!")

duck = Duck("Donald")
duck.fly()      # Output: Donald is flying    (from Flyable)
duck.swim()     # Output: Donald is swimming  (from Swimmable)
duck.quack()    # Output: Donald says: Quack! (own method)

# MRO for multiple inheritance
print(Duck.__mro__)
# (<class 'Duck'>, <class 'Flyable'>, <class 'Swimmable'>, <class 'object'>)
```

---

### 3. Multilevel Inheritance

A class inherits from a child class, forming a **chain** of inheritance (grandparent -> parent -> child).

```
  Grandparent
      |
    Parent
      |
    Child
```

```python
class LivingBeing:
    def breathe(self):
        print(f"{self.name} is breathing")

class Animal(LivingBeing):
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(f"{self.name} is eating")

class Dog(Animal):
    def bark(self):
        print(f"{self.name} barks: Woof!")

dog = Dog("Buddy")
dog.breathe()    # Output: Buddy is breathing  (from LivingBeing -- grandparent)
dog.eat()        # Output: Buddy is eating      (from Animal -- parent)
dog.bark()       # Output: Buddy barks: Woof!   (own method)
```

---

### 4. Hierarchical Inheritance

**Multiple child classes** inherit from the **same parent class**.

```
        Parent
       /  |  \
   Child1 Child2 Child3
```

```python
class Shape:
    def __init__(self, color):
        self.color = color

    def describe(self):
        print(f"I am a {self.color} shape")

class Circle(Shape):
    def __init__(self, color, radius):
        super().__init__(color)
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

class Rectangle(Shape):
    def __init__(self, color, length, width):
        super().__init__(color)
        self.length = length
        self.width = width

    def area(self):
        return self.length * self.width

class Triangle(Shape):
    def __init__(self, color, base, height):
        super().__init__(color)
        self.base = base
        self.height = height

    def area(self):
        return 0.5 * self.base * self.height

# All three inherit from Shape
c = Circle("Red", 5)
r = Rectangle("Blue", 4, 6)
t = Triangle("Green", 3, 8)

c.describe()    # Output: I am a Red shape
r.describe()    # Output: I am a Blue shape
t.describe()    # Output: I am a Green shape

print(f"Circle area: {c.area():.2f}")       # Output: Circle area: 78.54
print(f"Rectangle area: {r.area():.2f}")    # Output: Rectangle area: 24.00
print(f"Triangle area: {t.area():.2f}")     # Output: Triangle area: 12.00
```

---

### 5. Hybrid Inheritance

**Combination of two or more types** of inheritance. It often involves both multiple and multilevel inheritance.

```
        A
       / \
      B   C
       \ /
        D
```

This is also known as the **diamond problem** structure.

```python
class Vehicle:
    def __init__(self, name, **kwargs):
        super().__init__(**kwargs)
        self.name = name
        print(f"Vehicle: {name}")

    def start(self):
        print(f"{self.name}: Vehicle started")

class ElectricVehicle(Vehicle):       # Single inheritance
    def __init__(self, battery, **kwargs):
        super().__init__(**kwargs)
        self.battery = battery
        print(f"  Battery: {battery} kWh")

    def charge(self):
        print(f"{self.name}: Charging battery ({self.battery} kWh)")

class GasVehicle(Vehicle):            # Single inheritance
    def __init__(self, fuel_tank, **kwargs):
        super().__init__(**kwargs)
        self.fuel_tank = fuel_tank
        print(f"  Fuel tank: {fuel_tank} liters")

    def refuel(self):
        print(f"{self.name}: Refueling ({self.fuel_tank} liters)")

class HybridCar(ElectricVehicle, GasVehicle):  # Multiple inheritance
    def __init__(self, name, battery, fuel_tank):
        # Cooperative super(): pass every parameter as a keyword so each class
        # along the MRO (HybridCar -> ElectricVehicle -> GasVehicle -> Vehicle)
        # binds exactly the one it owns and forwards the rest via **kwargs.
        super().__init__(name=name, battery=battery, fuel_tank=fuel_tank)

    def describe(self):
        print(f"{self.name}: Hybrid car with {self.battery}kWh battery and {self.fuel_tank}L tank")

# Check MRO
print(HybridCar.__mro__)
# (<class 'HybridCar'>, <class 'ElectricVehicle'>, <class 'GasVehicle'>, <class 'Vehicle'>, <class 'object'>)

car = HybridCar("Toyota Prius", 8.8, 43)
# Output:
# Vehicle: Toyota Prius
#   Fuel tank: 43 liters
#   Battery: 8.8 kWh

car.describe()    # Own method   -> Toyota Prius: Hybrid car with 8.8kWh battery and 43L tank
car.charge()      # From ElectricVehicle -> Toyota Prius: Charging battery (8.8 kWh)
car.refuel()      # From GasVehicle      -> Toyota Prius: Refueling (43 liters)
car.start()       # From Vehicle         -> Toyota Prius: Vehicle started
```

---

### Summary Table

| Type | Description | Structure |
|---|---|---|
| **Single** | One child, one parent | A -> B |
| **Multiple** | One child, multiple parents | A, B -> C |
| **Multilevel** | Chain of inheritance | A -> B -> C |
| **Hierarchical** | Multiple children, one parent | A -> B, A -> C, A -> D |
| **Hybrid** | Combination of above types | Diamond or complex structure |

---

## Q11. Create a class named Student with attributes such as name, age, and grade. Write a program to create multiple objects of the class and display their details using a method.

```python
class Student:
    """Class to represent a student with name, age, and grade."""

    def __init__(self, name, age, grade):
        """Constructor to initialize instance variables."""
        self.name = name        # Instance variable for student name
        self.age = age          # Instance variable for student age
        self.grade = grade      # Instance variable for student grade

    def display_details(self):
        """Instance method to display student details."""
        print(f"Name: {self.name}")
        print(f"Age: {self.age}")
        print(f"Grade: {self.grade}")
        print("-" * 30)

    def is_passed(self):
        """Instance method to check if student has passed (grade >= 'C')."""
        passing_grades = ['A+', 'A', 'B+', 'B', 'C+', 'C']
        if self.grade in passing_grades:
            print(f"{self.name} has PASSED with grade {self.grade}.")
            return True
        else:
            print(f"{self.name} has FAILED with grade {self.grade}.")
            return False

    def update_grade(self, new_grade):
        """Instance method to update the student's grade."""
        old_grade = self.grade
        self.grade = new_grade
        print(f"{self.name}'s grade updated from {old_grade} to {self.grade}.")


# Creating multiple objects of the Student class
student1 = Student("Ram Sharma", 20, "A")
student2 = Student("Sita Thapa", 21, "B+")
student3 = Student("Hari Karki", 19, "D")

# Displaying details using instance method
print("=" * 30)
print("   STUDENT DETAILS")
print("=" * 30)
student1.display_details()
student2.display_details()
student3.display_details()

# Checking pass/fail status
print("\n--- Pass/Fail Status ---")
student1.is_passed()
student2.is_passed()
student3.is_passed()

# Updating a grade
print("\n--- Grade Update ---")
student3.update_grade("B")
student3.display_details()
student3.is_passed()
```

**Output:**

```
==============================
   STUDENT DETAILS
==============================
Name: Ram Sharma
Age: 20
Grade: A
------------------------------
Name: Sita Thapa
Age: 21
Grade: B+
------------------------------
Name: Hari Karki
Age: 19
Grade: D
------------------------------

--- Pass/Fail Status ---
Ram Sharma has PASSED with grade A.
Sita Thapa has PASSED with grade B+.
Hari Karki has FAILED with grade D.

--- Grade Update ---
Hari Karki's grade updated from D to B.
Name: Hari Karki
Age: 19
Grade: B
------------------------------
Hari Karki has PASSED with grade B.
```

---

## Q12. Define a class Dog with attributes name and breed. Include a method bark() that prints a sound. Create objects of the class and demonstrate how the method works.

```python
class Dog:
    """Class to represent a Dog with name and breed."""

    def __init__(self, name, breed):
        """Constructor to initialize instance variables."""
        self.name = name      # Instance variable for dog's name
        self.breed = breed    # Instance variable for dog's breed

    def bark(self):
        """Instance method that prints a bark sound."""
        print(f"{self.name} ({self.breed}) says: Woof! Woof!")

    def display_info(self):
        """Instance method to display dog information."""
        print(f"Dog Name: {self.name}")
        print(f"Breed: {self.breed}")

    def fetch(self, item):
        """Instance method to simulate fetching an item."""
        print(f"{self.name} fetched the {item}!")

    def greet(self, other_dog):
        """Instance method to greet another dog."""
        print(f"{self.name} wags tail at {other_dog.name}!")
        self.bark()
        other_dog.bark()


# Creating objects of the Dog class
dog1 = Dog("Buddy", "Labrador Retriever")
dog2 = Dog("Max", "German Shepherd")
dog3 = Dog("Bella", "Golden Retriever")

# Demonstrating display_info() method
print("=== Dog Details ===")
dog1.display_info()
print()
dog2.display_info()
print()
dog3.display_info()
print()

# Demonstrating bark() method
print("=== Bark Demonstration ===")
dog1.bark()
dog2.bark()
dog3.bark()
print()

# Demonstrating fetch() method
print("=== Fetch Demonstration ===")
dog1.fetch("ball")
dog2.fetch("stick")
dog3.fetch("frisbee")
print()

# Demonstrating greet() method (interaction between objects)
print("=== Dogs Meeting ===")
dog1.greet(dog2)
```

**Output:**

```
=== Dog Details ===
Dog Name: Buddy
Breed: Labrador Retriever

Dog Name: Max
Breed: German Shepherd

Dog Name: Bella
Breed: Golden Retriever

=== Bark Demonstration ===
Buddy (Labrador Retriever) says: Woof! Woof!
Max (German Shepherd) says: Woof! Woof!
Bella (Golden Retriever) says: Woof! Woof!

=== Fetch Demonstration ===
Buddy fetched the ball!
Max fetched the stick!
Bella fetched the frisbee!

=== Dogs Meeting ===
Buddy wags tail at Max!
Buddy (Labrador Retriever) says: Woof! Woof!
Max (German Shepherd) says: Woof! Woof!
```

---

## Q13. Create a class Rectangle that has attributes length and width. Implement methods to calculate the area and perimeter of the rectangle and display the results.

```python
class Rectangle:
    """Class to represent a Rectangle with length and width."""

    def __init__(self, length, width):
        """Constructor to initialize instance variables."""
        self.length = length    # Instance variable for length
        self.width = width      # Instance variable for width

    def calculate_area(self):
        """Instance method to calculate and return the area."""
        area = self.length * self.width
        return area

    def calculate_perimeter(self):
        """Instance method to calculate and return the perimeter."""
        perimeter = 2 * (self.length + self.width)
        return perimeter

    def is_square(self):
        """Instance method to check if the rectangle is a square."""
        return self.length == self.width

    def display_results(self):
        """Instance method to display all rectangle details."""
        print(f"Length: {self.length}")
        print(f"Width: {self.width}")
        print(f"Area: {self.calculate_area()}")
        print(f"Perimeter: {self.calculate_perimeter()}")
        print(f"Is Square: {self.is_square()}")
        print("-" * 30)

    def resize(self, new_length, new_width):
        """Instance method to resize the rectangle."""
        print(f"Resizing from ({self.length} x {self.width}) to ({new_length} x {new_width})")
        self.length = new_length
        self.width = new_width


# Creating objects of the Rectangle class
rect1 = Rectangle(10, 5)
rect2 = Rectangle(7, 7)
rect3 = Rectangle(15, 3)

# Displaying results for each rectangle
print("=" * 30)
print("   RECTANGLE DETAILS")
print("=" * 30)

print("\nRectangle 1:")
rect1.display_results()

print("Rectangle 2:")
rect2.display_results()

print("Rectangle 3:")
rect3.display_results()

# Using individual methods
print("--- Individual Method Calls ---")
print(f"Rectangle 1 - Area: {rect1.calculate_area()}")
print(f"Rectangle 1 - Perimeter: {rect1.calculate_perimeter()}")
print(f"Rectangle 2 - Is Square: {rect2.is_square()}")

# Demonstrating resize
print("\n--- Resize Demonstration ---")
rect1.resize(12, 8)
rect1.display_results()
```

**Output:**

```
==============================
   RECTANGLE DETAILS
==============================

Rectangle 1:
Length: 10
Width: 5
Area: 50
Perimeter: 30
Is Square: False
------------------------------
Rectangle 2:
Length: 7
Width: 7
Area: 49
Perimeter: 28
Is Square: True
------------------------------
Rectangle 3:
Length: 15
Width: 3
Area: 45
Perimeter: 36
Is Square: False
------------------------------
--- Individual Method Calls ---
Rectangle 1 - Area: 50
Rectangle 1 - Perimeter: 30
Rectangle 2 - Is Square: True

--- Resize Demonstration ---
Resizing from (10 x 5) to (12 x 8)
Length: 12
Width: 8
Area: 96
Perimeter: 40
Is Square: False
------------------------------
```

---

## Q14. Create a class with different number of attributes and behavior. Your class must contain constructor. Create two objects and initialize with different values. Call all the methods you create. Define instance method and instance variable with example.

```python
class BankAccount:
    """
    Class to represent a Bank Account with multiple attributes and behaviors.
    Demonstrates constructor, instance variables, and instance methods.
    """

    def __init__(self, account_holder, account_number, balance=0.0, account_type="Savings"):
        """Constructor to initialize instance variables with different values."""
        # Instance variables (4 different attributes)
        self.account_holder = account_holder    # String attribute
        self.account_number = account_number    # String/Int attribute
        self.balance = balance                  # Float attribute
        self.account_type = account_type        # String attribute with default
        self.transaction_history = []           # List attribute (tracks transactions)

    def deposit(self, amount):
        """Instance method to deposit money into the account."""
        if amount > 0:
            self.balance += amount
            self.transaction_history.append(f"+Rs.{amount}")
            print(f"Deposited Rs.{amount}. New Balance: Rs.{self.balance}")
        else:
            print("Deposit amount must be positive.")

    def withdraw(self, amount):
        """Instance method to withdraw money from the account."""
        if amount <= 0:
            print("Withdrawal amount must be positive.")
        elif amount > self.balance:
            print(f"Insufficient funds! Balance: Rs.{self.balance}, Requested: Rs.{amount}")
        else:
            self.balance -= amount
            self.transaction_history.append(f"-Rs.{amount}")
            print(f"Withdrawn Rs.{amount}. Remaining Balance: Rs.{self.balance}")

    def get_balance(self):
        """Instance method to return the current balance."""
        return self.balance

    def display_info(self):
        """Instance method to display account details."""
        print(f"Account Holder: {self.account_holder}")
        print(f"Account Number: {self.account_number}")
        print(f"Account Type: {self.account_type}")
        print(f"Balance: Rs.{self.balance}")

    def show_transaction_history(self):
        """Instance method to display all transactions."""
        print(f"\nTransaction History for {self.account_holder}:")
        if not self.transaction_history:
            print("  No transactions yet.")
        else:
            for i, txn in enumerate(self.transaction_history, 1):
                print(f"  {i}. {txn}")

    def transfer(self, other_account, amount):
        """Instance method to transfer money to another account."""
        if amount > self.balance:
            print(f"Transfer failed! Insufficient funds.")
        else:
            self.balance -= amount
            other_account.balance += amount
            self.transaction_history.append(f"-Rs.{amount} (Transfer to {other_account.account_holder})")
            other_account.transaction_history.append(f"+Rs.{amount} (Transfer from {self.account_holder})")
            print(f"Transferred Rs.{amount} from {self.account_holder} to {other_account.account_holder}")


# ========================================
# Creating two objects with different values
# ========================================

# Object 1: Savings account with initial balance
account1 = BankAccount(
    account_holder="Ram Sharma",
    account_number="ACC-1001",
    balance=50000.0,
    account_type="Savings"
)

# Object 2: Current account with different initial balance
account2 = BankAccount(
    account_holder="Sita Thapa",
    account_number="ACC-2002",
    balance=100000.0,
    account_type="Current"
)

# ========================================
# Calling all methods
# ========================================

# Display initial info
print("=" * 40)
print("   ACCOUNT INFORMATION")
print("=" * 40)

print("\n--- Account 1 ---")
account1.display_info()

print("\n--- Account 2 ---")
account2.display_info()

# Deposit method
print("\n" + "=" * 40)
print("   DEPOSITS")
print("=" * 40)
account1.deposit(10000)
account2.deposit(25000)

# Withdraw method
print("\n" + "=" * 40)
print("   WITHDRAWALS")
print("=" * 40)
account1.withdraw(5000)
account2.withdraw(200000)   # Should fail (insufficient funds)

# get_balance method
print("\n" + "=" * 40)
print("   BALANCE CHECK")
print("=" * 40)
print(f"{account1.account_holder}'s Balance: Rs.{account1.get_balance()}")
print(f"{account2.account_holder}'s Balance: Rs.{account2.get_balance()}")

# Transfer method
print("\n" + "=" * 40)
print("   TRANSFER")
print("=" * 40)
account1.transfer(account2, 15000)

# Transaction history method
print("\n" + "=" * 40)
print("   TRANSACTION HISTORY")
print("=" * 40)
account1.show_transaction_history()
account2.show_transaction_history()

# Final balances
print("\n" + "=" * 40)
print("   FINAL ACCOUNT STATUS")
print("=" * 40)
print(f"\n--- {account1.account_holder} ---")
account1.display_info()
print(f"\n--- {account2.account_holder} ---")
account2.display_info()
```

**Output:**

```
========================================
   ACCOUNT INFORMATION
========================================

--- Account 1 ---
Account Holder: Ram Sharma
Account Number: ACC-1001
Account Type: Savings
Balance: Rs.50000.0

--- Account 2 ---
Account Holder: Sita Thapa
Account Number: ACC-2002
Account Type: Current
Balance: Rs.100000.0

========================================
   DEPOSITS
========================================
Deposited Rs.10000. New Balance: Rs.60000.0
Deposited Rs.25000. New Balance: Rs.125000.0

========================================
   WITHDRAWALS
========================================
Withdrawn Rs.5000. Remaining Balance: Rs.55000.0
Insufficient funds! Balance: Rs.125000.0, Requested: Rs.200000

========================================
   BALANCE CHECK
========================================
Ram Sharma's Balance: Rs.55000.0
Sita Thapa's Balance: Rs.125000.0

========================================
   TRANSFER
========================================
Transferred Rs.15000 from Ram Sharma to Sita Thapa

========================================
   TRANSACTION HISTORY
========================================

Transaction History for Ram Sharma:
  1. +Rs.10000
  2. -Rs.5000
  3. -Rs.15000 (Transfer to Sita Thapa)

Transaction History for Sita Thapa:
  1. +Rs.25000
  2. +Rs.15000 (Transfer from Ram Sharma)

========================================
   FINAL ACCOUNT STATUS
========================================

--- Ram Sharma ---
Account Holder: Ram Sharma
Account Number: ACC-1001
Account Type: Savings
Balance: Rs.40000.0

--- Sita Thapa ---
Account Holder: Sita Thapa
Account Number: ACC-2002
Account Type: Current
Balance: Rs.140000.0
```

---

## Q15. Explain OOP in Python. Create a class DataProcessor with methods for loading, cleaning, and saving data.

### Object-Oriented Programming (OOP) in Python

**Object-Oriented Programming (OOP)** is a programming paradigm that organizes code into **objects** -- instances of **classes** that bundle related data (attributes) and behavior (methods) together. Python is a fully object-oriented language where everything (integers, strings, functions, etc.) is an object.

---

### Four Pillars of OOP

#### 1. Encapsulation

Encapsulation means **bundling data and methods that operate on that data within a single class**, and restricting direct access to some of the object's components. Python uses naming conventions for access control:

| Convention | Access Level | Example |
|---|---|---|
| `self.name` | Public | Accessible from anywhere |
| `self._name` | Protected (convention) | Should be accessed within class and subclasses |
| `self.__name` | Private (name mangling) | Accessible only within the class |

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name            # Public
        self._department = "IT"     # Protected (convention)
        self.__salary = salary      # Private (name-mangled)

    def get_salary(self):           # Getter method
        return self.__salary

emp = Employee("Alice", 50000)
print(emp.name)           # Output: Alice (public -- accessible)
print(emp._department)    # Output: IT (accessible but discouraged)
print(emp.get_salary())   # Output: 50000 (accessed via method)
# print(emp.__salary)     # AttributeError (private -- not directly accessible)
```

#### 2. Inheritance

Inheritance allows a class to **inherit attributes and methods from another class**, promoting code reuse.

```python
class Animal:
    def speak(self):
        return "Some sound"

class Dog(Animal):
    def speak(self):
        return "Woof!"

dog = Dog()
print(dog.speak())   # Output: Woof!
```

#### 3. Polymorphism

Polymorphism means "many forms" -- different classes can define methods with the **same name** but **different implementations**. The correct method is called based on the object type.

```python
class Cat:
    def speak(self):
        return "Meow!"

class Dog:
    def speak(self):
        return "Woof!"

# Polymorphism in action
for animal in [Cat(), Dog()]:
    print(animal.speak())
# Output:
# Meow!
# Woof!
```

#### 4. Abstraction

Abstraction means **hiding complex implementation details** and showing only the essential features to the user.

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

# shape = Shape()    # TypeError: Can't instantiate abstract class
circle = Circle(5)
print(circle.area())   # Output: 78.53975
```

---

### DataProcessor Class Implementation

```python
import csv
import os

class DataProcessor:
    """
    A class for loading, cleaning, and saving data.
    Demonstrates OOP principles: encapsulation, methods, and data management.
    """

    def __init__(self, source=None):
        """Constructor to initialize the DataProcessor."""
        self.source = source          # Source file path
        self._data = []               # Protected: raw data (list of dictionaries)
        self._cleaned_data = []       # Protected: cleaned data
        self._columns = []            # Column headers
        self._is_loaded = False       # Track if data has been loaded
        self._is_cleaned = False      # Track if data has been cleaned

    def load_data(self, source=None):
        """Load data from a CSV file into the processor."""
        if source:
            self.source = source

        if not self.source:
            print("Error: No source file specified.")
            return

        try:
            with open(self.source, 'r') as file:
                reader = csv.DictReader(file)
                self._columns = reader.fieldnames
                self._data = [row for row in reader]

            self._is_loaded = True
            print(f"Data loaded successfully from '{self.source}'")
            print(f"  Rows: {len(self._data)}")
            print(f"  Columns: {self._columns}")

        except FileNotFoundError:
            print(f"Error: File '{self.source}' not found.")
        except Exception as e:
            print(f"Error loading data: {e}")

    def load_from_list(self, data, columns=None):
        """Load data from a list of dictionaries (for demonstration)."""
        self._data = data
        if columns:
            self._columns = columns
        elif data:
            self._columns = list(data[0].keys())
        self._is_loaded = True
        print(f"Data loaded from list. Rows: {len(self._data)}, Columns: {self._columns}")

    def clean_data(self, remove_duplicates=True, fill_missing=None, strip_whitespace=True):
        """Clean the loaded data by removing duplicates, handling missing values, etc."""
        if not self._is_loaded:
            print("Error: No data loaded. Call load_data() first.")
            return

        self._cleaned_data = [row.copy() for row in self._data]
        rows_before = len(self._cleaned_data)
        changes_made = []

        # Step 1: Strip whitespace from all string values
        if strip_whitespace:
            for row in self._cleaned_data:
                for key in row:
                    if isinstance(row[key], str):
                        row[key] = row[key].strip()
            changes_made.append("Stripped whitespace from all fields")

        # Step 2: Remove rows with all empty values
        self._cleaned_data = [
            row for row in self._cleaned_data
            if any(str(v).strip() != '' for v in row.values())
        ]
        empty_removed = rows_before - len(self._cleaned_data)
        if empty_removed > 0:
            changes_made.append(f"Removed {empty_removed} empty rows")

        # Step 3: Fill missing values
        if fill_missing is not None:
            for row in self._cleaned_data:
                for key in row:
                    if row[key] == '' or row[key] is None:
                        row[key] = fill_missing
            changes_made.append(f"Filled missing values with '{fill_missing}'")

        # Step 4: Remove duplicate rows
        if remove_duplicates:
            seen = set()
            unique_data = []
            for row in self._cleaned_data:
                row_tuple = tuple(sorted(row.items()))
                if row_tuple not in seen:
                    seen.add(row_tuple)
                    unique_data.append(row)
            duplicates_removed = len(self._cleaned_data) - len(unique_data)
            self._cleaned_data = unique_data
            if duplicates_removed > 0:
                changes_made.append(f"Removed {duplicates_removed} duplicate rows")

        self._is_cleaned = True
        rows_after = len(self._cleaned_data)

        print(f"\nData cleaning complete:")
        print(f"  Rows before: {rows_before}")
        print(f"  Rows after: {rows_after}")
        for change in changes_made:
            print(f"  - {change}")

    def save_data(self, output_path, save_cleaned=True):
        """Save data to a CSV file."""
        data_to_save = self._cleaned_data if (save_cleaned and self._is_cleaned) else self._data

        if not data_to_save:
            print("Error: No data to save.")
            return

        try:
            with open(output_path, 'w', newline='') as file:
                writer = csv.DictWriter(file, fieldnames=self._columns)
                writer.writeheader()
                writer.writerows(data_to_save)

            print(f"\nData saved successfully to '{output_path}'")
            print(f"  Rows written: {len(data_to_save)}")

        except Exception as e:
            print(f"Error saving data: {e}")

    def display_data(self, num_rows=5, show_cleaned=False):
        """Display a preview of the data."""
        data = self._cleaned_data if show_cleaned else self._data

        if not data:
            print("No data to display.")
            return

        label = "cleaned" if show_cleaned else "raw"
        print(f"\nDisplaying first {min(num_rows, len(data))} rows ({label} data):")
        print("-" * 60)

        # Print header
        if self._columns:
            header = " | ".join(f"{col:>12}" for col in self._columns)
            print(header)
            print("-" * 60)

        # Print rows
        for row in data[:num_rows]:
            values = " | ".join(f"{str(row.get(col, '')):>12}" for col in self._columns)
            print(values)

    def get_summary(self):
        """Display a summary of the data."""
        data = self._cleaned_data if self._is_cleaned else self._data
        if not data:
            print("No data available.")
            return

        print(f"\n--- Data Summary ---")
        print(f"Total rows: {len(data)}")
        print(f"Total columns: {len(self._columns)}")
        print(f"Columns: {', '.join(self._columns)}")
        print(f"Data loaded: {self._is_loaded}")
        print(f"Data cleaned: {self._is_cleaned}")


# =============================================
# Demonstration
# =============================================

# Create sample data (simulating a loaded CSV)
sample_data = [
    {"Name": "Ram", "Age": "20", "Marks": "85"},
    {"Name": "Sita", "Age": "21", "Marks": "92"},
    {"Name": " Hari ", "Age": "19", "Marks": "78"},
    {"Name": "Ram", "Age": "20", "Marks": "85"},      # Duplicate
    {"Name": "Gita", "Age": "", "Marks": "88"},         # Missing age
    {"Name": "", "Age": "", "Marks": ""},                # Empty row
    {"Name": "Shyam", "Age": "22", "Marks": "95"},
]

# Step 1: Create DataProcessor object
processor = DataProcessor()

# Step 2: Load data
processor.load_from_list(sample_data)

# Step 3: Display raw data
processor.display_data(num_rows=7)

# Step 4: Clean data
processor.clean_data(remove_duplicates=True, fill_missing="N/A", strip_whitespace=True)

# Step 5: Display cleaned data
processor.display_data(num_rows=7, show_cleaned=True)

# Step 6: Get summary
processor.get_summary()

# Step 7: Save cleaned data
processor.save_data("cleaned_output.csv")
```

**Output:**

```
Data loaded from list. Rows: 7, Columns: ['Name', 'Age', 'Marks']

Displaying first 7 rows (raw data):
------------------------------------------------------------
        Name |          Age |        Marks
------------------------------------------------------------
         Ram |           20 |           85
        Sita |           21 |           92
       Hari  |           19 |           78
         Ram |           20 |           85
        Gita |              |           88
             |              |
       Shyam |           22 |           95

Data cleaning complete:
  Rows before: 7
  Rows after: 5
  - Stripped whitespace from all fields
  - Removed 1 empty rows
  - Filled missing values with 'N/A'
  - Removed 1 duplicate rows

Displaying first 5 rows (cleaned data):
------------------------------------------------------------
        Name |          Age |        Marks
------------------------------------------------------------
         Ram |           20 |           85
        Sita |           21 |           92
        Hari |           19 |           78
        Gita |          N/A |           88
       Shyam |           22 |           95

--- Data Summary ---
Total rows: 5
Total columns: 3
Columns: Name, Age, Marks
Data loaded: True
Data cleaned: True

Data saved successfully to 'cleaned_output.csv'
  Rows written: 5
```

---

## Q16. Write short notes on: OOP, Iterators Vs Generators, Modules and packages, *args and **kwargs

### a) Object-Oriented Programming (OOP)

**Object-Oriented Programming (OOP)** is a programming paradigm that models real-world entities as **objects** -- instances of **classes** that encapsulate data (attributes) and behavior (methods).

**Key concepts:**

- **Class:** A blueprint or template for creating objects. Defined using the `class` keyword.
- **Object:** An instance of a class. Created by calling the class like a function.
- **Constructor (`__init__`):** A special method that initializes an object's attributes when it is created.

**Four pillars of OOP:**

| Pillar | Description |
|---|---|
| **Encapsulation** | Bundling data and methods together; restricting direct access to internal state |
| **Inheritance** | Creating new classes from existing ones, inheriting their attributes and methods |
| **Polymorphism** | Same method name behaving differently based on the object type |
| **Abstraction** | Hiding complex implementation details and exposing only essential features |

```python
class Animal:
    def __init__(self, name):
        self.name = name             # Encapsulation

    def speak(self):
        return "Some sound"          # To be overridden (Polymorphism)

class Dog(Animal):                   # Inheritance
    def speak(self):
        return f"{self.name}: Woof!" # Polymorphism

class Cat(Animal):
    def speak(self):
        return f"{self.name}: Meow!"

animals = [Dog("Buddy"), Cat("Whiskers")]
for animal in animals:
    print(animal.speak())
# Output:
# Buddy: Woof!
# Whiskers: Meow!
```

---

### b) Iterators vs Generators

#### Iterators

An **iterator** is an object that implements the **iterator protocol** -- it has `__iter__()` and `__next__()` methods. It allows you to traverse through all elements of a collection one at a time.

```python
class CountDown:
    """Custom iterator that counts down from n to 1."""
    def __init__(self, n):
        self.n = n

    def __iter__(self):
        return self

    def __next__(self):
        if self.n <= 0:
            raise StopIteration
        value = self.n
        self.n -= 1
        return value

for num in CountDown(5):
    print(num, end=" ")
# Output: 5 4 3 2 1
```

#### Generators

A **generator** is a simpler way to create iterators using the `yield` keyword. The function's state is automatically saved between calls.

```python
def count_down(n):
    """Generator function that counts down from n to 1."""
    while n > 0:
        yield n
        n -= 1

for num in count_down(5):
    print(num, end=" ")
# Output: 5 4 3 2 1
```

#### Comparison Table

| Feature | Iterator | Generator |
|---|---|---|
| **Definition** | Class with `__iter__()` and `__next__()` | Function with `yield` keyword |
| **Code complexity** | More verbose (requires a class) | Concise (just a function) |
| **State management** | Manual (you track state in attributes) | Automatic (Python saves state at yield) |
| **Memory** | Depends on implementation | Always memory-efficient (lazy evaluation) |
| **Creation** | `obj = MyIterator()` | `gen = my_generator()` or `(expr for x in iterable)` |
| **`StopIteration`** | Must raise manually | Raised automatically when function ends |
| **Reusability** | Can implement `__iter__` to reset | Cannot be restarted; must create a new generator |
| **Use case** | Complex iteration logic, reusable iterators | Simple sequences, large data, pipelines |

```python
import sys

# Memory comparison
list_comp = [x * x for x in range(1000000)]     # List: stores all in memory
gen_expr = (x * x for x in range(1000000))       # Generator: stores only logic

print(sys.getsizeof(list_comp))   # ~8,448,728 bytes
print(sys.getsizeof(gen_expr))    # ~200 bytes
```

---

### c) Modules and Packages

#### Modules

A **module** is a single Python file (`.py`) that contains functions, classes, and variables. Modules help organize code into **reusable, logical units**.

```python
# math_utils.py (a module)
def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

PI = 3.14159
```

```python
# main.py (using the module)

# Method 1: Import entire module
import math_utils
print(math_utils.add(3, 5))       # Output: 8
print(math_utils.PI)               # Output: 3.14159

# Method 2: Import specific items
from math_utils import add, PI
print(add(3, 5))                   # Output: 8

# Method 3: Import with alias
import math_utils as mu
print(mu.multiply(4, 5))           # Output: 20

# Method 4: Import everything (not recommended)
from math_utils import *
```

**Built-in modules:** Python comes with many built-in modules like `math`, `os`, `sys`, `datetime`, `random`, `json`, `csv`, `logging`, etc.

```python
import math
print(math.sqrt(16))     # Output: 4.0
print(math.factorial(5)) # Output: 120
```

#### Packages

A **package** is a **directory** containing multiple modules, organized hierarchically. A package must contain an `__init__.py` file (can be empty) to be recognized by Python.

```
my_package/
    __init__.py
    module_a.py
    module_b.py
    sub_package/
        __init__.py
        module_c.py
```

```python
# Importing from a package
from my_package import module_a
from my_package.sub_package import module_c

# Or import specific functions
from my_package.module_a import some_function
```

| Feature | Module | Package |
|---|---|---|
| What is it? | A single `.py` file | A directory containing modules |
| Contains | Functions, classes, variables | Modules and sub-packages |
| Requires | Nothing special | `__init__.py` file in directory |
| Example | `math`, `os`, `json` | `numpy`, `pandas`, `sklearn` |

---

### d) `*args` and `**kwargs`

`*args` and `**kwargs` allow functions to accept a **variable number of arguments**, making them flexible and reusable.

#### `*args` (Variable-Length Positional Arguments)

- The `*` operator collects extra **positional arguments** into a **tuple**.
- The name `args` is a convention; any valid name works (e.g., `*numbers`).

```python
def sum_all(*args):
    print(f"args = {args}")          # It is a tuple
    print(f"type = {type(args)}")
    return sum(args)

print(sum_all(1, 2, 3))
# Output:
# args = (1, 2, 3)
# type = <class 'tuple'>
# 6

print(sum_all(10, 20, 30, 40))
# Output:
# args = (10, 20, 30, 40)
# type = <class 'tuple'>
# 100
```

#### `**kwargs` (Variable-Length Keyword Arguments)

- The `**` operator collects extra **keyword arguments** into a **dictionary**.
- The name `kwargs` is a convention; any valid name works (e.g., `**options`).

```python
def display_info(**kwargs):
    print(f"kwargs = {kwargs}")          # It is a dictionary
    print(f"type = {type(kwargs)}")
    for key, value in kwargs.items():
        print(f"  {key}: {value}")

display_info(name="Alice", age=25, city="Bhaktapur")
# Output:
# kwargs = {'name': 'Alice', 'age': 25, 'city': 'Bhaktapur'}
# type = <class 'dict'>
#   name: Alice
#   age: 25
#   city: Bhaktapur
```

#### Using `*args` and `**kwargs` Together

```python
def flexible_function(required, *args, **kwargs):
    print(f"Required: {required}")
    print(f"Extra positional (args): {args}")
    print(f"Extra keyword (kwargs): {kwargs}")

flexible_function("hello", 1, 2, 3, x=10, y=20)
# Output:
# Required: hello
# Extra positional (args): (1, 2, 3)
# Extra keyword (kwargs): {'x': 10, 'y': 20}
```

#### Unpacking with `*` and `**`

The `*` and `**` operators can also be used to **unpack** iterables and dictionaries when calling functions.

```python
def greet(name, age, city):
    print(f"{name}, age {age}, from {city}")

# Unpacking a list/tuple with *
data = ["Alice", 25, "Bhaktapur"]
greet(*data)
# Output: Alice, age 25, from Bhaktapur

# Unpacking a dictionary with **
info = {"name": "Bob", "age": 30, "city": "Kathmandu"}
greet(**info)
# Output: Bob, age 30, from Kathmandu
```

| Feature | `*args` | `**kwargs` |
|---|---|---|
| Collects | Extra positional arguments | Extra keyword arguments |
| Data type | Tuple | Dictionary |
| Access | By index (`args[0]`) or iteration | By key (`kwargs['name']`) or `.items()` |
| Order in definition | After regular params, before `**kwargs` | Always last |
| Use case | Unknown number of values | Unknown number of named parameters |

---
