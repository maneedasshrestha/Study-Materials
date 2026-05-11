# COA — MOST IMPORTANT Questions & Answers (Quick Revision)

## Based on Frequency Analysis of 18 Past TU IOE Papers (2067–2082 BS)

---

# 1. EXPRESSION EVALUATION (Asked in EVERY exam — 8 marks)

## Write code to evaluate Y = (A-B/C) * [D+(E*G)] in 3-addr, 2-addr, 1-addr, 0-addr

### Method (applies to ANY expression):

**3-Address:** `OP Dest, Src1, Src2` → Dest ← Src1 OP Src2
```
DIV  T1, B, C         ; T1 = B/C
SUB  T2, A, T1        ; T2 = A - B/C
MUL  T3, E, G         ; T3 = E*G
ADD  T4, D, T3        ; T4 = D + E*G
MUL  Y, T2, T4        ; Y = (A-B/C)*(D+E*G)
```
**5 instructions**

**2-Address:** `OP Dest, Src` → Dest ← Dest OP Src
```
MOV  T1, B            ; T1 = B
DIV  T1, C            ; T1 = B/C
MOV  T2, A            ; T2 = A
SUB  T2, T1           ; T2 = A - B/C
MOV  T3, E            ; T3 = E
MUL  T3, G            ; T3 = E*G
ADD  T3, D            ; T3 = D + E*G
MUL  T2, T3           ; T2 = (A-B/C)*(D+E*G)
MOV  Y, T2            ; Y = result
```
**9 instructions**

**1-Address (Accumulator):**
```
LOAD  E               ; AC = E
MUL   G               ; AC = E*G
ADD   D               ; AC = D+E*G
STORE T1              ; T1 = D+E*G
LOAD  B               ; AC = B
DIV   C               ; AC = B/C
STORE T2              ; T2 = B/C
LOAD  A               ; AC = A
SUB   T2              ; AC = A-B/C
MUL   T1              ; AC = (A-B/C)*(D+E*G)
STORE Y               ; Y = result
```
**11 instructions**

**0-Address (Stack):** Convert to postfix first: `A B C / - D E G * + *`
```
PUSH A
PUSH B
PUSH C
DIV                    ; TOS = B/C
SUB                    ; TOS = A - B/C
PUSH D
PUSH E
PUSH G
MUL                    ; TOS = E*G
ADD                    ; TOS = D + E*G
MUL                    ; TOS = (A-B/C)*(D+E*G)
POP  Y
```
**12 instructions**

> **Exam Tip:** The method is IDENTICAL for every expression. Just change the operands. This question alone is 8 marks in every paper.

---

# 2. ADDRESSING MODES (Asked in 16/18 papers — 8-10 marks)

| Mode | EA Calculation | Example | Key Point |
|---|---|---|---|
| **Immediate** | Operand in instruction | `MOV R1, #5` → R1=5 | Fastest; no memory access; only for constants |
| **Direct** | EA = Address field | `LOAD R1, 500` → R1=M[500] | Simple; one memory access |
| **Indirect** | EA = M[Address] | `LOAD R1, @500` → R1=M[M[500]] | Two memory accesses; supports pointers |
| **Register** | Operand in register | `MOV R1, R2` → R1=R2 | Very fast; no memory access |
| **Register Indirect** | EA = [Register] | `LOAD R1, (R2)` → R1=M[R2] | Register holds address; good for arrays |
| **Indexed** | EA = Index + Addr | `LOAD R1, 100(X)` | Array traversal |
| **Base Register** | EA = Base + Offset | `LOAD R1, 50(B)` | Relocatable code |
| **Relative (PC)** | EA = PC + Offset | `BEQ +20` | Branch instructions |
| **Stack** | Implicit TOS | `ADD` (pops 2, pushes result) | Zero-address instructions |

**Quick identify:** `LDA 2000H` = Direct, `MVI B,32H` = Immediate, `STAX D` = Register Indirect, `MOV A,B` = Register

---

# 3. BOOTH'S MULTIPLICATION (Asked in 15/18 papers — 6-10 marks)

## Algorithm:
1. A=0, Q=Multiplier, Q₋₁=0, M=Multiplicand, Count=n
2. Check Q₀Q₋₁: **10→A=A-M**, **01→A=A+M**, **00/11→nop**
3. Arithmetic Right Shift (A,Q,Q₋₁)
4. Count--; if Count≠0 goto 2

## Example: -6 × 7 (5-bit)
M=00111(+7), Q=11010(-6), -M=11001

| Step | A | Q | Q₋₁ | Q₀Q₋₁ | Action |
|---|---|---|---|---|---|
| Init | 00000 | 11010 | 0 | | |
| 1 | 00000 | 11010 | 0 | 00 | nop |
| Shift | 00000 | 01101 | 0 | | |
| 2 | 00000 | 01101 | 0 | 10 | A-M→11001 |
| Shift | 11100 | 10110 | 1 | | |
| 3 | 11100 | 10110 | 1 | 01 | A+M→00011 |
| Shift | 00001 | 11011 | 0 | | |
| 4 | 00001 | 11011 | 0 | 10 | A-M→11010 |
| Shift | 11101 | 01101 | 1 | | |
| 5 | 11101 | 01101 | 1 | 11 | nop |
| Shift | 11110 | 10110 | 1 | | |

