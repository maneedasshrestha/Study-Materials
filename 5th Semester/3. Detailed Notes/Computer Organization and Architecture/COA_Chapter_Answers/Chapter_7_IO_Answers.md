# Chapter 7: Input/Output Organization

## TU IOE Exam-Ready Answers — CT 603

---

## Q1. Explain the Role of I/O Interface in a Computer System [4–6 marks]

An **I/O Interface** (I/O Module) is a bridge between the CPU/memory and external peripheral devices. It is needed because:

### Why I/O Interface Is Required:
1. **Speed mismatch:** Peripherals are much slower than CPU — interface buffers data
2. **Data format difference:** CPU uses parallel data; some devices use serial — interface converts
3. **Different control signals:** Each device has unique control requirements — interface translates
4. **Multiple devices:** Many peripherals must share limited bus — interface manages access
5. **Different data sizes:** Devices may transfer bytes while CPU works with words — interface adapts

### Functions of I/O Module:
```
+--------+                        +-----------+
|        |<--- Data Bus -------->|           |<--- Data ---> Device
|  CPU   |<--- Address Bus ----->| I/O       |<--- Status -> Device
|        |<--- Control Bus ----->| Interface |<--- Control-> Device
|        |                        |           |
+--------+                        +-----------+
```

1. **Control and Timing** — Coordinate data flow between CPU and devices
2. **CPU Communication** — Decode commands, report status, accept data
3. **Device Communication** — Send commands, exchange data, report status
4. **Data Buffering** — Temporarily store data to handle speed differences
5. **Error Detection** — Check for transmission errors (parity, CRC)

### I/O Commands (4 types):
| Command | Purpose |
|---|---|
| **Control** | Activate peripheral, tell it what to do |
| **Test** | Check status of device (ready, busy, error) |
| **Read** | Transfer data from device to interface buffer → CPU |
| **Write** | Transfer data from CPU → interface buffer → device |

---

## Q2. Differentiate Between Isolated I/O and Memory-Mapped I/O [4+6 marks]

| Feature | Isolated I/O | Memory-Mapped I/O |
|---|---|---|
| **Address space** | Separate I/O address space | I/O shares address space with memory |
| **Instructions** | Special I/O instructions (IN, OUT) | Regular memory instructions (LOAD, STORE) |
| **Address lines** | Same address can refer to memory or I/O (distinguished by control signal) | Each I/O device uses a memory address (reduces available memory) |
| **Control signals** | Separate I/O Read/Write signals | Same Memory Read/Write signals |
| **Addressing** | Fewer I/O addresses (smaller address space) | Full memory address space available |
| **Complexity** | Need dedicated I/O instructions | Simpler — all memory instructions work |
| **Memory reduction** | No — memory space unaffected | Yes — I/O addresses reduce memory space |
| **Example** | x86 (IN AL, port; OUT port, AL) | ARM, MIPS, Motorola 68000 |

**Why memory address space is reduced in memory-mapped I/O:** Because I/O device registers occupy addresses that would otherwise be available for RAM. For example, if video memory occupies addresses 0xA0000-0xBFFFF, those addresses can't be used for regular RAM.

---

## Q3. Three I/O Techniques — Programmed I/O, Interrupt-Driven I/O, DMA [8–10 marks]

### (A) Programmed I/O

```
  CPU                        I/O Device
  +------+                   +--------+
  |      | Issue I/O command |        |
  |      |------------------>|        |
  |      |                   |        |
  |      | Check status      |        |
  |      |<------------------|        |
  |      | (busy? check      |        |
  |      |  again... loop)   |        |
  |      |                   |        |
  |      | Status = Ready    |        |
  |      | Transfer data     |        |
  |      |<=================>|        |
  +------+                   +--------+
     |
     v
  CPU is BUSY WAITING
  (wasting cycles checking status)
```

**Steps:**
1. CPU issues I/O command to device
2. CPU repeatedly checks device status (polling/busy waiting)
3. When device is ready, CPU transfers data word by word
4. CPU repeats until all data is transferred

**Advantages:** Simple to implement
**Disadvantages:** CPU wastes time polling; very inefficient

---

### (B) Interrupt-Driven I/O

```
  CPU                        I/O Device
  +------+                   +--------+
  |      | Issue I/O command |        |
  |      |------------------>|        |
  |      |                   |        |
  |      | Continue other    |        |
  |      | work...           | (Device|
  |      |                   |  working)
  |      |                   |        |
  |      | <--- INTERRUPT ---|  Done! |
  |      |                   |        |
  |      | Save state        |        |
  |      | Run ISR           |        |
  |      | Transfer data     |        |
  |      |<=================>|        |
  |      | Restore state     |        |
  |      | Resume work       |        |
  +------+                   +--------+
```

