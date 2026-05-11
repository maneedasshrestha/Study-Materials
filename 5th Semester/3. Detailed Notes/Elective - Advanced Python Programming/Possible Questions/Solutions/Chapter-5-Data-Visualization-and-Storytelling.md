# Advanced Python Programming - Important Questions & Solutions

> **Subject:** ENCT 325 - Advanced Python Programming for Data Science
> **Chapter:** 5 - Data Visualization and Storytelling
> **College:** IOE TU | Khwopa College of Engineering

---

## Q1. Explain principles of effective visualization.

Effective data visualization transforms raw data into meaningful visual representations that communicate insights clearly. The following principles guide the creation of impactful visualizations:

### 1. Clarity and Simplicity
- Remove unnecessary chart junk (excessive gridlines, decorative elements, 3D effects).
- Every element on the chart should serve a purpose --- if it does not convey information, remove it.
- Use clear, descriptive titles and axis labels.

### 2. Choose the Right Chart Type
| Purpose | Recommended Chart |
|---|---|
| Trends over time | Line chart |
| Comparison across categories | Bar chart |
| Distribution of data | Histogram, box plot |
| Relationship between variables | Scatter plot |
| Proportions / parts of a whole | Pie chart (limited use), stacked bar |
| Correlation matrix | Heatmap |

### 3. Data-Ink Ratio (Edward Tufte's Principle)
- Maximize the proportion of ink used to display actual data vs. non-data ink.
- Formula: **Data-Ink Ratio = Data Ink / Total Ink Used**
- A high data-ink ratio means a cleaner, more effective chart.

### 4. Proper Use of Color
- Use color meaningfully --- to encode data, highlight key findings, or group categories.
- Avoid using too many colors; limit the palette to 5--7 distinct colors.
- Use colorblind-friendly palettes (e.g., `viridis`, `cividis`).
- Use sequential palettes for ordered data, diverging palettes for data with a meaningful midpoint.

### 5. Honest Representation (No Distortion)
- Always start the y-axis at zero for bar charts to avoid exaggerating differences.
- Avoid truncated axes or manipulated scales that distort the truth.
- Maintain consistent scales when comparing multiple charts.

### 6. Context and Annotation
- Add annotations to highlight key data points, outliers, or events.
- Provide legends, units, and source information.
- Add reference lines (e.g., average, target) where helpful.

### 7. Know Your Audience
- Tailor complexity to the audience --- executives need summaries, analysts need detail.
- Use familiar chart types for non-technical audiences.

### 8. Gestalt Principles of Visual Perception
- **Proximity**: Items close together are perceived as a group.
- **Similarity**: Items that look alike are perceived as related.
- **Enclosure**: Items enclosed together are perceived as a group.
- **Continuity**: The eye follows smooth paths and lines.

### 9. Pre-attentive Attributes
- Leverage visual properties processed before conscious attention: **color, size, position, orientation, shape**.
- Use these to draw attention to the most important data.

### 10. Iterative Refinement
- Good visualizations are rarely perfect on the first attempt.
- Review, gather feedback, and refine the design.

**Summary:** Effective visualization follows the mantra --- *"Show the data, reduce the noise, and tell a story."*

---

## Q2. Compare Matplotlib, Seaborn, and Plotly. Create box plot and pair plot using Seaborn.

### Comparison Table

| Feature | Matplotlib | Seaborn | Plotly |
|---|---|---|---|
| **Type** | Low-level plotting library | Statistical visualization (built on Matplotlib) | Interactive visualization library |
| **Ease of use** | Verbose, requires more code | Concise, high-level API | Moderate, expressive API |
| **Default aesthetics** | Basic, needs customization | Beautiful defaults, built-in themes | Modern, polished defaults |
| **Interactivity** | Static (by default) | Static | Fully interactive (zoom, hover, pan) |
| **Statistical support** | Manual computation needed | Built-in statistical aggregation | Limited statistical features |
| **Output** | PNG, SVG, PDF | PNG, SVG, PDF | HTML, browser-based, embeddable |
| **Best for** | Fine-grained control, publication-quality static plots | Statistical exploration, quick EDA | Dashboards, web apps, presentations |
| **Learning curve** | Steep | Easy (if you know Matplotlib) | Moderate |
| **DataFrame integration** | Manual mapping | Direct Pandas DataFrame support | Direct DataFrame support |
| **Subplots** | `plt.subplots()` | `FacetGrid`, built-in faceting | `make_subplots()` |

### Key Differences

- **Matplotlib** is the foundation; both Seaborn and Plotly Express can use it under the hood.
- **Seaborn** excels at statistical plots with minimal code --- it automatically computes means, confidence intervals, distributions, etc.
- **Plotly** is the go-to choice when interactivity is required (hover tooltips, zoom, click events, dashboards).

### Box Plot using Seaborn

A box plot displays the distribution of data based on five-number summary: minimum, Q1, median, Q3, and maximum. It also shows outliers.

