# Chapter 1: Introduction to Computer Organization and Architecture

## TU IOE Exam-Ready Answers — CT 603

---

## Q1. Compare between Computer Architecture and Computer Organization [3+3 / 6 marks]

**Computer Architecture** refers to the attributes of the system that are visible to the programmer — those attributes that have a direct impact on the logical execution of a program.

**Computer Organization** refers to the operational units and their interconnections that realize the architectural specifications. It deals with how features are implemented.

| Feature | Computer Architecture | Computer Organization |
|---|---|---|
| **Definition** | Logical structure and behavior visible to programmer | Physical implementation of the architecture |
| **Deals with** | WHAT the system does | HOW it does it |
| **Concerned with** | Instruction set, data types, addressing modes, I/O mechanisms | Control signals, interfaces, memory technology |
| **Examples** | Whether multiply instruction exists | Whether multiply is done by hardware or repeated addition |
| **Design level** | High-level (abstract) | Low-level (hardware) |
| **Impact** | Affects software/programming | Affects performance/cost |
| **Visibility** | Visible to programmer | Transparent to programmer |
| **Change frequency** | Remains same across family | Changes with technology/model |

**Example:** The x86 architecture defines the instruction set (ADD, MOV, etc.). Whether Intel implements it with a 14nm or 7nm process, pipeline depth, or cache size — that is organization. Both Intel and AMD share x86 architecture but differ in organization.

---

## Q2. Define Structure and Function of a Computer System [4+2 marks]

### Function of a Computer

A computer performs four basic functions:

```
+-------------------+
|   DATA PROCESSING  |  ← ALU performs arithmetic/logical operations
+-------------------+
|   DATA STORAGE     |  ← Memory stores data temporarily/permanently
+-------------------+
|   DATA MOVEMENT    |  ← I/O and communication transfer data
+-------------------+
|   CONTROL          |  ← Control unit manages all operations
+-------------------+
```

1. **Data Processing:** The computer must be able to process data (arithmetic and logical operations).
2. **Data Storage:** The computer must be able to store data temporarily (registers, cache, RAM) and permanently (disk, SSD).
3. **Data Movement (I/O):** The computer must be able to move data between itself and the outside world (input/output devices, network).
4. **Control:** The control unit manages and coordinates the operations of the other three functions.

### Structure of a Computer

Structure refers to how components relate to each other.

```
+----------------------------------------------------------+
|                      COMPUTER                            |
|                                                          |
|  +--------+    +-----------+    +------+    +----------+ |
|  |  CPU   |<-->| Main      |<-->| I/O  |<-->| System   | |
|  |        |    | Memory    |    |      |    | Bus      | |
|  +--------+    +-----------+    +------+    +----------+ |
|       |                                         |        |
|  +----+---+                                     |        |
|  | Control|                                     |        |
|  |  Unit  |                                     |        |
|  +--------+                                     |        |
|  |  ALU   |                                     |        |
|  +--------+                                     |        |
|  |Registers|                                    |        |
|  +--------+                                     |        |
|  |Internal |                                    |        |
|  |  Bus    |                                    |        |
|  +--------+                                     |        |
+----------------------------------------------------------+
```

**Top-level components:**
- **CPU** — Controls operations and performs data processing
- **Main Memory** — Stores data and programs
- **I/O** — Moves data between computer and external environment
- **System Interconnection (Bus)** — Provides communication among CPU, memory, and I/O

---

## Q3. Explain Computer's Interconnection Structure [6 marks]

The interconnection structure connects the three major components (CPU, Memory, I/O) and must support the following types of transfers:

- **Memory to CPU:** CPU reads an instruction or data from memory
- **CPU to Memory:** CPU writes data to memory
- **I/O to CPU:** CPU reads data from an I/O device
- **CPU to I/O:** CPU sends data to an I/O device
- **I/O to/from Memory:** DMA (Direct Memory Access)

### Bus Interconnection Structure

The most common interconnection structure is the **bus**. A bus is a shared communication pathway consisting of a set of parallel wires.