**Steps:**
1. CPU issues I/O command, then continues other work
2. Device processes the request independently
3. When device is ready, it sends an **interrupt** to the CPU
4. CPU saves current state, runs ISR to transfer data
5. CPU resumes its previous work

**Advantages:** CPU doesn't waste time polling; can do useful work while waiting
**Disadvantages:** Still CPU-involved for every data transfer; interrupt overhead; not suitable for bulk transfers

---

### (C) Direct Memory Access (DMA)

```
  CPU           DMA Controller        I/O Device
  +------+      +-----------+         +--------+
  |      |----->| Start Addr|-------->|        |
  |      | Init | Count     |         |        |
  |      |      | Direction |         |        |
  |      |      +-----------+         |        |
  |      |                            |        |
  |      | CPU does     DMA transfers |        |
  |      | other work   data directly |        |
  |      |      +-----------+         |        |
  |      |      |Memory<--->|<------->|        |
  |      |      | (no CPU)  |         |        |
  |      |      +-----------+         |        |
  |      |                            |        |
  |      | <--- INTERRUPT (done) -----|        |
  +------+                            +--------+
```

**Steps:**
1. CPU programs DMA controller with: start address, byte count, direction (read/write), device
2. DMA controller takes over the bus and transfers data directly between device and memory
3. CPU is free to do other work during the transfer
4. When transfer is complete, DMA controller interrupts CPU

**Advantages:** Very fast bulk transfers; CPU is free during transfer
**Disadvantages:** DMA controller hardware cost; bus contention with CPU

---

### Comparison Table

| Feature | Programmed I/O | Interrupt-Driven I/O | DMA |
|---|---|---|---|
| **CPU involvement** | Continuous (busy waiting) | Per data word (via ISR) | Only at start and end |
| **Data transfer by** | CPU | CPU (in ISR) | DMA controller |
| **CPU utilization** | Very poor | Better | Best |
| **Speed** | Slowest | Medium | Fastest |
| **Hardware cost** | Lowest | Medium | Highest |
| **Suitable for** | Simple, slow devices | Medium-speed devices | High-speed bulk transfers |
| **Interrupt needed?** | No | Yes (per transfer) | Yes (once at end) |
| **Bus usage** | CPU always on bus | CPU on bus during ISR | DMA uses bus; CPU waits |

---

## Q4. Explain DMA Controller with Block Diagram [6+4 marks]

### Block Diagram

```
                        +----------------------------------+
                        |        DMA CONTROLLER            |
                        |                                  |
  Data Bus  <==========>|  +------------+                  |
                        |  | Data       |                  |
  Address Bus <========>|  | Register   |                  |
                        |  +------------+                  |
                        |                                  |
  CPU ----------+------>|  +------------+                  |
  (DMA Request) |       |  | Address    |   +----------+  |
                |       |  | Register   |-->| Address   |  |
  CPU <---------+-------|  | (ADDR)     |   | Counter   |  |
  (DMA Ack)     |       |  +------------+   +----------+  |
                |       |                                  |
                |       |  +------------+   +----------+  |
  Control Bus <=+======>|  | Control    |   | Word     |  |
                        |  | Logic      |   | Count    |  |<===> I/O
                        |  +------------+   +----------+  |     Device
                        |                                  |
                        |  +-----+  +------+  +--------+  |
                        |  | DMA |  | DMA  |  |Interrupt|  |
                        |  | Req |  | Ack  |  |to CPU   |  |
                        |  +-----+  +------+  +--------+  |
                        +----------------------------------+
```

### DMA Controller Registers:

| Register | Purpose |
|---|---|
| **Address Register** | Holds the starting memory address for transfer |
| **Word Count Register** | Holds the number of words to transfer (decremented each transfer) |
| **Control Register** | Specifies transfer direction (R/W), device selection, status |
| **Data Register** | Buffers data during transfer |

### How DMA Works:

1. **CPU Initialization:** CPU writes to DMA registers:
   - Starting memory address
   - Number of bytes/words to transfer
   - Direction (read from device / write to device)
   - Start the transfer

2. **DMA Request:** DMA controller asserts DMA Request (DREQ) to CPU

3. **Bus Grant:** CPU finishes current bus cycle, then grants bus to DMA (DACK signal), CPU is disconnected from bus

4. **Data Transfer:** DMA controller transfers data between I/O device and memory directly:
   - Places address on address bus
   - Asserts memory read/write signal
   - Transfers one word per bus cycle
   - Decrements word count, increments address

5. **Completion:** When word count reaches 0, DMA controller:
   - Releases the bus back to CPU
   - Sends interrupt to CPU indicating transfer complete