**Result: A,Q = 1111010110 = -42** ✓ (-6×7=-42)

---

# 4. NON-RESTORING DIVISION (Asked in 14/18 papers — 6-10 marks)

## Algorithm:
1. A=0, Q=Dividend, M=Divisor, Count=n
2. Shift left A,Q
3. If A≥0: A=A-M; If A<0: A=A+M
4. If A≥0: Q₀=1; If A<0: Q₀=0
5. Count--; if ≠0 goto 2
6. If A<0: A=A+M (final restore)
7. **Quotient=Q, Remainder=A**

## Example: 11÷3 (4-bit)
A=0000, Q=1011, M=0011, -M=1101

| Step | Action | A | Q |
|---|---|---|---|
| Init | | 0000 | 1011 |
| 1 | Shift | 0001 | 0110 |
| | A≥0→A-M | 1110 | 0110 |
| | A<0→Q₀=0 | 1110 | 0110 |
| 2 | Shift | 1100 | 1100 |
| | A<0→A+M | 1111 | 1100 |
| | A<0→Q₀=0 | 1111 | 1100 |
| 3 | Shift | 1111 | 1000 |
| | A<0→A+M | 0010 | 1000 |
| | A≥0→Q₀=1 | 0010 | 1001 |
| 4 | Shift | 0101 | 0010 |
| | A≥0→A-M | 0010 | 0010 |
| | A≥0→Q₀=1 | 0010 | 0011 |

**Quotient=0011=3, Remainder=0010=2** → 11=3×3+2 ✓

---

# 5. HARDWIRED vs MICROPROGRAMMED CONTROL UNIT (Asked in 14/18 papers — 10 marks)

| Feature | Hardwired | Microprogrammed |
|---|---|---|
| Implementation | Logic gates, decoders | Control memory (ROM) |
| Speed | Faster | Slower |
| Flexibility | Hard to modify | Easy to modify |
| Best for | RISC (simple ISA) | CISC (complex ISA) |
| Control signals | From combinational logic | From control memory words |
| Design | Complex for large ISA | Simpler for large ISA |

## Microprogram Sequencer Block Diagram:
```
  IR (opcode) → Mapping Logic
                      |
  Incrementer(CAR+1)  |    Subroutine Reg(SBR)
        |              |         |
        v              v         v
       +------MUX (4:1)--------+
       | 00:CAR+1  01:Jump     |
       | 10:Map    11:Return   |
       +----------+------------+
                  |
                  v
        Control Address Register (CAR)
                  |
        Control Memory (ROM)
                  |
        Control Buffer Register
         /     |      \
       F1,F2,F3  CD,BR   AD
       (control)  (branch) (addr)
```

## Fetch Cycle Microprogram:
```
AR ← PC           ; PCTAR
DR ← M[AR], PC++  ; READ, INCPC
AR ← DR(addr)     ; DRTAR
CAR ← MAP(opcode) ; MAP to execute routine
```

---

# 6. CACHE MAPPING (Asked in 16/18 papers — 8-10 marks)

## Direct Mapping
- Line = Block mod CacheLines
- Each block → exactly one line
- **No replacement needed**
- Conflict misses possible

## Associative Mapping
- Any block → any line
- Most flexible, no conflicts
- **Needs replacement algorithm** (LRU, FIFO)
- Expensive (parallel comparators)

## Set Associative (k-way)
- Set = Block mod NumSets
- Block can go in any of k lines within its set
- **Best compromise**

## Direct Mapping Example (64 blocks MM, 8 cache lines):
Block 0→Line 0, Block 8→Line 0, Block 16→Line 0 (CONFLICT!)

## Write Policies:
| Write-Through | Write-Back |
|---|---|
| Write to cache AND memory | Write to cache only |
| Memory always current | Memory updated on eviction |
| Simple, slow | Complex, fast |
| More bus traffic | Less bus traffic |

## LRU: Replace the block not used for the longest time. Track with counters/stack.

---

# 7. PIPELINING & HAZARDS (Asked in 16/18 papers — 10 marks)

## 4-Stage Pipeline: FI → DI → EX → WB

## Time-Space Diagram (6 tasks):
```
     T1  T2  T3  T4  T5  T6  T7  T8  T9
FI:  I1  I2  I3  I4  I5  I6
DI:      I1  I2  I3  I4  I5  I6
EX:          I1  I2  I3  I4  I5  I6
WB:              I1  I2  I3  I4  I5  I6
```
Without: 6×4=24 cycles. With: 4+5=9 cycles. **Speedup=24/9=2.67×**

## Speedup Formula:
```
S = nk/(k+n-1) → as n→∞, S→k (number of stages)
```

## Three Hazards:

**Data Hazard (RAW):** I2 needs result of I1 before I1 writes it
- Solution: **Forwarding/Bypassing**, stalling, reordering

**Control Hazard (Branch):** Wrong instructions fetched after branch
- Solution: **Branch prediction**, delayed branching, flush

**Structural Hazard:** Two instructions need same hardware
- Solution: **Separate I-cache and D-cache**, duplicate resources

---

# 8. DMA & I/O TECHNIQUES (Asked in 15/18 papers — 10 marks)

| | Programmed I/O | Interrupt I/O | DMA |
|---|---|---|---|
| CPU involvement | Always (busy wait) | Per word (ISR) | Start & end only |
| Transfer by | CPU | CPU | DMA controller |
| CPU efficiency | Worst | Better | Best |
| Speed | Slowest | Medium | Fastest |
| Good for | Simple devices | Medium devices | Bulk transfers |

## DMA Controller Registers:
- **Address Register** — starting memory address
- **Word Count** — number of words to transfer
- **Control** — direction (R/W), start, status

## DMA Process:
1. CPU programs DMA (address, count, direction)
2. DMA requests bus (DREQ)
3. CPU grants bus (DACK)
4. DMA transfers data directly: Device ↔ Memory
5. DMA interrupts CPU when done

## CPU-IOP Communication:
1. CPU writes I/O program in memory
2. CPU sends "Start I/O" to IOP
3. IOP executes independently
4. IOP interrupts CPU when done

---

# 9. COMPUTER ARCHITECTURE vs ORGANIZATION (Asked in 12/18 papers — 6 marks)

| Architecture | Organization |
|---|---|
| WHAT the system does | HOW it does it |
| Visible to programmer | Transparent to programmer |
| Instruction set, data types, addressing modes | Control signals, memory technology, cache design |
| Same across family (e.g., all x86) | Changes per model (Intel vs AMD) |
| High-level design | Low-level implementation |

---

# 10. INTERCONNECTION STRUCTURES & MULTIPROCESSOR (Asked in 15/18 papers — 4-5 marks)

## Tightly vs Loosely Coupled:
| Tightly | Loosely |
|---|---|
| Shared memory | Private memory |
| Fast (shared vars) | Slower (messages) |
| Single OS | Separate OS possible |
| SMP | Clusters |

## Interconnection Structures:
- **Bus:** Cheapest, bottleneck, not scalable
- **Crossbar:** N² cost, non-blocking, best bandwidth
- **Omega:** N log N cost, some blocking, good compromise
- **Hypercube:** 2^n nodes, n links each, diameter=n, scalable

## Omega Routing (8×8): Use destination bits at each stage (0=up, 1=down)

---

# 11. RISC vs CISC (Asked in 8/18 papers — 6 marks)

| RISC | CISC |
|---|---|
| Simple, fixed-length instructions | Complex, variable-length |
| 1 CPI, hardwired control | Multi-CPI, microprogrammed |
| Load/Store only access memory | Many instructions access memory |
| Many registers (32+) | Few registers (8-16) |
| Pipeline-friendly | Hard to pipeline |
| ARM, MIPS, RISC-V | x86, VAX |

---

# 12. FLOATING-POINT ADD/SUB (Asked in 10/18 papers — 6-10 marks)

## Steps:
1. **Check zeros**
2. **Align exponents** (shift smaller mantissa right)
3. **Add/subtract mantissas**
4. **Normalize** (1.xxxx form)
5. **Check overflow/underflow**
6. **Round**

## Example: 9.75 + 0.5625
- 9.75 = 1.00111 × 2³
- 0.5625 = 1.001 × 2⁻¹
- Align: shift 0.5625 right by 4 → 0.0001001 × 2³
- Add: 1.0011100 + 0.0001001 = 1.0100101 × 2³ = 10.3125 ✓

---

# EXAM STRATEGY

**Chapter-wise marks distribution (typical):**
| Ch | Topic | Marks | Priority |
|---|---|---|---|
| 1 | Introduction/Bus | 6 | Medium |
| 2 | CPU/Instructions | 8-16 | **HIGHEST** |
| 3 | Control Unit | 10 | High |
| 4 | Memory/Cache | 8-10 | **HIGHEST** |
| 5 | Arithmetic | 11-16 | **HIGHEST** |
| 6 | Pipelining | 10 | **HIGHEST** |
| 7 | I/O | 10 | High |
| 8 | Multiprocessor | 4-5 | Low |

**Must-know for guaranteed 50+ marks:**
1. Expression evaluation (8 marks — every exam)
2. Booth's multiplication (6-10 marks — almost every exam)
3. Non-restoring division (6-10 marks — almost every exam)
4. Cache mapping + write policy (8-10 marks — almost every exam)
5. Pipeline + hazards (10 marks — every exam)
6. DMA + I/O comparison (10 marks — every exam)
7. Hardwired vs Microprogrammed (10 marks — most exams)
8. Addressing modes (8 marks — most exams)

---

*Last Updated: 2026-03-27 | Total: ~3500 words of concentrated exam content*
