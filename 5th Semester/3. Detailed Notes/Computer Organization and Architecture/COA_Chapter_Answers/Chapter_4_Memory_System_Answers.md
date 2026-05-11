# Chapter 4: Memory System

## TU IOE Exam-Ready Answers — CT 603

---

## Q1. Explain Memory Hierarchy and Why It Is Required [2+6 / 3+3 marks]

### Why Memory Hierarchy?

The ideal memory would be infinitely large, infinitely fast, and infinitely cheap — but this is impossible. There is a fundamental tradeoff:
- **Faster memory** → more expensive, smaller capacity
- **Larger memory** → cheaper, but slower

Memory hierarchy exploits **locality of reference** (programs tend to access the same data/nearby data repeatedly) to create an illusion of large, fast, cheap memory.

### Memory Hierarchy Diagram

```
                 +--------+
                 |  CPU   |
                 | Regs   |  ← Fastest, smallest, most expensive
                 +---+----+
                     |
                 +---+----+
                 |L1 Cache|  ← ~1-2 ns, KB
                 +---+----+
                     |
                 +---+----+
                 |L2 Cache|  ← ~3-10 ns, MB
                 +---+----+
                     |
                 +---+----+
                 |L3 Cache|  ← ~10-20 ns, MB
                 +---+----+
                     |
              +------+------+
              | Main Memory |  ← ~50-100 ns, GB
              | (RAM/DRAM)  |
              +------+------+
                     |
              +------+------+
              | Secondary   |  ← ~ms, TB
              | Storage     |
              | (SSD/HDD)   |
              +------+------+
                     |
              +------+------+
              | Tertiary    |  ← Slowest, largest, cheapest
              | (Tape/Cloud)|
              +-------------+

     ← Speed decreases      Capacity increases →
     ← Cost/bit increases   Cost/bit decreases →
```

---

## Q2. Write Characteristics of a Memory System [4 marks]

| Characteristic | Description |
|---|---|
| **Capacity** | Amount of data that can be stored (bits, bytes, KB, MB, GB) |
| **Access Time** | Time between presenting an address and getting the data |
| **Cycle Time** | Minimum time between two successive accesses (access time + recovery) |
| **Transfer Rate** | Rate at which data can be transferred to/from memory (bytes/sec) |
| **Access Method** | Sequential, Direct, Random, or Associative |
| **Volatility** | Volatile (loses data when power off — RAM) vs Non-volatile (ROM, SSD) |
| **Cost per bit** | Price per bit of storage |
| **Physical Type** | Semiconductor, Magnetic, Optical |
| **Unit of Transfer** | Word, Block, or Byte |
| **Location** | Internal (registers, cache, RAM) or External (disk, tape) |

---

## Q3. Explain Cache Memory Principles [3 marks]

**Cache memory** is a small, fast memory placed between the CPU and main memory to bridge the speed gap.

### Principle of Operation:

```
          +-----+          +-------+          +--------+
          | CPU |<-------->| Cache |<-------->| Main   |
          |     |  Fast    |       |  Slower  | Memory |
          +-----+          +-------+          +--------+
```

1. CPU requests data at an address
2. **Cache Hit:** If data is in cache → return immediately (fast)
3. **Cache Miss:** If data is NOT in cache → fetch from main memory → copy to cache → return to CPU
4. When a block is brought into cache, nearby data comes too (exploiting spatial locality)

**Hit Ratio:** h = (Number of hits) / (Total accesses)

**Average Access Time:**
```
T_avg = h × T_cache + (1 - h) × T_main_memory
```

Where h = hit ratio, T_cache = cache access time, T_main_memory = main memory access time

---

## Q4. Explain Cache Mapping Techniques [10 marks]

### Overview

Cache mapping determines **how main memory blocks are mapped to cache lines**.

Given:
- Main memory has **2^n blocks**
- Cache has **2^c lines** (where c < n)

Three techniques exist:

---

### (A) Direct Mapping

Each main memory block maps to exactly **one** specific cache line.

**Mapping function:** `Cache Line = (Main Memory Block Number) mod (Number of Cache Lines)`