```python
import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd

# Load built-in dataset
tips = sns.load_dataset("tips")

# Create a box plot: total bill distribution by day
plt.figure(figsize=(8, 5))
sns.boxplot(
    data=tips,
    x="day",          # categorical variable on x-axis
    y="total_bill",   # numerical variable on y-axis
    hue="sex",        # split boxes by gender
    palette="Set2"    # color palette
)

plt.title("Distribution of Total Bill by Day and Gender", fontsize=14)
plt.xlabel("Day of the Week")
plt.ylabel("Total Bill ($)")
plt.legend(title="Gender")
plt.tight_layout()
plt.show()
```

**Interpretation:** The box plot reveals:
- Median bill amount for each day (horizontal line inside the box).
- Spread (IQR = Q3 - Q1) shown by the box height.
- Outliers shown as individual points beyond the whiskers.
- Comparison across days and between genders using the `hue` parameter.

### Pair Plot using Seaborn

A pair plot creates a grid of scatter plots for every pair of numerical variables and histograms/KDE on the diagonal. It is ideal for exploring relationships in multivariate data.

```python
import seaborn as sns
import matplotlib.pyplot as plt

# Load built-in dataset
iris = sns.load_dataset("iris")

# Create a pair plot colored by species
sns.pairplot(
    iris,
    hue="species",          # color points by species
    palette="husl",         # color palette
    diag_kind="kde",        # KDE on diagonal (alternative: "hist")
    plot_kws={"alpha": 0.6, "s": 40},  # scatter plot options
    height=2.5              # size of each subplot
)

plt.suptitle("Pair Plot of Iris Dataset", y=1.02, fontsize=16)
plt.tight_layout()
plt.show()
```

**Interpretation:** The pair plot shows:
- Scatter plots of every feature pair reveal correlations (e.g., petal length vs. petal width are highly correlated).
- KDE plots on the diagonal show the distribution of each feature per species.
- Clear cluster separation for *setosa*; some overlap between *versicolor* and *virginica*.
- This is extremely useful for quick exploratory data analysis (EDA).

---

## Q3. Write code for an interactive Plotly dashboard with trends, pie chart, and bar chart.

### Theoretical Background

Plotly is a Python library for creating interactive, publication-quality visualizations. Combined with `plotly.subplots.make_subplots`, we can build multi-chart dashboards that support hover tooltips, zoom, pan, and click-based filtering --- all within a single HTML output or Jupyter notebook.

Key Plotly modules:
- `plotly.express` (px) --- high-level, concise API for common plots.
- `plotly.graph_objects` (go) --- low-level, full control over every chart element.
- `plotly.subplots.make_subplots` --- arrange multiple charts in a grid.

### Complete Dashboard Code

```python
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import pandas as pd
import numpy as np

# ---- Sample Data: Monthly Sales Dashboard ----
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
sales = [12000, 15000, 13000, 17000, 19000, 21000,
         20000, 23000, 25000, 22000, 27000, 30000]
expenses = [8000, 9000, 8500, 10000, 11000, 12000,
            11500, 13000, 14000, 12500, 15000, 16000]

# Category-wise revenue for pie chart
categories = ["Electronics", "Clothing", "Groceries", "Furniture", "Books"]
revenue = [35000, 25000, 20000, 12000, 8000]

# Region-wise performance for bar chart
regions = ["North", "South", "East", "West", "Central"]
region_sales = [45000, 38000, 42000, 30000, 35000]
region_targets = [40000, 40000, 40000, 35000, 38000]

# ---- Create Dashboard with Subplots ----
fig = make_subplots(
    rows=2, cols=2,
    subplot_titles=(
        "Monthly Sales & Expenses Trend",
        "Revenue by Category",
        "Region-wise Sales vs Target",
        "Profit Trend (Sales - Expenses)"
    ),
    specs=[
        [{"type": "xy"}, {"type": "pie"}],     # Row 1: line + pie
        [{"type": "xy"}, {"type": "xy"}]        # Row 2: bar + line
    ],
    vertical_spacing=0.12,
    horizontal_spacing=0.1
)

# ---- Chart 1: Line Chart (Trend) ----
fig.add_trace(
    go.Scatter(
        x=months, y=sales, mode="lines+markers",
        name="Sales", line=dict(color="royalblue", width=2),
        hovertemplate="Month: %{x}<br>Sales: $%{y:,.0f}<extra></extra>"
    ),
    row=1, col=1
)
fig.add_trace(
    go.Scatter(
        x=months, y=expenses, mode="lines+markers",
        name="Expenses", line=dict(color="tomato", width=2, dash="dash"),
        hovertemplate="Month: %{x}<br>Expenses: $%{y:,.0f}<extra></extra>"
    ),
    row=1, col=1
)

# ---- Chart 2: Pie Chart (Category Revenue) ----
fig.add_trace(
    go.Pie(
        labels=categories, values=revenue,
        hole=0.4,  # donut style
        marker=dict(colors=["#636EFA", "#EF553B", "#00CC96",
                             "#AB63FA", "#FFA15A"]),
        textinfo="label+percent",
        hovertemplate="Category: %{label}<br>Revenue: $%{value:,.0f}"
                      "<br>Share: %{percent}<extra></extra>"
    ),
    row=1, col=2
)

# ---- Chart 3: Grouped Bar Chart (Region Performance) ----
fig.add_trace(
    go.Bar(
        x=regions, y=region_sales, name="Actual Sales",
        marker_color="steelblue",
        hovertemplate="Region: %{x}<br>Sales: $%{y:,.0f}<extra></extra>"
    ),
    row=2, col=1
)
fig.add_trace(
    go.Bar(
        x=regions, y=region_targets, name="Target",
        marker_color="lightcoral",
        hovertemplate="Region: %{x}<br>Target: $%{y:,.0f}<extra></extra>"
    ),
    row=2, col=1
)

# ---- Chart 4: Profit Trend Line ----
profit = [s - e for s, e in zip(sales, expenses)]
fig.add_trace(
    go.Scatter(
        x=months, y=profit, mode="lines+markers",
        name="Profit", line=dict(color="green", width=3),
        fill="tozeroy", fillcolor="rgba(0,200,0,0.1)",
        hovertemplate="Month: %{x}<br>Profit: $%{y:,.0f}<extra></extra>"
    ),
    row=2, col=2
)

# ---- Layout Customization ----
fig.update_layout(
    title_text="Interactive Sales Dashboard",
    title_font_size=20,
    title_x=0.5,                  # center the title
    showlegend=True,
    legend=dict(x=1.05, y=1),
    height=700,
    width=1100,
    template="plotly_white",      # clean theme
    hovermode="x unified"
)

# Axis labels
fig.update_xaxes(title_text="Month", row=1, col=1)
fig.update_yaxes(title_text="Amount ($)", row=1, col=1)
fig.update_xaxes(title_text="Region", row=2, col=1)
fig.update_yaxes(title_text="Amount ($)", row=2, col=1)
fig.update_xaxes(title_text="Month", row=2, col=2)
fig.update_yaxes(title_text="Profit ($)", row=2, col=2)

# Display the dashboard
fig.show()

# Optionally save as standalone HTML file
# fig.write_html("sales_dashboard.html")
```

