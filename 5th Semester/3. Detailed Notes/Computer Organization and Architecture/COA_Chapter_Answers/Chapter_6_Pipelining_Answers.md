# Chapter 6: Pipelining and Parallel Processing

## TU IOE Exam-Ready Answers — CT 603

---

## Q1. What is Pipelining? How Does It Improve Performance? [2+6 marks]

**Pipelining** is a technique where multiple instructions are overlapped during execution. The processor is divided into stages, and each stage works on a different instruction simultaneously — like an assembly line in a factory.

**Without pipelining:** Each instruction completes all stages before the next begins.
**With pipelining:** Multiple instructions are in different stages at the same time.

### Performance Improvement:
- Without pipeline: n instructions × k stages × Δt = **n × k × Δt** time
- With pipeline: k×Δt (fill pipeline) + (n-1)×Δt (one result per cycle) = **(k + n - 1) × Δt**

**Speedup:**
```
S = Time without pipeline / Time with pipeline
  = (n × k × Δt) / ((k + n - 1) × Δt)
  = n × k / (k + n - 1)
```

**As n → ∞:** S ≈ k (speedup approaches the number of stages)

This proves that the **speedup factor equals the number of pipeline stages** for a large number of instructions.

---

## Q2. Describe Four-Stage Instruction Pipeline [4+6 marks]

The four stages are:

```
+-----+    +-----+    +-----+    +-----+
| FI  |--->| DI  |--->| EX  |--->| WB  |
|Fetch|    |Decode|   |Execute|  |Write |
|Instr|    |Instr |   |       |  |Back  |
+-----+    +-----+    +-----+    +-----+
```

| Stage | Name | Operation |
|---|---|---|
| **FI (Fetch Instruction)** | Instruction Fetch | Read instruction from memory using PC |
| **DI (Decode Instruction)** | Instruction Decode | Decode opcode; read source registers |
| **EX (Execute)** | Execute | ALU performs operation; calculate addresses |
| **WB (Write Back)** | Write Back | Write result to destination register/memory |

### Time-Space Diagram: 4 Stages, 6 Instructions

```
Stage   | T1 | T2 | T3 | T4 | T5 | T6 | T7 | T8 | T9 |
--------|----|----|----|----|----|----|----|----|-----|
FI      | I1 | I2 | I3 | I4 | I5 | I6 |    |    |     |
DI      |    | I1 | I2 | I3 | I4 | I5 | I6 |    |     |
EX      |    |    | I1 | I2 | I3 | I4 | I5 | I6 |     |
WB      |    |    |    | I1 | I2 | I3 | I4 | I5 | I6  |
```

**Without pipeline:** 6 instructions × 4 stages = 24 clock cycles
**With pipeline:** 4 + (6-1) = 9 clock cycles
**Speedup:** 24/9 = **2.67×**

**Key observations:**
- At time T4, all 4 stages are busy (pipeline is full)
- One instruction completes every clock cycle once pipeline is full
- Pipeline startup takes k-1 = 3 extra cycles

---

## Q3. Six-Stage Instruction Pipeline [10 marks]

```
+-----+    +-----+    +-----+    +-----+    +-----+    +-----+
| FI  |--->| DI  |--->| CO  |--->| FO  |--->| EX  |--->| WB  |
|Fetch|    |Decode|   |Calc  |   |Fetch |   |Execute|  |Write |
|Instr|    |Instr |   |Operand|  |Operand|  |       |  |Back  |
+-----+    +-----+    +-----+    +-----+    +-----+    +-----+
```

| Stage | Operation |
|---|---|
| **FI** | Fetch instruction from memory |
| **DI** | Decode instruction and check for branch |
| **CO** | Calculate operand address (effective address) |
| **FO** | Fetch operand from memory |
| **EX** | Execute operation in ALU |
| **WB** | Write result back to register/memory |

### Time-Space Diagram: 6 Stages, 4 Instructions

```
Stage | T1 | T2 | T3 | T4 | T5 | T6 | T7 | T8 | T9 |
------|----|----|----|----|----|----|----|----|-----|
FI    | I1 | I2 | I3 | I4 |    |    |    |    |     |
DI    |    | I1 | I2 | I3 | I4 |    |    |    |     |
CO    |    |    | I1 | I2 | I3 | I4 |    |    |     |
FO    |    |    |    | I1 | I2 | I3 | I4 |    |     |
EX    |    |    |    |    | I1 | I2 | I3 | I4 |     |
WB    |    |    |    |    |    | I1 | I2 | I3 | I4  |
```

