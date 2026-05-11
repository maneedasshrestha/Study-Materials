# Chapter 8: Multiprocessor Systems

## TU IOE Exam-Ready Answers — CT 603

---

## Q1. Define Multiprocessor and List Its Characteristics [4 marks]

A **multiprocessor system** is a computer system with two or more CPUs that share access to a common main memory and I/O devices, working together under an integrated operating system.

### Characteristics of Multiprocessors:

1. **Multiple processors:** Two or more CPUs working together
2. **Shared memory:** Processors share a common address space
3. **Single OS:** One operating system manages all processors
4. **Tightly coupled:** Processors communicate through shared memory
5. **Parallel execution:** Multiple tasks execute simultaneously
6. **Increased throughput:** More work done per unit time
7. **Improved reliability:** If one processor fails, others continue (graceful degradation)
8. **Load balancing:** Work can be distributed across processors
9. **Inter-processor communication:** Via shared variables in memory
10. **Scalability:** Can add more processors to increase performance

---

## Q2. Differentiate Tightly-Coupled and Loosely-Coupled Multiprocessors [4 marks]

| Feature | Tightly-Coupled | Loosely-Coupled |
|---|---|---|
| **Memory** | Shared main memory | Each processor has private memory |
| **Communication** | Through shared memory (fast) | Through message passing (slower) |
| **OS** | Single shared OS | Each processor may have own OS |
| **Coupling** | High — processors closely connected | Low — processors independent |
| **Bus** | Shared bus or crossbar switch | Network/communication links |
| **Speed** | Faster communication | Slower communication |
| **Scalability** | Limited (bus bottleneck) | Better scalability |
| **Cost** | Higher (shared memory infrastructure) | Lower per node |
| **Failure impact** | Memory failure affects all | One node failure doesn't affect others |
| **Programming** | Shared variables (easier) | Message passing (harder) |
| **Example** | SMP (Symmetric Multiprocessor) | Cluster, distributed system |
| **Also called** | Shared memory multiprocessor | Distributed memory system |

### Tightly-Coupled Architecture:

```
  +------+   +------+   +------+
  | CPU1 |   | CPU2 |   | CPU3 |
  +--+---+   +--+---+   +--+---+
     |           |           |
  ===+===========+===========+=== Shared Bus
                 |
          +------+------+
          | Shared Main |
          |   Memory    |
          +------+------+
                 |
          +------+------+
          |  I/O Devices|
          +-------------+
```

### Loosely-Coupled Architecture:

```
  +----------+      +----------+      +----------+
  | CPU1     |      | CPU2     |      | CPU3     |
  | Local    |      | Local    |      | Local    |
  | Memory   |      | Memory   |      | Memory   |
  | Local I/O|      | Local I/O|      | Local I/O|
  +----+-----+      +----+-----+      +----+-----+
       |                  |                  |
  =====+==================+==================+====
              Message Passing Network
              (Interconnection Network)
```

---

## Q3. Compare and Contrast Interconnection Structures [5 marks]

### (A) Time-Shared (Common) Bus

```
  +------+  +------+  +------+  +------+
  | CPU1 |  | CPU2 |  | CPU3 |  | Mem  |
  +--+---+  +--+---+  +--+---+  +--+---+
     |          |          |         |
  ===+==========+==========+=========+=== Shared Bus
```

- Simplest and cheapest
- Only one transfer at a time → bottleneck
- Bus arbitration needed
- Does not scale well (limited processors)

### (B) Crossbar Switch

```
         M0    M1    M2    M3
         |     |     |     |
  P0 ----X-----X-----X-----X----
         |     |     |     |
  P1 ----X-----X-----X-----X----
         |     |     |     |
  P2 ----X-----X-----X-----X----
         |     |     |     |
  P3 ----X-----X-----X-----X----

  X = switch point (crosspoint)
```

- **Non-blocking:** Multiple simultaneous connections possible (P0→M2 and P1→M0 at same time)
- N×M crosspoints needed (N processors, M memories)
- **Expensive:** Hardware grows as N² — not scalable for large systems
- **Fast:** No contention unless two processors access same memory

### (C) Omega (Multistage) Switching Network