### Features of This Dashboard

1. **Trend Analysis (Line Chart):** Shows monthly sales and expenses with markers; reveals growth trajectory and seasonal patterns.
2. **Composition (Pie/Donut Chart):** Displays revenue share by product category; the donut hole can show a KPI.
3. **Comparison (Grouped Bar Chart):** Compares actual sales vs. targets across regions; instantly highlights underperforming regions.
4. **Profit Trend (Area Line Chart):** Derived metric (Sales - Expenses) with filled area for visual emphasis.
5. **Interactivity:** Hover tooltips with formatted values, zoom, pan, legend toggling, and export to PNG.

---

## Q4. Compare static vs interactive visualizations. When to use Plotly over Matplotlib?

### Static Visualizations

Static visualizations are fixed images (PNG, SVG, PDF) that do not respond to user interaction.

**Characteristics:**
- Generated using libraries like **Matplotlib** and **Seaborn**.
- Output is a fixed image --- no zoom, hover, or filtering.
- Ideal for print media, research papers, reports, and presentations.

**Advantages:**
- Lightweight and fast to render.
- Universally compatible (any device can display an image).
- Reproducible and consistent across platforms.
- Full control over pixel-level aesthetics (publication quality).
- No dependency on JavaScript or browser.

**Disadvantages:**
- Cannot explore data interactively.
- Difficult to examine individual data points in dense plots.
- Requires regeneration for any change in view or filter.

### Interactive Visualizations

Interactive visualizations respond to user actions such as hovering, clicking, zooming, and filtering.

**Characteristics:**
- Generated using libraries like **Plotly**, **Bokeh**, **Altair**.
- Output is typically HTML/JavaScript rendered in a browser or notebook.
- Users can explore the data without modifying code.

**Advantages:**
- Hover tooltips reveal exact values for each data point.
- Zoom and pan allow exploration of dense or large datasets.
- Toggle legend items to show/hide series.
- Dropdown menus, sliders, and buttons enable dynamic filtering.
- Better engagement for stakeholders and non-technical audiences.

**Disadvantages:**
- Larger file sizes (HTML + JS libraries).
- Slower rendering for very large datasets (millions of points).
- Not suitable for print media.
- Requires a browser or compatible environment.

### Comparison Table

| Aspect | Static (Matplotlib/Seaborn) | Interactive (Plotly) |
|---|---|---|
| **Output format** | PNG, SVG, PDF | HTML, notebook widget |
| **Hover tooltips** | Not available | Built-in |
| **Zoom/Pan** | Not available | Built-in |
| **File size** | Small (KB) | Larger (MB for HTML) |
| **Rendering speed** | Fast | Slower for large data |
| **Print-friendly** | Yes | No |
| **Customization** | Pixel-level control | High-level control |
| **Learning curve** | Steeper | Moderate |
| **Dashboard capability** | Limited | Excellent (Dash framework) |
| **Audience** | Technical / print | Web / stakeholders |

### When to Use Plotly over Matplotlib