**Without pipeline:** 4 × 6 = 24 cycles
**With pipeline:** 6 + (4-1) = 9 cycles
**Speedup:** 24/9 = **2.67×**

---

## Q4. Pipeline Hazards (Conflicts) [4+6 / 2+4+2 marks]

**Pipeline hazards** are situations that prevent the next instruction from executing in the next clock cycle, causing the pipeline to **stall** (insert bubbles).

### Three Types of Hazards:

---

### (A) Structural Hazards (Resource Conflicts)

**Cause:** Two instructions need the same hardware resource at the same time.

**Example:** Single memory port — instruction fetch (FI stage) and data fetch (FO stage) both need memory access in the same cycle.

```
Stage | T1 | T2 | T3 | T4 |
------|----|----|----|----|
FI    | I1 | I2 | I3 | ** |  ← I4 can't fetch (memory busy with I1's data)
DI    |    | I1 | I2 | I3 |
EX    |    |    | I1 | I2 |
MEM   |    |    |    | I1 |  ← I1 accessing memory
```

**Solutions:**
- Separate instruction and data memories (Harvard architecture)
- Duplicate hardware resources
- Pipeline stalling (insert bubbles)

---

### (B) Data Hazards (Data Dependencies)

**Cause:** An instruction depends on the result of a previous instruction that hasn't completed yet.

**Three types:**
1. **RAW (Read After Write)** — most common. Instruction reads a register before previous instruction writes to it.
2. **WAR (Write After Read)** — instruction writes before previous reads (rare in simple pipelines)
3. **WAW (Write After Write)** — two instructions write to same register (rare)

**Example (RAW):**
```
I1: ADD R1, R2, R3    ; R1 ← R2 + R3
I2: SUB R4, R1, R5    ; R4 ← R1 - R5  (needs R1 from I1!)

Stage | T1 | T2 | T3 | T4 | T5 | T6 |
------|----|----|----|----|----|----|
FI    | I1 | I2 |    |    |    |    |
DI    |    | I1 | I2 |    |    |    |  ← I2 reads R1 here
EX    |    |    | I1 | ** | I2 |    |  ← I1 computes R1 here
WB    |    |    |    | I1 |    | I2 |  ← I1 writes R1 here
```
I2 needs R1 at DI stage (T3), but I1 doesn't produce it until EX (T3) or WB (T4). **Stall needed!**

**Solutions:**
1. **Stalling/Bubbles:** Insert NOP cycles until data is available
2. **Data Forwarding (Bypassing):** Forward result from EX output directly to the input of the next instruction's EX stage, bypassing the register file
3. **Instruction Reordering:** Compiler rearranges instructions to fill delay slots with independent instructions

---

### (C) Control Hazards (Branch Hazards)

**Cause:** Branch instructions change the PC, but the pipeline has already fetched the next sequential instructions (which may be wrong).

**Example:**
```
I1: BEQ R1, R2, LABEL  ; Branch if R1 == R2
I2: ADD R3, R4, R5      ; ← Already fetched, but might not execute
I3: SUB R6, R7, R8      ; ← Already fetched, but might not execute
```

If branch is taken, I2 and I3 must be **flushed** from the pipeline (wasted work).

**Solutions:**
1. **Pipeline flush:** Discard wrong instructions after branch (penalty = pipeline stages before branch resolved)
2. **Branch prediction:**
   - Static: Assume branch not taken; or always taken
   - Dynamic: Use branch history table (BHT)
3. **Delayed branching:** Place useful instruction(s) after branch that execute regardless (branch delay slot)
4. **Branch target buffer (BTB):** Cache predicted target addresses

---

## Q5. Prove Speedup Equals Number of Stages [3+5 marks]

### Derivation:

**Definitions:**
- k = number of pipeline stages
- n = number of instructions
- Δt = clock cycle time (time for one stage)

**Without pipeline:**
```
T_sequential = n × k × Δt
```
(Each instruction takes k stages, executed one at a time)

**With pipeline:**
```
T_pipeline = k × Δt + (n - 1) × Δt = (k + n - 1) × Δt
```
(First instruction takes k cycles, then one instruction completes per cycle)

**Speedup:**
```
S = T_sequential / T_pipeline
  = (n × k × Δt) / ((k + n - 1) × Δt)
  = (n × k) / (k + n - 1)
```