```
   +-------+        +--------+        +-------+
   |  CPU  |        | Memory |        |  I/O  |
   +---+---+        +---+----+        +---+---+
       |                |                  |
=======+================+==================+========  Data Bus
=======+================+==================+========  Address Bus
=======+================+==================+========  Control Bus
```

A system bus consists of three functional groups:

### (a) Data Bus
- Carries the actual data being transferred
- **Bidirectional** — data can flow in both directions
- Width determines performance: 8, 16, 32, 64 bits
- Width of data bus = number of bits transferred at a time

### (b) Address Bus
- Carries the address of memory location or I/O port
- **Unidirectional** — from CPU to memory/I/O
- Width determines addressable memory: N-bit address bus → 2^N locations
- Example: 32-bit address bus → 2^32 = 4 GB addressable memory

### (c) Control Bus
- Carries command and timing signals
- Includes signals like:
  - **Memory Read / Memory Write**
  - **I/O Read / I/O Write**
  - **Bus Request / Bus Grant**
  - **Interrupt Request / Interrupt Acknowledge**
  - **Clock signal**
  - **Reset**

---

## Q4. Discuss the Usage of Multiple Hierarchical Bus Architecture over Single Bus System [6 marks]

### Single Bus System

```
   +-----+   +--------+   +------+   +------+   +------+
   | CPU |   | Memory |   | I/O1 |   | I/O2 |   | I/O3 |
   +--+--+   +---+----+   +--+---+   +--+---+   +--+---+
      |           |           |           |           |
======+===========+===========+===========+===========+====
                     Single System Bus
```

**Limitations of Single Bus:**
1. **Bandwidth bottleneck:** Only one device can transmit at a time; all devices share the same bus
2. **Speed mismatch:** Fast devices (CPU, memory) are slowed down by slow I/O devices
3. **Bus contention:** Multiple devices competing for bus access causes delays
4. **Propagation delay:** Longer bus = more delay; adding more devices increases bus length
5. **Limited throughput:** Aggregate data rate is limited by bus bandwidth

### Multiple Hierarchical Bus Architecture

```
   +-------+              +--------+
   |  CPU  |<============>| Cache  |
   +-------+  Local Bus   +--------+
                              |
                        +-----+-----+
                        | Bus Bridge|
                        +-----+-----+
                              |
   +--------+    +=====+=====+=====+=====+   System Bus
   | Memory |<-->|     |     |     |     |
   +--------+   +-----+-----+-----+-----+
                              |
                        +-----+-----+
                        | Bus Bridge|
                        +-----+-----+
                              |
   +------+  +------+  +=====+=====+=====+   Expansion Bus
   | I/O1 |  | I/O2 |  |     |     |     |
   +------+  +------+  +-----+-----+-----+
```

**Advantages of Hierarchical Bus:**
1. **Reduced bottleneck:** Different bus levels operate simultaneously
2. **Speed matching:** High-speed bus (local/system) for CPU-memory; low-speed expansion bus for I/O
3. **Higher throughput:** CPU can access cache while I/O device uses expansion bus
4. **Scalability:** New devices added to expansion bus without affecting system bus performance
5. **Better utilization:** Each bus operates at the speed appropriate for its connected devices

**Bus Levels:**
| Level | Name | Connected Devices | Speed |
|---|---|---|---|
| Level 1 | Local/Processor Bus | CPU ↔ Cache | Fastest |
| Level 2 | System Bus | Cache ↔ Memory, Bridge | Fast |
| Level 3 | Expansion Bus | I/O devices | Slower |

---

## Q5. Explain Different Types of Bus Arbitration and Compare [6 marks]

**Bus arbitration** is the process of determining which device gets control of the bus when multiple devices request it simultaneously.

### (a) Centralized Arbitration

A single hardware device (bus arbiter/controller) manages bus access.

#### i. Daisy Chain (Serial) Arbitration

```
                    +-------------+
                    | Bus Arbiter |
                    +------+------+
                      Bus Grant |
      +--------+    +--------+    +--------+
      | Device |<---| Device |<---| Device |
      |   1    |--->|   2    |--->|   3    |
      +--------+    +--------+    +--------+
       Highest                     Lowest
       Priority                    Priority
```