Use **Plotly** when:
1. **Exploring large datasets** --- hover to inspect individual points without cluttering the chart.
2. **Building dashboards** --- Plotly integrates with **Dash** for full web-based dashboards.
3. **Presenting to non-technical stakeholders** --- interactivity keeps the audience engaged.
4. **Data has many categories** --- toggle legend to focus on specific series.
5. **Geographic data** --- Plotly has built-in support for maps (`choropleth`, `scatter_mapbox`).
6. **Time series with zoom** --- users can zoom into specific date ranges.
7. **Web deployment** --- output is HTML, easily embedded in websites.

Use **Matplotlib** when:
1. **Publishing academic papers** --- journals require high-resolution static images.
2. **Generating PDF reports** --- static images embed cleanly in PDFs.
3. **Fine-grained control** --- you need pixel-perfect placement of every element.
4. **Lightweight environments** --- servers or scripts where a browser is unavailable.
5. **Batch processing** --- generating hundreds of plots programmatically.

---

## Q5. Explain dashboard thinking. Design a notebook dashboard with KPIs, trends, and comparisons.

### What is Dashboard Thinking?

Dashboard thinking is a design philosophy that organizes data visualizations into a cohesive, single-screen (or scrollable) layout that enables decision-making at a glance. It moves beyond individual charts to create an integrated analytical view.

### Core Principles of Dashboard Thinking

1. **Purpose-Driven Design:** Every element on the dashboard must answer a specific question. Ask: *"What decision will this dashboard support?"*

2. **Information Hierarchy:**
   - **Level 1 (Top):** KPIs --- high-level summary numbers (e.g., total revenue, growth rate).
   - **Level 2 (Middle):** Trends --- how KPIs change over time.
   - **Level 3 (Bottom):** Comparisons and drill-downs --- breakdowns by category, region, etc.

3. **The 5-Second Rule:** A viewer should grasp the key message within 5 seconds of looking at the dashboard.

4. **Consistent Layout:**
   - Use a grid layout (2x2, 3x2, etc.).
   - Place the most important information in the top-left (where eyes naturally start).
   - Use consistent colors, fonts, and chart styles throughout.

5. **Context Over Data:**
   - Show targets, benchmarks, and comparisons (e.g., "vs. last month").
   - Use conditional formatting (green for good, red for bad).

6. **Minimize Cognitive Load:**
   - Limit to 5--8 visual elements per screen.
   - Avoid information overload.
   - Group related charts together.

### Notebook Dashboard Implementation

```python
import matplotlib.pyplot as plt
import matplotlib.gridspec as gridspec
import numpy as np
import pandas as pd

# ============================================================
# SAMPLE DATA
# ============================================================
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
revenue =  [52, 58, 55, 63, 70, 75, 72, 80, 85, 82, 90, 95]  # in $K
customers = [320, 350, 340, 380, 420, 450, 440, 480, 510, 500, 540, 570]
churn_rate = [5.2, 4.8, 5.0, 4.5, 4.2, 3.8, 4.0, 3.5, 3.2, 3.4, 3.0, 2.8]

categories = ["SaaS", "Consulting", "Support", "Training"]
cat_revenue = [420, 180, 110, 60]

regions = ["North", "South", "East", "West"]
q3_sales = [120, 95, 110, 80]
q4_sales = [140, 100, 130, 90]

# ============================================================
# KPI CALCULATIONS
# ============================================================
total_revenue = sum(revenue)
revenue_growth = ((revenue[-1] - revenue[0]) / revenue[0]) * 100
total_customers = customers[-1]
current_churn = churn_rate[-1]

# ============================================================
# DASHBOARD LAYOUT
# ============================================================
fig = plt.figure(figsize=(16, 10), facecolor="#f8f9fa")
fig.suptitle("Business Performance Dashboard - 2025",
             fontsize=20, fontweight="bold", y=0.98)

# Create a grid: 3 rows, 4 columns
gs = gridspec.GridSpec(3, 4, hspace=0.45, wspace=0.35,
                       top=0.92, bottom=0.06, left=0.06, right=0.96)

# ---- ROW 1: KPI Cards (4 cards across the top) ----
kpi_data = [
    ("Total Revenue", f"${total_revenue}K", "+12.3%", "green"),
    ("Revenue Growth", f"{revenue_growth:.1f}%", "+8.2pp", "green"),
    ("Total Customers", f"{total_customers}", "+78", "green"),
    ("Churn Rate", f"{current_churn}%", "-2.4pp", "red"),
]

for i, (title, value, change, color) in enumerate(kpi_data):
    ax = fig.add_subplot(gs[0, i])
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")
    ax.set_facecolor("white")
    for spine in ax.spines.values():
        spine.set_visible(True)
        spine.set_color("#dee2e6")

    # KPI Title
    ax.text(0.5, 0.80, title, ha="center", va="center",
            fontsize=11, color="gray", fontweight="bold")
    # KPI Value
    ax.text(0.5, 0.48, value, ha="center", va="center",
            fontsize=22, fontweight="bold", color="#2c3e50")
    # Change indicator
    arrow = "▲" if color == "green" else "▼"
    ax.text(0.5, 0.18, f"{arrow} {change} vs last year",
            ha="center", va="center", fontsize=9, color=color)

# ---- ROW 2, LEFT: Revenue Trend (Line Chart) ----
ax1 = fig.add_subplot(gs[1, 0:2])
ax1.plot(months, revenue, marker="o", color="#3498db",
         linewidth=2, markersize=6, label="Revenue ($K)")
ax1.fill_between(months, revenue, alpha=0.15, color="#3498db")
ax1.set_title("Monthly Revenue Trend", fontsize=12, fontweight="bold")
ax1.set_ylabel("Revenue ($K)")
ax1.set_xlabel("Month")
ax1.grid(axis="y", alpha=0.3)
ax1.legend(loc="upper left")

# ---- ROW 2, RIGHT: Revenue by Category (Pie Chart) ----
ax2 = fig.add_subplot(gs[1, 2:4])
colors_pie = ["#3498db", "#e74c3c", "#2ecc71", "#f39c12"]
wedges, texts, autotexts = ax2.pie(
    cat_revenue, labels=categories, autopct="%1.1f%%",
    colors=colors_pie, startangle=90, pctdistance=0.75
)
ax2.set_title("Revenue by Category", fontsize=12, fontweight="bold")

# ---- ROW 3, LEFT: Regional Comparison (Grouped Bar) ----
ax3 = fig.add_subplot(gs[2, 0:2])
x = np.arange(len(regions))
width = 0.35
ax3.bar(x - width/2, q3_sales, width, label="Q3", color="#3498db")
ax3.bar(x + width/2, q4_sales, width, label="Q4", color="#2ecc71")
ax3.set_xticks(x)
ax3.set_xticklabels(regions)
ax3.set_title("Regional Sales: Q3 vs Q4", fontsize=12, fontweight="bold")
ax3.set_ylabel("Sales ($K)")
ax3.legend()
ax3.grid(axis="y", alpha=0.3)

# ---- ROW 3, RIGHT: Churn Rate Trend (Line Chart) ----
ax4 = fig.add_subplot(gs[2, 2:4])
ax4.plot(months, churn_rate, marker="s", color="#e74c3c",
         linewidth=2, markersize=6)
ax4.fill_between(months, churn_rate, alpha=0.15, color="#e74c3c")
ax4.axhline(y=3.5, color="green", linestyle="--",
            linewidth=1, label="Target (3.5%)")
ax4.set_title("Monthly Churn Rate", fontsize=12, fontweight="bold")
ax4.set_ylabel("Churn Rate (%)")
ax4.set_xlabel("Month")
ax4.legend(loc="upper right")
ax4.grid(axis="y", alpha=0.3)

plt.show()
```