**For large n (n >> k):**
```
S = (n × k) / (k + n - 1)
  ≈ (n × k) / n          [since n >> k, n-1 ≈ n]
  = k
```

**Therefore, the maximum speedup of a k-stage pipeline is k.**

This means a 4-stage pipeline can theoretically achieve **4× speedup** over non-pipelined execution.

**In practice,** speedup < k due to:
- Pipeline hazards (stalls reduce throughput)
- Unequal stage delays (clock cycle = slowest stage)
- Pipeline fill and drain time

---

## Q6. Explain Arithmetic Pipeline for Floating-Point Addition [7 marks]

An **arithmetic pipeline** divides a complex arithmetic operation into sub-operations, each performed by a different pipeline stage.

### Floating-Point Addition Pipeline (4 stages):

```
+----------+    +-----------+    +-----------+    +-----------+
| Compare  |    | Align     |    | Add       |    | Normalize |
| Exponents|--->| Mantissas |--->| Mantissas |--->| Result    |
| (Stage 1)|    | (Stage 2) |    | (Stage 3) |    | (Stage 4) |
+----------+    +-----------+    +-----------+    +-----------+
```

| Stage | Operation | Details |
|---|---|---|
| **Stage 1: Compare** | Compare exponents | Compute difference d = Ex - Ey; determine which is smaller |
| **Stage 2: Align** | Align mantissas | Shift smaller mantissa right by d positions |
| **Stage 3: Add** | Add/Subtract mantissas | Perform the arithmetic operation on aligned mantissas |
| **Stage 4: Normalize** | Normalize result | Shift result so leading bit is 1; adjust exponent accordingly |

### Time-Space Diagram:

```
Stage      | T1 | T2 | T3 | T4 | T5 | T6 | T7 |
-----------|----|----|----|----|----|----|-----|
Compare    | A  | B  | C  | D  |    |    |     |
Align      |    | A  | B  | C  | D  |    |     |
Add        |    |    | A  | B  | C  | D  |     |
Normalize  |    |    |    | A  | B  | C  | D   |
```

4 operations complete in 7 cycles instead of 4 × 4 = 16 cycles.

---

## Q7. Flynn's Classification of Computer Systems [4 marks]

Flynn's classification categorizes computer architectures based on the number of instruction streams and data streams:

```
                     Data Streams
                   Single    Multiple
              +----------+----------+
Instruction   |          |          |
Streams  S    |   SISD   |   SIMD   |
              |          |          |
              +----------+----------+
         M    |          |          |
              |   MISD   |   MIMD   |
              |          |          |
              +----------+----------+
```

| Type | Name | Description | Example |
|---|---|---|---|
| **SISD** | Single Instruction, Single Data | Traditional sequential processor. One instruction operates on one data at a time. | Classic Von Neumann machines, older PCs |
| **SIMD** | Single Instruction, Multiple Data | One instruction operates on multiple data simultaneously. | Vector processors, GPU (graphics), array processors |
| **MISD** | Multiple Instruction, Single Data | Multiple instructions operate on same data. Rarely implemented. | Systolic arrays (theoretical), fault-tolerant systems |
| **MIMD** | Multiple Instruction, Multiple Data | Multiple processors execute different instructions on different data. | Multiprocessors, multicomputers, clusters |

---

## Q8. RISC Has Ability to Use Efficient Instruction Pipeline — Justify [3 marks]

RISC processors are ideal for pipelining because:

1. **Fixed-length instructions:** All instructions are same size (e.g., 32 bits), making fetch stage constant-time and predictable
2. **Simple instruction format:** Few formats mean decode is fast and uniform
3. **Single-cycle execution:** Most instructions complete in one clock cycle, keeping pipeline balanced
4. **Load/Store architecture:** Only LOAD and STORE access memory; other instructions work register-to-register, simplifying pipeline design
5. **Large register set:** Reduces memory accesses, avoiding pipeline stalls due to memory latency
6. **Hardwired control:** Faster than microprogrammed control, reducing pipeline delays
7. **No complex addressing modes:** Simple effective address calculation means no variable-length pipeline stages

In contrast, CISC's variable-length instructions, complex addressing modes, and multi-cycle instructions make pipelining much harder.

---

*Prepared for TU IOE COA Exam — Chapter 6: Pipelining and Parallel Processing*