```
  i = j mod m

  Where:
    i = cache line number
    j = main memory block number
    m = number of cache lines
```

**Address Structure:**

```
+----------+----------+-----------+
|   Tag    |   Line   |   Word   |
| (n-c-w)  |  (c bits)|  (w bits)|
+----------+----------+-----------+
```

**Diagram (8 blocks main memory, 4 cache lines):**

```
  Main Memory              Cache
  Block 0  --------+-----> Line 0
  Block 1  -----+--+-----> Line 1
  Block 2  --+--+--+-----> Line 2
  Block 3  --+--+--+-----> Line 3
  Block 4  --+--+--+-----> Line 0  (0 mod 4 = 0)
  Block 5  --+--+--+-----> Line 1  (1 mod 4 = 1)
  Block 6  --+--+--------> Line 2  (2 mod 4 = 2)
  Block 7  --+-----------> Line 3  (3 mod 4 = 3)
```

**Cache Line Structure:**
```
+-------+------+-----------+
| Valid | Tag  | Data Block |
| (1 bit)|     |           |
+-------+------+-----------+
```

**Advantages:**
- Simplest to implement
- Fastest lookup (check only one line)
- No replacement algorithm needed

**Disadvantages:**
- Conflict misses — two frequently used blocks mapping to same line keep evicting each other
- Low flexibility

---

### (B) Fully Associative Mapping

Any main memory block can go into **any** cache line.

**Address Structure:**

```
+------------------+-----------+
|       Tag        |   Word    |
|   (n-w bits)     |  (w bits) |
+------------------+-----------+
```

No line field needed — the entire block address is the tag.

**Diagram:**
```
  Main Memory              Cache
  Block 0  ----+------+--> Line 0
  Block 1  ----+------+--> Line 1
  Block 2  ----+------+--> Line 2
  Block 3  ----+------+--> Line 3
  Block 4  ----+------+--> (any line)
    ...        |      |
  Block N  ----+------+   Each block can go
                          to ANY cache line
```

**Lookup:** Compare the tag of the address with tags of ALL cache lines simultaneously (requires associative/CAM hardware).

**Advantages:**
- Most flexible — no conflict misses
- Maximum cache utilization

**Disadvantages:**
- Expensive (needs parallel comparators for all lines)
- Slow lookup for large caches
- **Requires replacement algorithm** (which line to evict when cache is full?)

---

### (C) Set Associative Mapping

**Compromise between direct and associative mapping.** Cache is divided into sets; each set contains k lines (k-way set associative).

**Mapping function:** `Set Number = (Block Number) mod (Number of Sets)`

Within a set, any line can hold the block (associative within the set).

```
  Number of Sets = (Total Cache Lines) / k
  where k = number of lines per set (associativity)
```

**Address Structure:**

```
+----------+----------+-----------+
|   Tag    |   Set    |   Word    |
|          | (s bits) |  (w bits) |
+----------+----------+-----------+
```

**Example: 2-way Set Associative (8 cache lines = 4 sets × 2 lines/set):**

```
  Main Memory              Cache
                         Set 0: [Line 0] [Line 1]
  Block 0  ----------->  Set 0  (0 mod 4)
  Block 1  ----------->  Set 1  (1 mod 4)
  Block 2  ----------->  Set 2  (2 mod 4)
  Block 3  ----------->  Set 3  (3 mod 4)
  Block 4  ----------->  Set 0  (4 mod 4)
  Block 5  ----------->  Set 1  (5 mod 4)
```

Within Set 0, Block 0 and Block 4 can coexist (in different lines within the set).

**Advantages:**
- Reduces conflict misses compared to direct mapping
- Less hardware than fully associative
- Good balance of performance and cost

**Disadvantages:**
- More complex than direct mapping
- Needs replacement algorithm within each set
- Slower than direct mapping (must compare k tags)

### Comparison of All Three

| Feature | Direct | Set Associative | Fully Associative |
|---|---|---|---|
| Flexibility | Low | Medium | High |
| Hardware cost | Low | Medium | High |
| Hit rate | Low | Medium-High | Highest |
| Lookup speed | Fastest | Medium | Slowest |
| Conflict misses | High | Low | None |
| Replacement needed | No | Within set | Yes |
| Comparators | 1 | k (ways) | All lines |