### Dashboard Design Explanation

| Dashboard Section | Purpose | Chart Type |
|---|---|---|
| **Row 1: KPI Cards** | Instant summary of key metrics | Text-based cards with change indicators |
| **Row 2 Left: Revenue Trend** | How revenue changes over time | Line chart with area fill |
| **Row 2 Right: Category Split** | Which categories drive revenue | Pie chart |
| **Row 3 Left: Regional Comparison** | Compare regions across quarters | Grouped bar chart |
| **Row 3 Right: Churn Rate** | Monitor customer retention health | Line chart with target reference line |

### Best Practices Applied
- **Information hierarchy:** KPIs at top, trends in middle, details at bottom.
- **Color coding:** Green for positive change, red for negative.
- **Reference lines:** Churn target line provides context.
- **Consistent styling:** Same font sizes, grid styles, and color palette throughout.
- **Grid layout:** `GridSpec` provides precise control over subplot placement.

---

## Q6. Explain the importance of colors in visualization. A city authority collects hourly traffic volume, cccident count, accident severity, location (junction-wise). Which visualization approach best reveals high-risk zones and peak hours? Explain with pros and cons of visualization approach you suggest.

### Importance of Colors in Visualization

Color is one of the most powerful visual channels in data visualization. It is a **pre-attentive attribute** --- the human brain processes color faster than text or shape, making it an extremely effective tool for encoding information.

#### Roles of Color in Visualization

1. **Encoding Quantitative Data (Sequential Palette):**
   - Uses a gradient from light to dark to represent low-to-high values.
   - Example: A heatmap where light yellow = low traffic, dark red = high traffic.
   - Palettes: `YlOrRd`, `viridis`, `Blues`.

2. **Encoding Categorical Data (Qualitative Palette):**
   - Uses distinct colors to differentiate categories.
   - Example: Different colors for each junction on a scatter plot.
   - Palettes: `Set2`, `tab10`, `Paired`.

3. **Encoding Diverging Data (Diverging Palette):**
   - Uses two contrasting hues meeting at a neutral midpoint.
   - Example: Accident severity from "minor" (blue) through "moderate" (white) to "fatal" (red).
   - Palettes: `RdBu`, `coolwarm`, `BrBG`.

4. **Drawing Attention (Highlighting):**
   - Use a bold color for the key data point and muted colors for everything else.
   - Example: Highlight the most dangerous junction in red while others are gray.