```
  Inputs     Stage 1     Stage 2     Stage 3     Outputs
   000 ---+--[2x2]--+--[2x2]--+--[2x2]--+--- 000
   001 ---+--switch--+--switch--+--switch--+--- 001
   010 ---+--[2x2]--+--[2x2]--+--[2x2]--+--- 010
   011 ---+--switch--+--switch--+--switch--+--- 011
   100 ---+--[2x2]--+--[2x2]--+--[2x2]--+--- 100
   101 ---+--switch--+--switch--+--switch--+--- 101
   110 ---+--[2x2]--+--[2x2]--+--[2x2]--+--- 110
   111 ---+--switch--+--switch--+--switch--+--- 111

  For N inputs: log₂N stages, each with N/2 switches
  8x8 network: 3 stages × 4 switches = 12 switches
```

**Routing algorithm:** Use destination bits — at stage i, examine bit i:
- If bit = 0 → route to upper output
- If bit = 1 → route to lower output

**Example:** Route from input 010 to output 110:
- Stage 1: bit₂ = 1 → lower output
- Stage 2: bit₁ = 1 → lower output
- Stage 3: bit₀ = 0 → upper output

- Fewer switches than crossbar: N/2 × log₂N (vs N² for crossbar)
- **Blocking possible:** Some simultaneous paths may conflict
- Good compromise between cost and performance

### (D) Hypercube

An n-dimensional hypercube connects 2^n processors. Each processor connects to n neighbors (differs by 1 bit in binary ID).

```
  2-Cube (4 nodes):        3-Cube (8 nodes):
    00 --- 01                 000----001
    |      |                  | \    | \
    10 --- 11                 010----011
                              |  100-|--101
                              | / |  | / |
                              110----111
```

- N processors, each has log₂N connections
- Diameter = log₂N (max hops between any two nodes)
- Good scalability; regular topology
- Used in large parallel computers

### Comparison Summary

| Feature | Bus | Crossbar | Omega | Hypercube |
|---|---|---|---|---|
| **Cost** | Lowest | Highest (N²) | Medium (N log N) | Medium |
| **Bandwidth** | Low | Highest | High | High |
| **Scalability** | Poor | Poor | Good | Good |
| **Blocking** | Yes (shared) | No (non-blocking) | Possible | No |
| **Complexity** | Low | High | Medium | Medium |
| **Max processors** | ~16 | ~64 | ~1024 | ~65536 |

---

## Q4. Explain Inter-Processor Communication and Synchronization [5 marks]

### Communication Methods:

**1. Shared Memory (Tightly-Coupled):**
- Processors communicate by reading/writing shared variables
- Fast but needs synchronization to avoid conflicts

**2. Message Passing (Loosely-Coupled):**
- Processors exchange data via send/receive messages
- No shared memory needed; explicit communication

### Synchronization Mechanisms:

**Problem:** When multiple processors access shared data, **race conditions** can occur.

**Example — Race Condition:**
```
  Shared variable: X = 10

  Processor 1:         Processor 2:
  Read X (=10)         Read X (=10)
  X = X + 1            X = X + 2
  Write X (=11)        Write X (=12)

  Final X = 12 or 11 (depends on timing) — WRONG! Should be 13.
```

**Solutions:**

### (A) Mutual Exclusion (Mutex/Lock)
```
  Lock(mutex)
    // Critical Section — only one processor at a time
    X = X + 1
  Unlock(mutex)
```

### (B) Test-and-Set Instruction
Hardware atomic instruction:
```
  function TestAndSet(lock):
    old_value = lock
    lock = 1        // These two operations are ATOMIC
    return old_value // (indivisible — cannot be interrupted)

  // Usage:
  while TestAndSet(lock) == 1:
    // busy wait (spin lock)
  // Critical section
  lock = 0  // Release
```

### (C) Semaphores
- **Binary semaphore:** Value 0 or 1 (like a mutex)
- **Counting semaphore:** Value ≥ 0 (controls access to N resources)
- Operations: `wait(S)` decrements; `signal(S)` increments
- If S < 0, process blocks (goes to sleep)

### (D) Barrier Synchronization
- All processors must reach the barrier before any can proceed
- Used to synchronize phases of parallel computation