---

## Q5. Numerical: Direct Mapping Example [6 marks]

**Problem:** Main memory has 64 blocks, cache has 8 blocks. Show how mapping is performed when blocks 0, 1, 2, 3, 4, 8, 16, 24, 32, 40 are used.

**Formula:** Cache Line = Block Number mod 8

| Main Memory Block | Cache Line (Block mod 8) | Tag (Block / 8) |
|---|---|---|
| 0 | 0 mod 8 = **0** | 0 |
| 1 | 1 mod 8 = **1** | 0 |
| 2 | 2 mod 8 = **2** | 0 |
| 3 | 3 mod 8 = **3** | 0 |
| 4 | 4 mod 8 = **4** | 0 |
| 8 | 8 mod 8 = **0** | 1 |
| 16 | 16 mod 8 = **0** | 2 |
| 24 | 24 mod 8 = **0** | 3 |
| 32 | 32 mod 8 = **0** | 4 |
| 40 | 40 mod 8 = **0** | 5 |

**Observation:** Blocks 0, 8, 16, 24, 32, 40 all map to cache line 0 — only one can be in cache at a time! This demonstrates the **conflict miss** problem of direct mapping.

**Address Breakdown:**
- Total blocks = 64 → Block address = 6 bits
- Cache lines = 8 → Line field = 3 bits
- Tag = 6 - 3 = 3 bits

```
Address: [Tag (3 bits)] [Line (3 bits)] [Word offset]
Block 40: Tag=101, Line=000
Block 32: Tag=100, Line=000
```

---

## Q6. Second Numerical: 32 blocks main memory, 8 cache lines, 12 blocks used [4+6 marks]

**Given:** Main Memory = 32 blocks, Cache = 8 lines. 12 blocks of main memory are accessed.

**Formula:** Cache Line = Block mod 8

Let's say blocks 0, 1, 2, 3, 4, 5, 10, 15, 20, 25, 28, 31 are accessed:

| Block | Cache Line | Tag |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| 3 | 3 | 0 |
| 4 | 4 | 0 |
| 5 | 5 | 0 |
| 10 | 2 | 1 |
| 15 | 7 | 1 |
| 20 | 4 | 2 |
| 25 | 1 | 3 |
| 28 | 4 | 3 |
| 31 | 7 | 3 |

**Address bits:**
- 32 blocks → 5-bit block address
- 8 cache lines → 3-bit line field
- Tag = 5 - 3 = 2 bits

**Conflicts:** Blocks 2 & 10 conflict (both → line 2). Blocks 4, 20, 28 conflict (all → line 4).

---

## Q7. Explain Replacement Algorithms [8 marks]

Replacement algorithms are needed in **fully associative** and **set associative** mapping to decide which block to evict when the cache (or set) is full.

**Not needed in direct mapping** — each block has only one possible location, so the existing block is always replaced.

### (A) Least Recently Used (LRU)

**Principle:** Replace the block that has not been accessed for the longest time.
**Assumption:** Recently used data is likely to be used again soon (temporal locality).

**Implementation:** Maintain usage counters or a stack for each set.

**Example (2-way set associative, Set 0):**

```
Access sequence: A, B, C, A, D, B

Set 0 has 2 slots: [Slot 0] [Slot 1]

Step 1: Access A → Miss. Load A.     Set: [A, -]
Step 2: Access B → Miss. Load B.     Set: [A, B]       LRU=A
Step 3: Access C → Miss. Evict LRU(A). Set: [C, B]     LRU=B
Step 4: Access A → Miss. Evict LRU(B). Set: [C, A]     LRU=C
Step 5: Access D → Miss. Evict LRU(C). Set: [D, A]     LRU=A
Step 6: Access B → Miss. Evict LRU(A). Set: [D, B]     LRU=D

Hits: 0, Misses: 6
```

**Advantage:** Good performance — captures temporal locality well
**Disadvantage:** Complex to implement for high associativity (tracking all access times)

### (B) FIFO (First In, First Out)