5. **Creating Visual Grouping:**
   - Same color signals "same category" (Gestalt principle of similarity).

#### Color Best Practices
- **Accessibility:** ~8% of men are colorblind. Always use colorblind-safe palettes (`viridis`, `cividis`) or add texture/pattern.
- **Limit the palette:** Use 5--7 colors maximum for categorical data.
- **Cultural associations:** Red = danger/stop; Green = safe/go. Leverage these conventions.
- **Avoid rainbow palettes:** They create artificial boundaries and are not perceptually uniform.

### Recommended Visualization Approach: Heatmap-Based Analysis

For the city traffic and accident dataset with dimensions of **hour (24 values)**, **junction/location (categorical)**, **traffic volume (quantitative)**, **accident count (quantitative)**, and **accident severity (ordinal)**, the best approach is a **heatmap combined with supplementary charts**.

#### Primary Visualization: Heatmap (Hour x Junction)

```python
import seaborn as sns
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

# ---- Simulated Data ----
np.random.seed(42)
junctions = ["Junction A", "Junction B", "Junction C",
             "Junction D", "Junction E"]
hours = list(range(24))  # 0 to 23

# Create accident count matrix (junctions x hours)
data = np.random.poisson(lam=3, size=(len(junctions), 24))
# Simulate peak hours (7-9 AM, 5-7 PM) with higher accidents
for h in [7, 8, 9, 17, 18, 19]:
    data[:, h] += np.random.randint(3, 8, size=len(junctions))
# Simulate high-risk junctions
data[1, :] += 2   # Junction B is high-risk
data[3, :] += 3   # Junction D is high-risk

df_heatmap = pd.DataFrame(data, index=junctions,
                          columns=[f"{h}:00" for h in hours])

# ---- Dashboard: Heatmap + Supporting Charts ----
fig, axes = plt.subplots(2, 2, figsize=(16, 10))
fig.suptitle("City Traffic & Accident Analysis Dashboard",
             fontsize=16, fontweight="bold")

# Chart 1: Heatmap - Accident Count by Junction and Hour
sns.heatmap(df_heatmap, annot=True, fmt="d", cmap="YlOrRd",
            linewidths=0.5, ax=axes[0, 0], cbar_kws={"label": "Accidents"})
axes[0, 0].set_title("Accident Heatmap: Junction x Hour")
axes[0, 0].set_xlabel("Hour of Day")
axes[0, 0].set_ylabel("Junction")

# Chart 2: Line Chart - Hourly Accident Trend (Aggregated)
hourly_total = df_heatmap.sum(axis=0)
axes[0, 1].plot(range(24), hourly_total.values, marker="o",
                color="crimson", linewidth=2)
axes[0, 1].axvspan(7, 9, alpha=0.2, color="red", label="Morning Peak")
axes[0, 1].axvspan(17, 19, alpha=0.2, color="orange", label="Evening Peak")
axes[0, 1].set_title("Hourly Accident Trend (All Junctions)")
axes[0, 1].set_xlabel("Hour of Day")
axes[0, 1].set_ylabel("Total Accidents")
axes[0, 1].set_xticks(range(0, 24, 2))
axes[0, 1].legend()
axes[0, 1].grid(alpha=0.3)

# Chart 3: Bar Chart - Total Accidents by Junction
junction_total = df_heatmap.sum(axis=1).sort_values(ascending=True)
colors = ["green" if v < junction_total.median()
          else "red" for v in junction_total.values]
axes[1, 0].barh(junction_total.index, junction_total.values, color=colors)
axes[1, 0].set_title("Total Accidents by Junction")
axes[1, 0].set_xlabel("Total Accidents")
axes[1, 0].axvline(x=junction_total.median(), color="blue",
                    linestyle="--", label="Median")
axes[1, 0].legend()

# Chart 4: Box Plot - Accident Severity Distribution by Junction
severity_data = pd.DataFrame({
    "Junction": np.repeat(junctions, 100),
    "Severity": np.concatenate([
        np.random.choice([1, 2, 3, 4, 5], size=100,
                         p=[0.3, 0.3, 0.2, 0.1, 0.1])
        for _ in junctions
    ])
})
# In seaborn 0.13+, palette without hue is deprecated; assign x to hue
# and disable the redundant legend.
sns.boxplot(data=severity_data, x="Junction", y="Severity",
            hue="Junction", palette="RdYlGn_r", legend=False,
            ax=axes[1, 1])
axes[1, 1].set_title("Accident Severity Distribution by Junction")
axes[1, 1].set_ylabel("Severity (1=Minor, 5=Fatal)")

plt.tight_layout()
plt.show()
```

### Why Heatmap is the Best Primary Visualization

The heatmap places **hours on one axis** and **junctions on the other**, with color intensity representing accident count. This creates a 2D matrix view where:
- **High-risk zones** appear as intensely colored rows (entire junctions).
- **Peak hours** appear as intensely colored columns.
- **Critical intersections** (specific junction + specific hour) appear as the darkest cells.

### Pros and Cons of the Heatmap Approach