- Bus grant signal passes through devices in series (daisy chain)
- First device that needs the bus intercepts the grant
- **Advantage:** Simple, easy to add devices
- **Disadvantage:** Unfair — devices closer to arbiter always get higher priority; single point of failure if a device fails

#### ii. Centralized Parallel (Independent Request) Arbitration

```
                    +------------------+
                    |   Bus Arbiter    |
                    | (Priority Logic) |
                    +--+--+--+--+--+--+
                     BR1 BR2 BR3 BG1 BG2 BG3
                      |   |   |   |   |   |
                  +---+   |   | +-+   |   |
                  |   +---+   | | +---+   |
                  |   |   +---+ | |   +---+
               +--+-+ +--+-+ +--+-+
               | D1 | | D2 | | D3 |
               +----+ +----+ +----+
```

- Each device has its own **Bus Request (BR)** and **Bus Grant (BG)** line
- Arbiter uses priority encoder to select highest-priority request
- **Advantage:** Fast, flexible priority, fair
- **Disadvantage:** More complex wiring; more lines needed (2 per device)

#### iii. Polling (Counter-based)

- Arbiter broadcasts a count on poll lines
- Each device has a unique ID; when count matches, that device gets bus
- **Advantage:** Priority can be changed by starting count at different values
- **Disadvantage:** Slower (must poll through addresses)

### (b) Decentralized (Distributed) Arbitration

- No central arbiter; each device has its own arbitration logic
- Devices compete using a protocol (e.g., priority encoded on bus lines)
- **Advantage:** No single point of failure
- **Disadvantage:** More complex logic in each device

### Comparison

| Feature | Daisy Chain | Parallel | Polling | Distributed |
|---|---|---|---|---|
| Speed | Slow | Fast | Medium | Medium |
| Fairness | Unfair | Fair | Fair (adjustable) | Fair |
| Complexity | Low | High | Medium | High |
| Lines needed | 1 grant line | 2N lines | log₂N + 1 | Varies |
| Fault tolerance | Low | Medium | Medium | High |
| Priority | Fixed | Flexible | Flexible | Flexible |

---

## Q6. Explain Different Elements of Bus Design [4 marks]

| Design Element | Options | Description |
|---|---|---|
| **Bus Type** | Dedicated / Multiplexed | Dedicated: separate address and data lines. Multiplexed: shared lines (saves pins but needs demux) |
| **Arbitration** | Centralized / Distributed | Who decides bus access (see Q5) |
| **Timing** | Synchronous / Asynchronous | Synchronous: uses clock; Asynchronous: uses handshaking |
| **Bus Width** | Data width / Address width | More bits = more data per transfer / more addressable memory |
| **Transfer Type** | Read / Write / Block / Read-modify-write | Types of operations supported on the bus |

### Synchronous vs Asynchronous Timing

**Synchronous Bus:**
- All events occur at clock edges
- Simple design, easy coordination
- All devices must operate at same clock speed
- Limited by slowest device

**Asynchronous Bus:**
- Uses handshaking protocol (Request → Acknowledge)
- Devices can operate at different speeds
- More complex but flexible
- No clock skew issues

---

## Q7. Explain Instruction Cycle State Diagram with Interrupt Handling [3+3 / 6 marks]

### Instruction Cycle

The instruction cycle is the sequence of steps the CPU follows to execute a single instruction:

```
+-------+     +--------+     +---------+     +-----------+
| Fetch |---->| Decode |---->| Execute |---->| Store     |
| (IF)  |     | (ID)   |     | (EX)    |     | Result(WB)|
+-------+     +--------+     +---------+     +-----------+
    ^                                              |
    |                                              |
    +---------- Next Instruction <-----------------+
```

### Instruction Cycle State Diagram (with Interrupt)