```
  P1: compute...  → BARRIER → next phase...
  P2: compute...  → BARRIER → next phase...
  P3: compute...  → BARRIER → next phase...
  (all must arrive before any can pass)
```

---

## Q5. OS Configurations in Multiprocessor Systems [4 marks]

| Configuration | Description | Pros | Cons |
|---|---|---|---|
| **Master-Slave** | One processor (master) runs OS; others (slaves) run user processes. All system calls go to master. | Simple; easy to implement | Master is bottleneck; if master fails, system fails |
| **Separate (Partitioned)** | Each processor has its own OS copy and manages its own resources. | No bottleneck; independent | Poor resource utilization; difficult to share |
| **Symmetric (SMP)** | All processors are equal; any can run OS or user processes. Single OS copy with shared data structures. | Best utilization; load balanced; no bottleneck | Complex OS design; needs careful synchronization |

---

## Q6. Classification by Memory Organization [4 marks]

| Type | Name | Description |
|---|---|---|
| **UMA** | Uniform Memory Access | All processors have equal access time to all memory. Used in SMP. |
| **NUMA** | Non-Uniform Memory Access | Each processor has fast local memory and slower access to remote memory. |
| **COMA** | Cache-Only Memory Architecture | All memory acts as cache; data migrates to requesting processor. |
| **Distributed** | Distributed Memory | Each processor has only private local memory. Communication via messages. |

```
  UMA:                    NUMA:
  P1  P2  P3             P1+M1   P2+M2   P3+M3
   |   |   |              |        |        |
  ====BUS====            ===Network/Bus===
       |                  (local fast, remote slow)
    Shared M
```

---

## Q7. How Multiprocessors Increase Performance and Reliability [4 marks]

### Performance:
1. **Parallel execution:** Multiple processors work on different parts simultaneously
2. **Increased throughput:** More tasks completed per unit time
3. **Reduced execution time:** Large tasks divided among processors
4. **Load balancing:** Work distributed evenly across processors

### Reliability:
1. **Graceful degradation:** If one processor fails, remaining processors continue (reduced performance, not total failure)
2. **Redundancy:** Multiple processors provide inherent redundancy
3. **Fault tolerance:** Critical tasks can run on multiple processors
4. **No single point of failure:** Unlike single-processor systems

---

## Q8. Crossbar Switch vs Multistage Switching Network [3 marks]

| Feature | Crossbar Switch | Multistage (Omega) Network |
|---|---|---|
| **Switches needed** | N × M crosspoints | (N/2) × log₂N switches |
| **Cost** | High (O(N²)) | Moderate (O(N log N)) |
| **Blocking** | Non-blocking | Blocking possible |
| **Bandwidth** | Maximum | Lower than crossbar |
| **Scalability** | Poor (cost grows quadratically) | Better (cost grows N log N) |
| **Latency** | Single switch delay | log₂N switch delays |
| **Suitable for** | Small systems (< 64) | Medium-large systems |

---

## Q9. Hypercube Interconnection Network [4 marks]

A **hypercube** of dimension n connects **2^n processors**. Each processor is identified by an n-bit binary number. Two processors are connected if their IDs differ in exactly **one bit position**.

**Properties:**
- 2^n processors, each with n connections (links)
- Diameter = n (maximum hops between any two nodes)
- Total links = n × 2^(n-1)
- Bisection width = 2^(n-1)

**Examples:**

```
  1-cube (2 nodes):   0 --- 1

  2-cube (4 nodes):   00 --- 01
                       |      |
                       10 --- 11

  3-cube (8 nodes):   000----001
                       |\     |\
                       | 010----011
                       100-|--101
                        \  |   \|
                         110----111

  4-cube (16 nodes):  Connect two 3-cubes by adding
                       edges between corresponding nodes
```

**Routing example (010 → 110):**
- XOR: 010 XOR 110 = 100
- Bit 2 differs → traverse link on dimension 2
- Path: 010 → 110 (1 hop)

**Routing (001 → 110):**
- XOR: 001 XOR 110 = 111 (3 bits differ)
- Path: 001 → 011 → 010 → 110 (3 hops = diameter of 3-cube)

---

*Prepared for TU IOE COA Exam — Chapter 8: Multiprocessor Systems*