**Principle:** Replace the block that has been in cache the longest (oldest).

```
Access sequence: A, B, C, A, D

Set: [Slot 0] [Slot 1]

Step 1: A → Miss. Load A.       Set: [A, -]    Queue: A
Step 2: B → Miss. Load B.       Set: [A, B]    Queue: A, B
Step 3: C → Miss. Evict A (oldest). Set: [C, B]  Queue: B, C
Step 4: A → Miss. Evict B (oldest). Set: [C, A]  Queue: C, A
Step 5: D → Miss. Evict C (oldest). Set: [D, A]  Queue: A, D
```

**Advantage:** Simple to implement (just a queue/circular pointer)
**Disadvantage:** May evict frequently used blocks (doesn't consider access pattern)

### (C) LFU (Least Frequently Used)

**Principle:** Replace the block with the fewest accesses.
**Implementation:** Maintain access counter for each cache line.

**Advantage:** Keeps frequently accessed data
**Disadvantage:** Counter overhead; old popular data may never be evicted

### (D) Random Replacement

**Principle:** Choose a random block to replace.
**Implementation:** Simple random number generator.

**Advantage:** Simplest to implement; no overhead
**Disadvantage:** Unpredictable performance; may evict important data

### Comparison

| Algorithm | Complexity | Performance | Overhead |
|---|---|---|---|
| LRU | High | Best | Usage tracking per line |
| FIFO | Low | Good | Simple queue |
| LFU | Medium | Good | Access counters |
| Random | Lowest | Acceptable | None |

---

## Q8. Explain Write Policies in Cache Memory [3+5 marks]

When data in cache is modified by the CPU, main memory must eventually be updated. The write policy determines when this happens.

### (A) Write-Through

```
  CPU --write--> Cache --write--> Main Memory
                (simultaneously)
```

- Every write to cache is **immediately** written to main memory too
- Main memory is always up-to-date

| Pros | Cons |
|---|---|
| Simple | Slow (every write goes to memory) |
| Memory always consistent | High memory bus traffic |
| Easy recovery from cache failure | Write buffer needed to reduce CPU stalls |

**Write Buffer:** Small queue between cache and memory. CPU writes to buffer (fast) and buffer writes to memory in background.

### (B) Write-Back (Copy-Back)

```
  CPU --write--> Cache (only)
                  |
                  | (dirty bit set to 1)
                  |
                  +-write to memory--> Main Memory
                    (only when block is evicted)
```

- Writes go **only to cache**; memory is updated **later** (when block is evicted/replaced)
- A **dirty bit** per cache line indicates if the block has been modified

| Pros | Cons |
|---|---|
| Fast writes (no memory access) | Complex implementation |
| Reduced memory bus traffic | Main memory may be stale |
| Multiple writes to same block → one memory write | Needs dirty bit tracking |
| Better performance | Recovery from failure is harder |

### Write Miss Policy

What happens when CPU writes to an address NOT in cache?

| Policy | Action |
|---|---|
| **Write Allocate (Fetch on Write)** | Load the block into cache, then write to cache. Used with write-back. |
| **Write No-Allocate (Write Around)** | Write directly to main memory without loading into cache. Used with write-through. |

### Summary Comparison

| Feature | Write-Through | Write-Back |
|---|---|---|
| Write speed | Slow | Fast |
| Memory traffic | High | Low |
| Consistency | Always | Only after eviction |
| Complexity | Simple | Complex |
| Dirty bit needed | No | Yes |
| Best used with | Write No-Allocate | Write Allocate |

---

## Q9. Why Replacement Algorithm Is Not Needed in Direct Mapping [2 marks]

In direct mapping, each main memory block has **exactly one** predetermined cache line (Block mod CacheLines). When a new block maps to an occupied line, the existing block is **always** replaced — there is no choice to make. Hence, no replacement algorithm is needed.

In contrast, associative and set-associative mapping allow blocks to go to **multiple** possible lines. When all candidate lines are full, we must **choose** which to evict — this requires a replacement algorithm (LRU, FIFO, etc.).

---

*Prepared for TU IOE COA Exam — Chapter 4: Memory System*