| Pros | Cons |
|---|---|
| Displays two categorical dimensions (hour, junction) and one quantitative dimension (accidents) simultaneously | Cannot show more than one metric per cell without multiple heatmaps |
| Color intensity makes patterns immediately visible --- no need to read numbers | Exact values are hard to read without annotations (`annot=True`) |
| Scales well --- can show 24 hours x 50 junctions easily | Color perception varies across monitors and for colorblind users |
| Quickly reveals clusters of high-risk (dark red) zones | Sequential color palettes can obscure small differences |
| Peak hours appear as dark vertical bands, high-risk junctions as dark horizontal bands | Requires careful color palette selection; poor palette = misleading |
| Compact --- fits a lot of information in a small space | Assumes uniform time intervals; irregular data needs preprocessing |

### Supporting Visualizations and Their Roles

| Chart | Role | Why Needed |
|---|---|---|
| **Line chart (hourly trend)** | Shows aggregated temporal pattern | Reveals peak hours with highlighted bands |
| **Horizontal bar chart** | Ranks junctions by total accidents | Identifies the most dangerous junctions overall |
| **Box plot (severity)** | Shows distribution of accident severity per junction | Differentiates junctions with many minor vs. few severe accidents |

### Alternative Approaches Considered

1. **Scatter plot (hour vs. accident count, colored by junction):** Good for correlation but cluttered with many junctions.
2. **Choropleth/Geographic map:** Better for spatial awareness but requires GIS data and does not easily show the time dimension.
3. **Animated/interactive plots (Plotly):** Excellent for exploration but not suitable for static reports.

**Conclusion:** The heatmap-centered dashboard is the most effective approach because it simultaneously reveals high-risk zones (horizontal patterns), peak hours (vertical patterns), and critical combinations (individual dark cells) while remaining compact and interpretable.

---

## Q7. Write short notes on:

### a. Create Subplots with Line, Bar, and Histogram

Subplots allow multiple visualizations to be arranged in a single figure, enabling side-by-side comparison. Matplotlib provides `plt.subplots()` which returns a figure and an array of axes.

#### Key Concepts
- `plt.subplots(nrows, ncols)` creates a grid of subplots.
- Each subplot is accessed via `axes[row, col]` or `axes[index]` for 1D layouts.
- `plt.tight_layout()` prevents overlapping labels.
- Subplots share the figure but have independent axes, titles, and data.

#### Code Example

```python
import matplotlib.pyplot as plt
import numpy as np

# Sample Data
x = np.arange(1, 13)
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
sales = [15, 18, 22, 25, 30, 35, 33, 38, 42, 40, 45, 50]
categories = ["Electronics", "Clothing", "Food", "Books", "Sports"]
values = [4500, 3200, 2800, 1500, 2000]
exam_scores = np.random.normal(loc=65, scale=12, size=500)

# Create 1 row, 3 columns of subplots
fig, axes = plt.subplots(1, 3, figsize=(15, 5))

# ---- Subplot 1: Line Chart ----
axes[0].plot(months, sales, marker="o", color="teal",
             linewidth=2, markersize=6)
axes[0].set_title("Monthly Sales Trend", fontsize=13, fontweight="bold")
axes[0].set_xlabel("Month")
axes[0].set_ylabel("Sales (Units)")
axes[0].grid(axis="y", alpha=0.3)
axes[0].tick_params(axis="x", rotation=45)

# ---- Subplot 2: Bar Chart ----
bar_colors = ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6"]
axes[1].bar(categories, values, color=bar_colors, edgecolor="black")
axes[1].set_title("Sales by Category", fontsize=13, fontweight="bold")
axes[1].set_xlabel("Category")
axes[1].set_ylabel("Revenue ($)")
axes[1].tick_params(axis="x", rotation=30)

# ---- Subplot 3: Histogram ----
axes[2].hist(exam_scores, bins=20, color="skyblue",
             edgecolor="black", alpha=0.7)
axes[2].axvline(x=np.mean(exam_scores), color="red",
                linestyle="--", label=f"Mean: {np.mean(exam_scores):.1f}")
axes[2].set_title("Exam Score Distribution", fontsize=13, fontweight="bold")
axes[2].set_xlabel("Score")
axes[2].set_ylabel("Frequency")
axes[2].legend()

plt.tight_layout()
plt.show()
```

#### When to Use Each Chart
- **Line chart:** Best for continuous data over time (trends, growth).
- **Bar chart:** Best for comparing discrete categories.
- **Histogram:** Best for understanding the distribution (shape, spread, central tendency) of a continuous variable.

---

### b. Key Principles of Data Storytelling

Data storytelling is the practice of combining **data**, **visuals**, and **narrative** to communicate insights in a compelling and persuasive way. It goes beyond presenting numbers --- it provides context, meaning, and a call to action.

#### The Three Pillars of Data Storytelling

1. **Data (The Foundation):**
   - Accurate, clean, and relevant data is the starting point.
   - Statistical analysis identifies patterns, trends, and anomalies.
   - Without solid data, the story has no credibility.