### DMA Transfer Modes:

| Mode | Description |
|---|---|
| **Burst Mode** | DMA holds bus for entire transfer. Fast but CPU locked out. |
| **Cycle Stealing** | DMA takes one bus cycle, returns bus, takes another. CPU can work between. |
| **Transparent Mode** | DMA uses bus only when CPU doesn't need it. Slowest but no CPU impact. |

### How DMA Has Priority Over CPU:

When both DMA and CPU need memory:
- DMA gets higher priority because the I/O device cannot wait (data may be lost)
- CPU can tolerate small delays (it has cache)
- DMA "steals" bus cycles from CPU — called **cycle stealing**

---

## Q5. Explain CPU-IOP Communication with Block Diagram [5+5 marks]

### Why IOP (I/O Processor) Is Needed:

1. **Offload CPU:** IOP handles all I/O operations independently, freeing CPU for computation
2. **Complex I/O:** Modern devices need sophisticated protocols — IOP handles these
3. **Speed:** IOP can manage multiple I/O devices simultaneously
4. **DMA limitations:** DMA can only do simple block transfers; IOP can execute I/O programs

### Block Diagram: CPU-IOP Communication

```
    +--------+                +--------+
    |        |   Shared       |        |
    |  CPU   |<===Memory====>|  IOP   |
    |        |   Bus          |        |
    +---+----+                +---+----+
        |                         |
        |    +-------------+      |
        +--->| Main Memory |<-----+
             +-------------+
                  |
         +--------+--------+
         |        |        |
      +--+--+  +--+--+  +--+--+
      |Dev 1|  |Dev 2|  |Dev 3|
      +-----+  +-----+  +-----+
```

### Communication Protocol:

```
  CPU                           IOP
   |                             |
   | 1. CPU prepares I/O         |
   |    program in memory        |
   |                             |
   | 2. CPU sends "Start I/O"   |
   |    command to IOP --------->|
   |                             |
   | 3. CPU continues            | IOP reads I/O program
   |    other work               | from memory and
   |                             | executes it
   |                             |
   |                             | IOP transfers data
   |                             | between device and
   |                             | memory (no CPU)
   |                             |
   | 4. IOP sends interrupt  <---|  Transfer complete
   |    to CPU                   |
   |                             |
   | 5. CPU checks IOP status    |
   |    (reads status word       |
   |     from memory)            |
   |                             |
```

### Steps:
1. **CPU writes I/O program** (channel program) into main memory — contains commands for IOP
2. **CPU issues "Test I/O"** to check if IOP is available
3. **CPU issues "Start I/O"** command — provides address of I/O program in memory
4. **IOP fetches and executes** the I/O program independently
5. **IOP transfers data** between device and memory using DMA
6. **IOP interrupts CPU** when operation completes (or on error)
7. **CPU reads status** from a shared memory location

### Types of I/O Processors:

| Type | Description |
|---|---|
| **Multiplexer Channel** | Handles many low-speed devices simultaneously (keyboard, printer) |
| **Selector Channel** | Handles one high-speed device at a time (disk) |
| **Block Multiplexer** | Handles multiple high-speed devices by interleaving blocks |

---

## Q6. Priority Interrupt Types [4+6 marks]

When multiple I/O devices issue interrupts simultaneously, a **priority scheme** determines which is serviced first.

### (A) Daisy Chain (Serial Priority)

```
  +-----+   INT    +------+    +------+    +------+
  | CPU |<---------|Dev 1 |<---|Dev 2 |<---|Dev 3 |
  |     |--------->|      |--->|      |--->|      |
  +-----+   INTA   |Highest|   |Medium|   |Lowest|
                    +------+    +------+    +------+
```

- INTA (Interrupt Acknowledge) signal passes through devices in series
- First device in chain with active interrupt intercepts INTA and places its vector on bus
- **Advantage:** Simple, few wires
- **Disadvantage:** Slower; fixed priority; failure of one device breaks chain

### (B) Parallel Priority (Priority Encoder)

```
                    +------------------+
  +-----+  INT     |  Priority        |
  | CPU |<---------|  Encoder /       |
  |     |--------->|  Interrupt       |
  +-----+  INTA    |  Controller      |
                    +---+--+--+--+----+
                    IR0 |  |  |  | IR7
                        |  |  |  |
                     +--++ ++-+ +--+
                     |D0 | |D1| |D7|
                     +---+ +--+ +--+
```

- Each device has its own interrupt request line (IR0-IR7)
- Priority encoder selects highest-priority active request
- **Advantage:** Fast, flexible priority
- **Disadvantage:** More hardware (dedicated lines per device)

---

*Prepared for TU IOE COA Exam — Chapter 7: Input/Output Organization*