```
        +------------------+
        |  Instruction     |
   +--->|  Fetch (IF)      |
   |    +--------+---------+
   |             |
   |             v
   |    +------------------+
   |    | Instruction      |
   |    | Decode (ID)      |
   |    +--------+---------+
   |             |
   |             v
   |    +------------------+
   |    | Operand Address  |
   |    | Calculation      |
   |    +--------+---------+
   |             |
   |             v
   |    +------------------+
   |    | Operand Fetch    |
   |    | (Read operands)  |
   |    +--------+---------+
   |             |
   |             v
   |    +------------------+
   |    | Data Operation   |
   |    | (Execute in ALU) |
   |    +--------+---------+
   |             |
   |             v
   |    +------------------+
   |    | Operand Store    |
   |    | (Write Back)     |
   |    +--------+---------+
   |             |
   |             v
   |    +------------------+     +-------------------+
   |    | Interrupt Check  |---->| Interrupt Handler  |
   |    | (Enabled &       | YES | - Save PC & state  |
   |    |  Pending?)       |     | - Load ISR address |
   |    +--------+---------+     | - Execute ISR      |
   |             | NO            | - Restore state    |
   |             |               +--------+----------+
   |             v                        |
   |    (Fetch next instruction)          |
   +--------------------------------------+
```

### States Explained:

1. **Instruction Fetch (IF):** PC → MAR; Memory[MAR] → MBR → IR; PC ← PC + 1
2. **Instruction Decode (ID):** Decode opcode; identify addressing mode and operands
3. **Operand Address Calculation:** Compute effective address based on addressing mode
4. **Operand Fetch:** Read source operands from memory/registers
5. **Data Operation (Execute):** ALU performs the specified operation
6. **Operand Store (Write Back):** Write result to destination register/memory
7. **Interrupt Check:** After each instruction, check if an interrupt is pending and enabled

### Interrupt Handling Steps:
1. Complete the current instruction
2. Save processor state (PC, PSW/flags) onto the stack
3. Identify the interrupt source
4. Load the ISR (Interrupt Service Routine) address into PC
5. Execute the ISR
6. Restore saved processor state from stack
7. Resume normal program execution

---

## Q8. Describe PCI Bus Configuration [3–5 marks]

### What is PCI?

**PCI (Peripheral Component Interconnect)** is a high-performance bus standard designed by Intel for connecting high-speed peripheral devices to the CPU/memory subsystem.

### PCI Design Goals:
1. **High bandwidth** — 132 MB/s (32-bit at 33 MHz) to 528 MB/s (64-bit at 66 MHz)
2. **Low latency** — Quick response for I/O operations
3. **Processor independent** — Works with any CPU architecture
4. **Low cost** — Uses multiplexed address/data lines to reduce pin count
5. **Plug and Play** — Automatic device configuration

### PCI Bus Configuration:

```
   +-------+        +-----------+
   |  CPU  |<======>|   Cache/  |
   +-------+  Host  |  Bridge   |
              Bus    +-----+-----+
                           |
              =============+============= PCI Bus 0
              |            |            |
         +----+----+  +---+---+  +-----+-----+
         |  SCSI   |  | LAN   |  | PCI-PCI   |
         | Adapter |  | Card  |  | Bridge    |
         +---------+  +-------+  +-----+-----+
                                       |
                           ============+============= PCI Bus 1
                           |           |
                      +----+----+ +----+----+
                      | Graphics| | Audio   |
                      |  Card   | | Card    |
                      +---------+ +---------+
```

### Key Features:
- **Multiplexed Address/Data lines:** Same 32/64 wires carry both address and data (reduces pins)
- **Burst mode:** Transfers multiple data words after one address phase
- **Bus mastering:** Any PCI device can become bus master (DMA-like)
- **Synchronous:** All transfers synchronized to PCI clock (33/66 MHz)
- **Auto-configuration:** Devices have configuration registers for Plug & Play
- **Multi-function devices:** One PCI slot can host multiple logical devices

### PCI Bandwidth:
- 32-bit at 33 MHz: 32 × 33 = 1056 Mbit/s = **132 MB/s**
- 64-bit at 66 MHz: 64 × 66 = 4224 Mbit/s = **528 MB/s**

---

## Q9. Explain Performance Metrics for a Computer System [5 marks]

### Key Performance Metrics:

**1. Clock Speed (Clock Rate)**
- Number of clock cycles per second (measured in GHz)
- Higher clock rate → more operations per second
- Example: 3.5 GHz = 3.5 billion cycles per second