2. **Visualization (The Evidence):**
   - Charts and graphs make abstract numbers tangible.
   - The right chart type amplifies the message (e.g., line for trends, bar for comparison).
   - Visuals should be clear, uncluttered, and follow design principles.

3. **Narrative (The Meaning):**
   - The narrative explains *why* the data matters.
   - It provides context: What happened? Why? What should we do?
   - A story has a beginning (context), middle (insight), and end (recommendation).

#### Key Principles

| Principle | Description |
|---|---|
| **Know your audience** | Tailor the depth and language to the audience --- executives want summaries, analysts want details. |
| **Lead with insight, not data** | Start with the key finding, then show the supporting data. Do not make the audience hunt for the point. |
| **Use the narrative arc** | Setup (context and question) --> Conflict (the problem or trend) --> Resolution (the insight and recommendation). |
| **Highlight what matters** | Use color, size, and annotations to draw attention to the key insight. Gray out less important elements. |
| **Provide context** | Show comparisons (vs. last year, vs. target, vs. competitors) so numbers have meaning. |
| **One chart, one message** | Each visualization should convey a single, clear point. Avoid overloading charts with multiple messages. |
| **Use progressive disclosure** | Start with the big picture, then allow drill-down into details. |
| **End with action** | Every data story should conclude with a recommendation or next step. |

#### Example Narrative Structure
> *"Customer churn increased by 15% last quarter (context). Analysis reveals that 72% of churned customers cited poor onboarding as the primary reason (insight). We recommend investing in an automated onboarding email sequence, projected to reduce churn by 10% (action)."*

---

### c. Visualization-Driven Insight Generation

Visualization-driven insight generation is the process of using visual representations of data to **discover patterns, anomalies, trends, and relationships** that may not be obvious from raw data or summary statistics alone. It is a cornerstone of exploratory data analysis (EDA).

#### How Visualization Drives Insights

1. **Pattern Recognition:**
   - Line charts reveal trends (upward, downward, seasonal, cyclical).
   - Scatter plots reveal correlations and clusters.
   - The human visual system is naturally adept at detecting patterns in spatial arrangements.

2. **Anomaly Detection:**
   - Box plots highlight outliers that deviate from the expected range.
   - Heatmaps reveal unexpected dark or light cells.
   - These anomalies often represent the most actionable insights (fraud, errors, opportunities).

3. **Distribution Understanding:**
   - Histograms and KDE plots reveal skewness, bimodality, and spread.
   - This helps in choosing the right statistical model and identifying data quality issues.

4. **Comparison and Ranking:**
   - Bar charts and grouped bar charts enable quick ranking and comparison.
   - "Which region performs best?" is instantly answered visually.

5. **Relationship Discovery:**
   - Scatter plots with regression lines reveal linear/nonlinear relationships.
   - Pair plots systematically explore all pairwise relationships in a dataset.
   - Heatmaps of correlation matrices quantify and visualize the strength of relationships.

#### Workflow for Visualization-Driven Insight Generation

```
Raw Data --> Clean Data --> Exploratory Visualization --> Identify Patterns
    --> Formulate Hypotheses --> Deeper Analysis --> Communicate Insights
```

#### Practical Example

```python
import seaborn as sns
import matplotlib.pyplot as plt

# Load dataset
df = sns.load_dataset("tips")

# Step 1: Distribution - Are tips normally distributed?
fig, axes = plt.subplots(1, 3, figsize=(15, 4))

sns.histplot(df["tip"], kde=True, ax=axes[0], color="steelblue")
axes[0].set_title("Tip Distribution")
# INSIGHT: Tips are right-skewed; most tips are small.

# Step 2: Relationship - Does total bill predict tip?
sns.scatterplot(data=df, x="total_bill", y="tip",
                hue="time", ax=axes[1])
axes[1].set_title("Tip vs Total Bill")
# INSIGHT: Positive correlation; dinner bills tend to be higher.

# Step 3: Comparison - Do smokers tip differently?
sns.boxplot(data=df, x="smoker", y="tip",
            palette="Set2", ax=axes[2])
axes[2].set_title("Tip by Smoker Status")
# INSIGHT: Similar medians, but smokers have more variability and outliers.

plt.tight_layout()
plt.show()
```

#### Types of Insights Generated Through Visualization

| Insight Type | Visualization Used | Example |
|---|---|---|
| **Trend** | Line chart | "Sales have grown 20% over 6 months" |
| **Outlier** | Box plot, scatter plot | "One store has 3x the average returns" |
| **Correlation** | Scatter plot, heatmap | "Temperature and ice cream sales are positively correlated" |
| **Distribution shape** | Histogram, KDE | "Income data is heavily right-skewed" |
| **Cluster** | Scatter plot, pair plot | "Three distinct customer segments emerge" |
| **Composition** | Pie chart, stacked bar | "Mobile accounts for 65% of web traffic" |
| **Comparison** | Bar chart, grouped bar | "Region North outperforms all other regions" |

**Key Takeaway:** Visualization is not just for presenting findings --- it is a **thinking tool**. The act of plotting data often reveals insights that no amount of reading tables or running queries would surface. This is why EDA with visualization is a critical first step in any data science project.

---
