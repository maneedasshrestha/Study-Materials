# Chapter 2: Central Processing Unit (CPU)

## Complete Exam-Ready Notes — TU IOE Computer Organization and Architecture

---

# Table of Contents

1. [CPU Components & Register Organization](#1-cpu-components--register-organization)
2. [Stack Organization](#2-stack-organization)
3. [Instruction Format](#3-instruction-format)
4. [Expression Evaluation in Different Instruction Formats](#4-expression-evaluation-in-different-instruction-formats)
5. [Addressing Modes](#5-addressing-modes)
6. [Identifying Addressing Modes in Instructions](#6-identifying-addressing-modes-in-instructions)
7. [Data Manipulation Instructions](#7-data-manipulation-instructions)
8. [ALU Design](#8-alu-design)
9. [Status Bits (Condition Codes)](#9-status-bits-condition-codes)
10. [Interrupts](#10-interrupts)
11. [RISC vs CISC Architecture](#11-risc-vs-cisc-architecture)

---

# 1. CPU Components & Register Organization

## 1.1 Components of CPU [2–6 marks]

The CPU (Central Processing Unit) is the brain of the computer. It consists of three major components:

```
+--------------------------------------------------+
|                      CPU                         |
|                                                  |
|  +------------+   +----------+   +------------+  |
|  |  Arithmetic |   | Control  |   | Registers  |  |
|  |  Logic Unit |   |  Unit    |   |            |  |
|  |   (ALU)     |   |  (CU)    |   |            |  |
|  +------+-----+   +----+-----+   +------+-----+  |
|         |              |                |         |
|         +--------------+----------------+         |
|                    Internal Bus                   |
+--------------------------------------------------+
          |                           |
     Data Bus                   Address Bus
          |                           |
      Memory / I/O Devices
```

### (a) Arithmetic Logic Unit (ALU)
- Performs all arithmetic operations (ADD, SUB, MUL, DIV)
- Performs all logical operations (AND, OR, NOT, XOR, shift, compare)
- Takes operands from registers, performs the operation, and stores the result back in a register or memory

### (b) Control Unit (CU)
- Directs and coordinates all CPU operations
- Fetches instructions from memory, decodes them, and generates control signals
- Controls the timing and sequencing of operations
- Manages data flow between CPU, memory, and I/O devices

### (c) Register Set
- High-speed storage locations inside the CPU
- Much faster than main memory
- Used to hold operands, addresses, intermediate results, and status information

---

## 1.2 General Organization of Registers in CPU [6 marks]

Registers in a CPU are organized into several categories based on their function:

```
+------------------------------------------------------------------+
|                    CPU REGISTER ORGANIZATION                     |
+------------------------------------------------------------------+
|                                                                  |
|  USER-VISIBLE REGISTERS         CONTROL & STATUS REGISTERS      |
|  +-----------------------+      +---------------------------+   |
|  | General Purpose (R0-Rn)|      | Program Counter (PC)      |   |
|  | Data Registers         |      | Instruction Register (IR) |   |
|  | Address Registers      |      | Memory Address Reg (MAR)  |   |
|  |   - Index Register     |      | Memory Buffer Reg (MBR)   |   |
|  |   - Stack Pointer (SP) |      | Status/Flag Register      |   |
|  |   - Base Register      |      +---------------------------+   |
|  +-----------------------+                                       |
+------------------------------------------------------------------+
```

### User-Visible Registers

| Register Type | Purpose |
|---|---|
| **General Purpose Registers (R0–Rn)** | Can be used for any purpose — hold operands, addresses, or intermediate results. Programmer can assign them freely. |
| **Data Registers** | Dedicated to holding data/operands only (e.g., accumulator). |
| **Address Registers** | Hold memory addresses for operand access. |
| **Index Register** | Used for indexed addressing; its value is added to an offset to compute the effective address. |
| **Stack Pointer (SP)** | Points to the top of the stack in memory. |
| **Base Register** | Holds the base address of a segment or data block. |

### Control and Status Registers

| Register | Purpose |
|---|---|
| **Program Counter (PC)** | Holds the address of the next instruction to be fetched. |
| **Instruction Register (IR)** | Holds the currently fetched instruction being decoded/executed. |
| **Memory Address Register (MAR)** | Holds the address of the memory location being accessed. |
| **Memory Buffer Register (MBR/MDR)** | Holds the data read from or to be written to memory. |
| **Status/Flag Register** | Contains condition code bits (Carry, Zero, Sign, Overflow). |

### Common Register Organization Diagram

```
                         Bus A (Source)          Bus B (Source)
                            |                       |
          +-----+-----+----+----+-----+-----+------+------+
          | R0  | R1  | R2 | R3 | R4  | R5  | R6   | R7   |
          +-----+-----+----+----+-----+-----+------+------+
                            |                       |
                         MUX A                   MUX B
                            |                       |
                            v                       v
                       +----+---+              +----+---+
                       | Input A|              | Input B|
                       +----+---+              +----+---+
                            |                       |
                            +----------+------------+
                                       |
                                  +----+----+
                                  |   ALU   |
                                  +----+----+
                                       |
                                   Output C
                                       |
                              +--------+--------+
                              | Destination Reg  |
                              +-----------------+
```

---

## 1.3 Operation of LD (Load) Instruction Under Various Addressing Modes [4 marks]

| Addressing Mode | Syntax | Operation | Example |
|---|---|---|---|
| **Immediate** | `LD R1, #5` | R1 ← 5 (operand is the value itself) | Load value 5 into R1 |
| **Direct** | `LD R1, 500` | R1 ← M[500] (operand is at memory address 500) | Load contents of address 500 into R1 |
| **Indirect** | `LD R1, @500` | R1 ← M[M[500]] (address 500 contains another address) | Address 500 holds 800; load M[800] into R1 |
| **Register** | `LD R1, R2` | R1 ← R2 (operand is in another register) | Copy R2 into R1 |
| **Register Indirect** | `LD R1, (R2)` | R1 ← M[R2] (R2 holds a memory address) | If R2=500, load M[500] into R1 |
| **Indexed** | `LD R1, 100(X)` | R1 ← M[100 + X] (offset + index register) | If X=400, load M[500] into R1 |
| **Base Register** | `LD R1, 50(B)` | R1 ← M[50 + B] (offset + base register) | If B=1000, load M[1050] into R1 |

---

# 2. Stack Organization

## 2.1 Stack Organization in CPU

A **stack** is a Last-In-First-Out (LIFO) storage structure. It can be implemented:

### (a) Register Stack (Internal)
- A set of registers within the CPU forming a stack
- Very fast, but limited in size

```
           +--------+
  SP ----> |  TOS   |  <-- Top of Stack
           +--------+
           |        |
           +--------+
           |        |
           +--------+
           |        |
           +--------+
           | Bottom |
           +--------+

  PUSH: SP ← SP + 1; Stack[SP] ← Data
  POP:  Data ← Stack[SP]; SP ← SP - 1
```

### (b) Memory Stack (External)
- Uses a portion of main memory as a stack
- SP register points to the current top of stack
- Larger capacity but slower than register stack

```
  Low Address
           +--------+
           |  ....  |
           +--------+
  SP ----> |  TOS   |  <-- Top of Stack (stack grows downward)
           +--------+
           |  Data  |
           +--------+
           |  Data  |
           +--------+
  High Address

  PUSH: SP ← SP - 1; M[SP] ← Data   (stack grows toward lower addresses)
  POP:  Data ← M[SP]; SP ← SP + 1
```

Stack is essential for:
- Subroutine calls (saving return addresses)
- Expression evaluation (0-address / postfix)
- Interrupt handling (saving processor state)

---

# 3. Instruction Format

## 3.1 What is Instruction Format? [4 marks]

An **instruction format** defines the layout (bit pattern) of a machine language instruction. It specifies how bits are divided into fields, and what each field represents.

### Most Common Fields in an Instruction [3 marks]

```
+----------+------------+------+------+------+
| Opcode   | Mode       | Reg  | Operand/    |
|          |            |      | Address     |
+----------+------------+------+-------------+
```

| Field | Description |
|---|---|
| **Opcode** | Specifies the operation to be performed (e.g., ADD, SUB, LOAD). |
| **Mode** | Specifies the addressing mode (immediate, direct, indirect, etc.). |
| **Register Reference** | Specifies which CPU register is involved. |
| **Operand / Address** | Contains the actual data (immediate) or the address of the operand. |

---

## 3.2 Types of Instruction Formats [4–6 marks]

Instructions are classified by the number of operand address fields:

### (a) 3-Address Instruction Format

```
+--------+--------+--------+--------+
| Opcode |  Dest  |  Src1  |  Src2  |
+--------+--------+--------+--------+
```

- **Format:** `OP Dest, Src1, Src2`
- **Meaning:** Dest ← Src1 OP Src2
- **Example:** `ADD R1, R2, R3` means R1 ← R2 + R3
- **Advantage:** Fewer instructions needed; preserves original operands
- **Disadvantage:** Longer instruction word (more bits per instruction)

### (b) 2-Address Instruction Format

```
+--------+--------+--------+
| Opcode |  Dest  |  Src   |
+--------+--------+--------+
```

- **Format:** `OP Dest, Src`
- **Meaning:** Dest ← Dest OP Src (one operand acts as both source and destination)
- **Example:** `ADD R1, R2` means R1 ← R1 + R2
- **Advantage:** Shorter instruction than 3-address
- **Disadvantage:** One source operand is destroyed (overwritten by result)

### (c) 1-Address Instruction Format

```
+--------+-----------+
| Opcode |  Operand  |
+--------+-----------+
```

- **Format:** `OP Operand`
- **Meaning:** Uses an implicit **Accumulator (AC)**. AC ← AC OP Operand
- **Example:** `ADD B` means AC ← AC + B
- **Advantage:** Short instructions
- **Disadvantage:** Requires many instructions; accumulator becomes a bottleneck

### (d) 0-Address Instruction Format

```
+--------+
| Opcode |
+--------+
```

- **Format:** `OP` (no explicit operand)
- **Meaning:** Operands are implicit — taken from the **top of the stack**
- **Example:** `ADD` means TOS ← TOS + (TOS-1) where TOS = Top of Stack
- **Advantage:** Very short instructions, compact code
- **Disadvantage:** All data must be pushed/popped from stack; needs conversion to postfix

---

# 4. Expression Evaluation in Different Instruction Formats

## METHOD (General Approach — Read This Carefully)

This is the **most frequently asked question** in IOE exams. The method is the same for every arithmetic expression. Only the expression changes.

### Step-by-step Approach:

1. **3-Address:** Each instruction can specify two sources and one destination. Use temporary variables (T1, T2, ...) to hold intermediate results. Usually takes the fewest instructions.

2. **2-Address:** Each instruction has the form `OP Dest, Src` where `Dest ← Dest OP Src`. The destination register is overwritten. You need `MOV` to preserve values. Takes more instructions than 3-address.

3. **1-Address:** Uses an implicit accumulator (AC). Instructions: `LOAD X` (AC←X), `STORE X` (M[X]←AC), `ADD X` (AC←AC+X), `SUB X` (AC←AC-X), `MUL X` (AC←AC×X), `DIV X` (AC←AC/X). Takes more instructions than 2-address.

4. **0-Address (Stack):** First convert the infix expression to **Reverse Polish Notation (RPN / Postfix)**. Then use `PUSH X` and operations like `ADD`, `SUB`, `MUL`, `DIV` which pop two operands from stack, compute, and push result.

---

## 4.1 Detailed Example: Y = ((A - B) + (C / D)) / (E * (F - G))

> **Note:** The expression "E(F-G)" in the question is interpreted as E × (F - G).

### Step 1: Identify sub-expressions

```
T1 = A - B
T2 = C / D
T3 = T1 + T2      i.e., (A-B) + (C/D)
T4 = F - G
T5 = E * T4       i.e., E * (F-G)
Y  = T3 / T5
```

---

### (a) 3-Address Instructions

Each instruction: `OP Dest, Src1, Src2` → Dest ← Src1 OP Src2

```
SUB  T1, A, B        ;  T1 ← A - B
DIV  T2, C, D        ;  T2 ← C / D
ADD  T3, T1, T2      ;  T3 ← T1 + T2  = (A-B)+(C/D)
SUB  T4, F, G        ;  T4 ← F - G
MUL  T5, E, T4       ;  T5 ← E * T4   = E*(F-G)
DIV  Y,  T3, T5      ;  Y  ← T3 / T5
```

**Total instructions: 6**

---

### (b) 2-Address Instructions

Each instruction: `OP Dest, Src` → Dest ← Dest OP Src

```
MOV  T1, A           ;  T1 ← A
SUB  T1, B           ;  T1 ← T1 - B  = A - B
MOV  T2, C           ;  T2 ← C
DIV  T2, D           ;  T2 ← T2 / D  = C / D
ADD  T1, T2          ;  T1 ← T1 + T2 = (A-B) + (C/D)
MOV  T3, F           ;  T3 ← F
SUB  T3, G           ;  T3 ← T3 - G  = F - G
MUL  T3, E           ;  T3 ← T3 * E  = E * (F-G)
DIV  T1, T3          ;  T1 ← T1 / T3
MOV  Y,  T1          ;  Y  ← T1
```

**Total instructions: 10**

---

### (c) 1-Address Instructions (Accumulator-based)

All operations use the implicit Accumulator (AC).

```
LOAD  A              ;  AC ← A
SUB   B              ;  AC ← AC - B       = A - B
STORE T1             ;  T1 ← AC           (save A-B)
LOAD  C              ;  AC ← C
DIV   D              ;  AC ← AC / D       = C / D
ADD   T1             ;  AC ← AC + T1      = (C/D) + (A-B)
STORE T2             ;  T2 ← AC           (save numerator)
LOAD  F              ;  AC ← F
SUB   G              ;  AC ← AC - G       = F - G
MUL   E              ;  AC ← AC * E       = (F-G) * E
STORE T3             ;  T3 ← AC           (save denominator)
LOAD  T2             ;  AC ← T2
DIV   T3             ;  AC ← AC / T3      = result
STORE Y              ;  Y  ← AC
```

**Total instructions: 14**

---

### (d) 0-Address Instructions (Stack-based)

**Step 1: Convert to Postfix (RPN)**

Infix: `((A - B) + (C / D)) / (E * (F - G))`

Postfix: `A B - C D / + E F G - * /`

**Step 2: Write stack instructions**

```
PUSH  A              ;  Stack: [A]
PUSH  B              ;  Stack: [A, B]
SUB                  ;  Pop B,A → push (A-B).    Stack: [(A-B)]
PUSH  C              ;  Stack: [(A-B), C]
PUSH  D              ;  Stack: [(A-B), C, D]
DIV                  ;  Pop D,C → push (C/D).    Stack: [(A-B), (C/D)]
ADD                  ;  Pop (C/D),(A-B) → push sum.  Stack: [(A-B)+(C/D)]
PUSH  E              ;  Stack: [(A-B)+(C/D), E]
PUSH  F              ;  Stack: [(A-B)+(C/D), E, F]
PUSH  G              ;  Stack: [(A-B)+(C/D), E, F, G]
SUB                  ;  Pop G,F → push (F-G).    Stack: [(A-B)+(C/D), E, (F-G)]
MUL                  ;  Pop (F-G),E → push E*(F-G).  Stack: [(A-B)+(C/D), E*(F-G)]
DIV                  ;  Pop E*(F-G), numerator → push result.  Stack: [Y]
POP   Y              ;  Y ← result
```

**Total instructions: 14**

---

# 5. Addressing Modes

## 5.1 Definition [2 marks]

An **addressing mode** is the technique used by an instruction to specify the location of an operand. The addressing mode field in an instruction tells the CPU how to interpret the address/operand field to find the actual data.

**Effective Address (EA):** The actual memory address of the operand after applying the addressing mode calculation.

---

## 5.2 Types of Addressing Modes [6–10 marks]

### (1) Immediate Addressing Mode

```
+--------+----------+
| Opcode | Operand  |   ← Operand IS the data
+--------+----------+
```

- **The operand field contains the actual data value itself** (not an address).
- EA: No memory reference needed for operand.
- **Example:** `MOV R1, #25` → R1 ← 25
- **Advantage:** No memory access needed; fastest mode.
- **Disadvantage:** Limited operand size (constrained by field width); only constants.

---

### (2) Direct (Absolute) Addressing Mode

```
+--------+----------+          +----------+
| Opcode | Address  | -------> | Operand  |   (in Memory)
+--------+----------+          +----------+
```

- The operand field contains the **memory address** where the data is located.
- EA = Address field of instruction.
- **Example:** `LOAD R1, 500` → R1 ← M[500]
- **Advantage:** Simple, single memory reference.
- **Disadvantage:** Limited address space (address field width limits range).

---

### (3) Indirect Addressing Mode

```
+--------+----------+       +-----------+       +----------+
| Opcode | Address  | ----> | Pointer   | ----> | Operand  |
+--------+----------+       +-----------+       +----------+
                            (Memory)             (Memory)
```

- The address field points to a memory location that **contains the address** of the actual operand.
- EA = M[Address field]  (two memory accesses required).
- **Example:** `LOAD R1, @500` → R1 ← M[M[500]]. If M[500] = 800, then R1 ← M[800].
- **Advantage:** Large address space; supports pointers and dynamic addressing.
- **Disadvantage:** Two memory accesses — slower.

---

### (4) Register Addressing Mode

```
+--------+------+
| Opcode | Reg  |   ← Operand is IN the register
+--------+------+
```

- The operand is in a **CPU register** specified by the instruction.
- EA: No memory access.
- **Example:** `MOV R1, R2` → R1 ← R2
- **Advantage:** Very fast (no memory access); short address field (few bits to specify register).
- **Disadvantage:** Limited number of registers; limited address space.

---

### (5) Register Indirect Addressing Mode

```
+--------+------+         +----------+
| Opcode | Reg  | ------> | Operand  |   (in Memory)
+--------+------+         +----------+
   Reg holds address
```

- The specified register contains the **memory address** of the operand.
- EA = Contents of Register.
- **Example:** `LOAD R1, (R2)` → R1 ← M[R2]. If R2=500, then R1 ← M[500].
- **Advantage:** Large address space via register; useful for pointers/arrays.
- **Disadvantage:** One extra memory access compared to register mode.

---

### (6) Displacement Addressing Modes

These combine a register value with an offset/displacement from the instruction to compute the effective address.

**General:** `EA = Register + Displacement`

#### (6a) Relative Addressing (PC-Relative)

- EA = **PC** + Displacement (offset from current instruction)
- Used in branch instructions for nearby jumps.
- **Example:** `BEQ +20` → Branch to PC + 20 if equal.
- **Advantage:** Position-independent code; short displacement field.
- **Disadvantage:** Limited range of displacement.

#### (6b) Base Register Addressing

- EA = **Base Register** + Displacement
- Base register holds the starting address of a data segment/block.
- **Example:** `LOAD R1, 100(R5)` → R1 ← M[R5 + 100]
- **Advantage:** Good for relocatable programs; access within a segment.
- **Disadvantage:** Limited displacement range.

#### (6c) Indexed Addressing

- EA = **Index Register** + Address field
- Index register value is added to the address in the instruction.
- Useful for accessing arrays: the address field = base of array, index register = element offset.
- **Example:** `LOAD R1, 1000(X)` → R1 ← M[1000 + X]. Incrementing X traverses the array.
- **Advantage:** Ideal for iterating through arrays and tables.
- **Disadvantage:** Extra addition required to compute EA.

---

### (7) Stack Addressing Mode

- Operand is implicitly at the **top of the stack** (no address field needed).
- Operations: PUSH, POP, and zero-address arithmetic (ADD, SUB, etc.)
- **Example:** `ADD` → TOS ← TOS + (TOS - 1)
- **Advantage:** Very compact instructions (no operand field).
- **Disadvantage:** Limited access (only top of stack); all data must be pushed first.

---

## 5.3 Comparison of Addressing Modes

| Addressing Mode | EA Calculation | Memory Refs for Operand | Speed | Use Case |
|---|---|---|---|---|
| Immediate | Operand in instruction | 0 | Fastest | Constants |
| Register | Operand in register | 0 | Very Fast | Frequently used variables |
| Direct | EA = Address | 1 | Moderate | Global variables |
| Register Indirect | EA = [Register] | 1 | Moderate | Pointers, arrays |
| Indirect | EA = M[Address] | 2 | Slow | Pointers to pointers |
| Indexed | EA = Index + Address | 1 | Moderate | Array access |
| Base Register | EA = Base + Offset | 1 | Moderate | Segment access |
| Relative | EA = PC + Offset | 1 | Moderate | Branch instructions |
| Stack | Implicit (TOS) | 0 | Fast | Expression evaluation |

---

# 6. Identifying Addressing Modes in Instructions

## Which addressing modes are used in: LDA 2000H, MVI B 32H, STAX D, MOV A B? [4 marks]

| Instruction | Meaning | Addressing Mode | Explanation |
|---|---|---|---|
| **LDA 2000H** | Load Accumulator from memory address 2000H. A ← M[2000H] | **Direct Addressing** | The instruction directly specifies the memory address (2000H) where the operand is stored. |
| **MVI B, 32H** | Move immediate value 32H into register B. B ← 32H | **Immediate Addressing** | The operand (32H) is specified directly in the instruction itself, not fetched from memory. |
| **STAX D** | Store Accumulator indirect via register pair D-E. M[DE] ← A | **Register Indirect Addressing** | The register pair D-E holds the memory address where the accumulator's content will be stored. |
| **MOV A, B** | Move contents of register B to register A. A ← B | **Register Addressing** | Both source (B) and destination (A) are CPU registers. No memory address is involved. |

---

# 7. Data Manipulation Instructions

## 7.1 Types of Instructions [3 marks]

Computer instructions are broadly classified into three categories:

1. **Data Transfer Instructions** — Move data between registers, memory, and I/O
2. **Data Manipulation Instructions** — Perform arithmetic, logical, and shift operations on data
3. **Program Control Instructions** — Change the flow of program execution (branch, jump, call, return)

---

## 7.2 Data Transfer Instructions [4–6 marks]

These instructions move data between different locations without modifying the data.

| Instruction | Meaning | Example |
|---|---|---|
| **LOAD** | Transfer from memory to register | `LOAD R1, 500` → R1 ← M[500] |
| **STORE** | Transfer from register to memory | `STORE R1, 500` → M[500] ← R1 |
| **MOV** | Transfer between registers (or reg ↔ memory) | `MOV R1, R2` → R1 ← R2 |
| **PUSH** | Push data onto stack | `PUSH R1` → Stack ← R1; SP ← SP-1 |
| **POP** | Pop data from stack | `POP R1` → R1 ← Stack; SP ← SP+1 |
| **IN** | Input from I/O port to register | `IN R1, PORT` |
| **OUT** | Output from register to I/O port | `OUT PORT, R1` |
| **EXCHANGE** | Swap contents of two locations | `XCHG R1, R2` → R1 ↔ R2 |

### Difference between Immediate and Direct Addressing (in Data Transfer context)

| Feature | Immediate | Direct |
|---|---|---|
| Operand location | In the instruction itself | In memory at the specified address |
| Memory access for data | None | One access |
| Example | `MVI A, 05H` (A ← 05H) | `LDA 2000H` (A ← M[2000H]) |
| Speed | Faster | Slower |
| Use | Loading constants | Loading variables from memory |

---

## 7.3 Data Manipulation Instructions (Three Types) [8 marks]

### (A) Arithmetic Instructions

Perform arithmetic computations on numeric data.

| Instruction | Meaning | Example |
|---|---|---|
| **ADD** | Add two operands | `ADD R1, R2` → R1 ← R1 + R2 |
| **SUB** | Subtract | `SUB R1, R2` → R1 ← R1 - R2 |
| **MUL** | Multiply | `MUL R1, R2` → R1 ← R1 × R2 |
| **DIV** | Divide | `DIV R1, R2` → R1 ← R1 / R2 |
| **INCREMENT** | Add 1 | `INC R1` → R1 ← R1 + 1 |
| **DECREMENT** | Subtract 1 | `DEC R1` → R1 ← R1 - 1 |
| **NEGATE** | 2's complement | `NEG R1` → R1 ← -R1 |
| **ADDC** | Add with carry | `ADDC R1, R2` → R1 ← R1 + R2 + Carry |

---

### (B) Logical and Bit Manipulation Instructions [6–8 marks]

Perform bitwise operations on data. These operate on individual bits of the operand.

| Instruction | Meaning | Example |
|---|---|---|
| **AND** | Bitwise AND | `AND R1, R2` → R1 ← R1 AND R2 |
| **OR** | Bitwise OR | `OR R1, R2` → R1 ← R1 OR R2 |
| **XOR** | Bitwise Exclusive OR | `XOR R1, R2` → R1 ← R1 XOR R2 |
| **NOT / COMPLEMENT** | Bitwise complement (1's comp) | `NOT R1` → R1 ← ~R1 |
| **COMPARE** | Compare two values (set flags) | `CMP R1, R2` → sets Zero, Carry flags |
| **TEST** | AND without storing result (only flags) | `TEST R1, R2` → sets flags based on R1 AND R2 |
| **SET** | Set a specific bit to 1 | `SET R1, 3` → Bit 3 of R1 ← 1 |
| **CLEAR** | Clear a specific bit to 0 | `CLR R1, 3` → Bit 3 of R1 ← 0 |

**Example of AND (Masking):**
```
  R1 = 1 0 1 1  0 1 1 0
  R2 = 0 0 0 0  1 1 1 1   (mask to extract lower nibble)
  --------------------------
  AND= 0 0 0 0  0 1 1 0   → Lower 4 bits extracted
```

**Example of XOR (Toggle bits):**
```
  R1 = 1 0 1 1  0 1 1 0
  R2 = 1 1 1 1  0 0 0 0   (toggle upper nibble)
  --------------------------
  XOR= 0 1 0 0  0 1 1 0   → Upper 4 bits toggled
```

---

### (C) Shift Instructions

Move bits within a register left or right.

| Instruction | Operation | Example (8-bit, value = 10110011) |
|---|---|---|
| **Logical Shift Left (SHL)** | Shift bits left, fill 0 on right. MSB goes to Carry. | `01100110`, C=1 |
| **Logical Shift Right (SHR)** | Shift bits right, fill 0 on left. LSB goes to Carry. | `01011001`, C=1 |
| **Arithmetic Shift Left (ASHL)** | Same as logical shift left | `01100110`, C=1 |
| **Arithmetic Shift Right (ASHR)** | Shift right, **preserve sign bit** (MSB). LSB goes to Carry. | `11011001`, C=1 |
| **Rotate Left (ROL)** | Shift left, MSB wraps around to LSB position. | `01100111` |
| **Rotate Right (ROR)** | Shift right, LSB wraps around to MSB position. | `11011001` |
| **Rotate Left through Carry (RLC)** | MSB → Carry, old Carry → LSB | Depends on old Carry |
| **Rotate Right through Carry (RRC)** | LSB → Carry, old Carry → MSB | Depends on old Carry |

```
Logical Shift Left:       C ← [MSB ... LSB] ← 0
Logical Shift Right:      0 → [MSB ... LSB] → C
Arithmetic Shift Right:   [MSB] → [MSB ... LSB] → C   (sign preserved)
Rotate Left:              [MSB ... LSB] ← MSB wraps to LSB
Rotate Right:             LSB wraps to MSB → [MSB ... LSB]
```

**Applications of Shift:**
- Shift left by 1 = Multiply by 2
- Shift right by 1 = Divide by 2
- Used in serial data transfer, floating point operations, and multiplication algorithms

---

# 8. ALU Design

## 8.1 Stages of ALU Design

The ALU is designed in stages:
1. **Define the operations** the ALU must perform (ADD, SUB, AND, OR, XOR, etc.)
2. **Design a 1-bit ALU slice** that can perform all required operations on 1-bit inputs
3. **Use a multiplexer** to select the desired operation's output based on control/select lines
4. **Cascade n 1-bit ALU slices** to form an n-bit ALU (carry chain connects them)

---

## 8.2 Design of 1-Bit ALU (Addition, AND, OR, XOR) [4+4 = 8 marks]

### Required Operations (1-bit inputs A, B):
- **AND:** Result = A AND B
- **OR:** Result = A OR B
- **XOR:** Result = A XOR B
- **ADD:** Sum and Carry using Full Adder (inputs A, B, Cin → Sum, Cout)

### Block Diagram:

```
  A ----+-------+-------+-------+-------+
        |       |       |       |       |
  B ----+--+----+--+----+--+----+--+    |
        |  |    |  |    |  |    |  |    |
      +---+--+ | +---+ | +---+ | +--------+
      | AND  | | | OR | | |XOR| | | Full   |
      | Gate | | |Gate| | |Gate| | | Adder  |
      +--+---+ | +-+-+ | +-+-+ | +--+--+--+
         |     |   |    |   |   |    |  |
  Cin ---+-----+---+----+---+---+----+  |
         |         |        |        |   |
         |         |        |        |  Cout
         v         v        v        v
       +----+----+----+----+----+----+----+
       |         4 x 1 MULTIPLEXER        |
       |                                   |
       |  S1  S0  (Select lines)          |
       +----------------+-----------------+
                        |
                     Output (Result)

  Select Lines:
    S1 S0 = 00 → AND
    S1 S0 = 01 → OR
    S1 S0 = 10 → XOR
    S1 S0 = 11 → ADD (Sum bit)
```

### Full Adder (for the ADD operation):
```
  Sum  = A XOR B XOR Cin
  Cout = (A AND B) OR (Cin AND (A XOR B))
```

### Truth Table for 1-bit ALU:

| S1 | S0 | Operation | Output |
|---|---|---|---|
| 0 | 0 | AND | A · B |
| 0 | 1 | OR | A + B |
| 1 | 0 | XOR | A ⊕ B |
| 1 | 1 | ADD | A ⊕ B ⊕ Cin (with Cout) |

---

# 9. Status Bits (Condition Codes)

## 9.1 Status Bits in CPU [4 marks]

The **status register** (also called the flag register or condition code register) contains bits that are set or cleared based on the result of ALU operations. These bits are used by conditional branch instructions.

```
+------+------+------+------+------+------+------+------+
|      |      |      |      |  C   |  S   |  Z   |  V   |
+------+------+------+------+------+------+------+------+
  Bit 7  Bit 6  Bit 5  Bit 4 Carry  Sign   Zero  Overflow
```

| Status Bit | Name | Set When |
|---|---|---|
| **C (Carry)** | Carry Flag | There is a carry out of the MSB during addition or a borrow during subtraction. Used for unsigned arithmetic. |
| **Z (Zero)** | Zero Flag | The result of the operation is zero (all bits = 0). |
| **S (Sign)** | Sign Flag | The MSB (sign bit) of the result is 1, indicating a negative number in signed representation. |
| **V (Overflow)** | Overflow Flag | Arithmetic overflow occurs — the result is too large to be represented. Detected when carry into MSB ≠ carry out of MSB. Used for signed arithmetic. |

### Example:

```
  8-bit addition:  0111 1111  (+127)
                 + 0000 0001  (+1)
                 -----------
                   1000 0000  (-128 in signed!)

  C = 0 (no carry out of bit 7)
  Z = 0 (result ≠ 0)
  S = 1 (MSB = 1, result appears negative)
  V = 1 (OVERFLOW: two positive numbers gave a negative result)
```

### How Status Bits are Used:

```
CMP  R1, R2          ; Compares by computing R1 - R2 and setting flags
BEQ  LABEL           ; Branch if Z=1 (R1 == R2)
BNE  LABEL           ; Branch if Z=0 (R1 ≠ R2)
BGT  LABEL           ; Branch if S=0 and Z=0 (R1 > R2, signed)
BCS  LABEL           ; Branch if C=1 (unsigned overflow / borrow)
BVS  LABEL           ; Branch if V=1 (signed overflow)
```

---

# 10. Interrupts

## 10.1 What are Interrupts? [4–6 marks]

An **interrupt** is a signal that temporarily halts the current program execution to handle a higher-priority event. After the event is serviced, normal execution resumes.

### Interrupt Processing Steps:

```
1. Current instruction completes execution.
2. CPU saves the current state (PC, status register, registers) onto the stack.
3. CPU identifies the source of the interrupt.
4. CPU loads the address of the Interrupt Service Routine (ISR) into the PC.
5. ISR executes and handles the interrupt.
6. ISR executes RETURN FROM INTERRUPT instruction.
7. CPU restores the saved state from the stack.
8. Normal program execution resumes from where it was interrupted.
```

### Types of Interrupts:

```
                      INTERRUPTS
                     /          \
              Hardware           Software
              /      \               |
        External   Internal     Programmed
        (I/O,      (Overflow,   (INT, TRAP,
         Timer)    Div by 0)    System Call)
```

| Type | Description | Example |
|---|---|---|
| **Hardware External** | Generated by external devices | I/O device ready, timer, keyboard press |
| **Hardware Internal (Traps)** | Generated by CPU due to error conditions | Division by zero, overflow, invalid opcode |
| **Software** | Generated by program instructions | INT instruction, system calls (SVC) |
| **Maskable** | Can be disabled/enabled by the programmer | Most I/O interrupts |
| **Non-Maskable (NMI)** | Cannot be disabled; always serviced | Power failure, critical hardware error |

### Interrupt Priority:
When multiple interrupts occur simultaneously, a priority scheme determines which is serviced first:
- **Daisy-chain (serial) priority** — devices connected in series; closest to CPU has highest priority
- **Parallel priority** — priority encoder determines the highest-priority interrupt
- **Software polling** — CPU checks each device in a predefined order

---

# 11. RISC vs CISC Architecture

## 11.1 Differentiate RISC and CISC [6 marks]

| Feature | RISC (Reduced Instruction Set Computer) | CISC (Complex Instruction Set Computer) |
|---|---|---|
| **Instruction set** | Small, simple instruction set | Large, complex instruction set |
| **Instruction length** | Fixed length (e.g., 32-bit) | Variable length |
| **Instruction execution** | Most execute in 1 clock cycle | Instructions take multiple clock cycles |
| **Addressing modes** | Few (typically 3–5) | Many (12–24) |
| **Instruction format** | Few formats (usually 1–2) | Many formats |
| **Register set** | Large number of general-purpose registers (32–192) | Fewer registers (8–24) |
| **Memory access** | Only LOAD and STORE access memory (Load/Store architecture) | Many instruction types can access memory |
| **Control unit** | Hardwired control (faster) | Microprogrammed control (flexible) |
| **Pipelining** | Highly optimized for pipelining (fixed-length instructions help) | Difficult to pipeline (variable-length instructions) |
| **Code size** | Larger (more instructions needed) | Smaller (complex instructions do more per instruction) |
| **Compiler complexity** | Complex compiler needed (must optimize with simple instructions) | Simpler compiler (hardware handles complexity) |
| **CPI** | CPI ≈ 1 (Clocks Per Instruction) | CPI > 1 (multiple clocks per instruction) |
| **Examples** | ARM, MIPS, SPARC, RISC-V, PowerPC | x86 (Intel, AMD), VAX, Motorola 68000 |

### Key Design Philosophies:

**RISC Philosophy:**
- Keep instructions simple so each executes in one clock cycle
- Move complexity to the compiler (software)
- Use registers heavily (register-to-register operations)
- Only LOAD/STORE instructions access memory
- Optimize for pipelining

**CISC Philosophy:**
- Provide powerful instructions that do more work per instruction
- Reduce the semantic gap between high-level languages and machine code
- Move complexity to hardware (microcode)
- Allow memory operands in most instructions
- Minimize code size and number of instructions per program

### Performance Comparison:

```
Program Execution Time = Instruction Count × CPI × Clock Cycle Time

RISC: More instructions × Low CPI (≈1) × Short cycle = Can be faster
CISC: Fewer instructions × High CPI (>1) × Longer cycle = Can be slower

Modern reality: Most modern processors (including x86) use RISC-like
internal cores that decode CISC instructions into micro-operations.
```

---

# Quick Reference Summary

| Topic | Key Points to Remember |
|---|---|
| 3-Address | `OP D, S1, S2` — fewest instructions, longest instruction word |
| 2-Address | `OP D, S` — D is overwritten, need MOV to preserve |
| 1-Address | Uses Accumulator implicitly, need LOAD/STORE frequently |
| 0-Address | Stack-based, convert to postfix (RPN) first |
| Immediate | Operand in instruction itself; fastest; `MVI B, 32H` |
| Direct | Address in instruction; `LDA 2000H` |
| Indirect | Address of address; two memory references |
| Register | Operand in register; `MOV A, B` |
| Register Indirect | Register holds address; `STAX D` |
| Status bits | C (carry), Z (zero), S (sign), V (overflow) |
| RISC | Simple, fixed-length, 1 CPI, hardwired, many registers |
| CISC | Complex, variable-length, multi-CPI, microprogrammed |

---

*Prepared for TU IOE COA Exam — Chapter 2: Central Processing Unit*