**2. CPI (Clocks Per Instruction)**
- Average number of clock cycles needed to execute one instruction
- CPI = Total Clock Cycles / Instruction Count
- Lower CPI → better performance

**3. MIPS (Million Instructions Per Second)**
- MIPS = Clock Rate / (CPI × 10^6)
- Higher MIPS → more instructions executed per second
- Limitation: doesn't account for instruction complexity

**4. FLOPS (Floating Point Operations Per Second)**
- Measures floating-point computation speed
- Used for scientific/engineering workloads
- Variants: MFLOPS, GFLOPS, TFLOPS

**5. CPU Execution Time**
```
CPU Time = Instruction Count × CPI × Clock Cycle Time
         = Instruction Count × CPI / Clock Rate
```

**6. Throughput**
- Amount of work done in a given time period
- Can be improved by pipelining, multiprocessing

**7. Bandwidth**
- Rate of data transfer (bits/second)
- Bus bandwidth = Bus Width × Bus Frequency

**8. Benchmarks**
- Standard programs used to measure and compare performance
- Examples: SPEC CPU, Dhrystone, Whetstone, Linpack

### Amdahl's Law (Performance Balance):
```
Speedup = 1 / ((1 - f) + f/S)

Where:
  f = fraction of work that can be improved
  S = speedup factor for the improved portion
```

This shows that overall speedup is limited by the portion that cannot be improved — emphasizing the need for **performance balance** between CPU, memory, and I/O.

---

## Q10. Explain the Four Types of Computer Operations [6 marks]

The CPU performs four basic types of operations on data:

### (a) Data Processing
```
  CPU
  +----------+
  |   ALU    |  Processes data internally
  | A op B   |  (arithmetic, logical operations)
  |  → C     |
  +----------+
```
- Data is processed within the CPU (ALU operations)
- Example: ADD R1, R2 → arithmetic processing

### (b) Data Storage
```
  CPU ←------→ Memory
  +------+     +--------+
  |      | R/W |        |
  | CPU  |<--->| Memory |
  |      |     |        |
  +------+     +--------+
```
- Data moves between CPU and memory
- Example: LOAD R1, [500] reads from memory; STORE R1, [500] writes to memory

### (c) Data Movement (I/O)
```
  CPU ←------→ I/O Device
  +------+     +--------+
  |      | I/O |        |
  | CPU  |<--->| Device |
  |      |     |        |
  +------+     +--------+
```
- Data moves between CPU and peripheral devices
- Example: Reading keyboard input, writing to display

### (d) Control
```
  Control Unit
  +----------+
  |          |--→ ALU signals
  | Control  |--→ Memory R/W signals
  |  Unit    |--→ I/O signals
  |          |--→ Bus control
  +----------+
```
- Control unit coordinates all operations
- Generates timing signals and control signals
- Manages instruction sequencing

---

## Q11. What is Performance Balance and How to Maintain It? [2+2+2 marks]

**Performance Balance** means ensuring that no single component (CPU, memory, I/O, bus) becomes a bottleneck that limits overall system performance.

### Problem: CPU-Memory Speed Gap
- CPU speed doubles every ~18 months (Moore's Law)
- Memory speed improves ~7% per year
- This creates an ever-widening **memory wall**

### Solutions for Maintaining Balance:
1. **Cache memory** — Fast intermediate memory between CPU and main memory
2. **Memory hierarchy** — Registers → L1 Cache → L2 Cache → L3 Cache → RAM → Disk
3. **Wider data bus** — Transfer more bits per cycle
4. **Higher bus speed** — Increase bus clock frequency
5. **Multiple buses** — Hierarchical bus architecture
6. **Pipelining** — Overlap instruction execution stages
7. **DMA** — Direct memory access for I/O without CPU intervention
8. **Interleaved memory** — Multiple memory banks accessed in parallel

### Limitations of Single Bus:
- Only one transfer at a time (bandwidth bottleneck)
- All devices share same bus → contention
- Fast devices limited by slow devices
- Adding devices increases propagation delay

---

*Prepared for TU IOE COA Exam — Chapter 1: Introduction*
