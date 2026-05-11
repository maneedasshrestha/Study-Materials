# Chapter 3: Data Link Layer - Detailed Solutions

**Subject:** Computer Network and Security (ENCT 304 / CT 702)
**Program:** BCE / BCT, Tribhuvan University, Institute of Engineering
**Exam Type:** TU IOE Board Exam - Long Answer Solutions
**Total Questions:** 10

---

## Table of Contents

1. [Q1: CSMA/CD, Wireless LAN, WLAN Collision Avoidance](#q1) -- MOST IMPORTANT
2. [Q2: Hamming Distance, Error Control, CRC Calculation](#q2) -- HIGHLY IMPORTANT
3. [Q3: Backward Error Correction, Pure vs Slotted Aloha](#q3) -- HIGHLY IMPORTANT
4. [Q4: Go-Back-N ARQ, Selective Repeat ARQ, CSMA/CD vs CSMA](#q4) -- IMPORTANT
5. [Q5: DLL Functions, Collision Detection, Ethernet Standards](#q5) -- IMPORTANT
6. [Q6: Multiple Access Protocols, Framing Techniques](#q6) -- IMPORTANT
7. [Q7: Piggybacking, Flow Control, CRC Calculation](#q7) -- IMPORTANT
8. [Q8: Bridge - Working, Throughput vs Repeater](#q8) -- IMPORTANT
9. [Q9: Ethernet IEEE 802.3 Frame Structure](#q9) -- ASKED
10. [Q10: DLL Framing Mechanisms, FDDI Features](#q10) -- ASKED

---

<a id="q1"></a>
## Q1. CSMA/CD Working, Why Not in WLAN, WLAN Collision Avoidance Techniques [2+2+4]

### **[MOST IMPORTANT]**

---

### Part (a): How CSMA/CD Works [2 Marks]

**CSMA/CD (Carrier Sense Multiple Access with Collision Detection)** is a media access control method used in Ethernet (IEEE 802.3) networks.

**Working Procedure:**

1. **Carrier Sense (CS):** Before transmitting, a station listens to the medium (cable). If the medium is idle, the station begins transmission. If the medium is busy, the station waits (using a persistence strategy).

2. **Multiple Access (MA):** Multiple stations share the same communication medium. Any station can attempt to transmit when the channel is free.

3. **Collision Detection (CD):** While transmitting, the station continues to listen to the medium. If it detects that the signal on the medium differs from what it is sending, a **collision** has occurred.

4. **Collision Handling:**
   - The station immediately stops transmitting data.
   - It sends a **jam signal** (48 bits) to notify all other stations of the collision.
   - The station waits for a random backoff time determined by the **Binary Exponential Backoff** algorithm.
   - After the backoff period, the station reattempts transmission.

**Binary Exponential Backoff Algorithm:**
- After the `k`-th collision (k = 1, 2, ..., 10), the station picks a random number `r` from `{0, 1, 2, ..., 2^k - 1}`.
- The station waits for `r x slot time` before retransmitting.
- After 10 collisions, the range freezes at 2^10 = 1024.
- After 16 collisions, the transmission is aborted and an error is reported.

```
CSMA/CD Flow Diagram:
+-------------------+
| Frame ready to    |
| send              |
+---------+---------+
          |
          v
+---------+---------+
| Is medium idle?   |<---------+
+---------+---------+           |
    Yes   |     No              |
          |      +------+       |
          v      | Wait |-------+
+---------+------+------+
| Begin transmission     |
| and monitor medium     |
+-----------+------------+
            |
            v
+-----------+------------+
| Collision detected?    |
+-----------+------------+
    Yes     |       No
            |        |
            v        v
+----------+--+  +---+-----------+
| Send jam     |  | Transmission  |
| signal       |  | successful!   |
+----------+---+  +---------------+
           |
           v
+----------+---+
| Wait random  |
| backoff time |
+----------+---+
           |
           +-------> (Go back to "Is medium idle?")
```

**Minimum Frame Size Condition:**
- The frame must be long enough so that the collision can be detected before the entire frame is sent.
- Minimum frame size = 2 x Propagation delay x Bandwidth
- In standard Ethernet: minimum frame size = **64 bytes** (512 bits)

---

### Part (b): Why CSMA/CD is Not Applicable in Wireless LAN [2 Marks]

CSMA/CD cannot be used in wireless LANs (WLANs) due to the following fundamental reasons:

1. **Hidden Station Problem (Hidden Terminal Problem):**
   - In wireless networks, not all stations can hear each other.
   - Station A and Station C may both be in range of Station B, but not of each other.
   - A and C cannot detect each other's transmissions, so collision detection fails.

   ```
   Hidden Terminal Problem:

       Range of A          Range of C
   <------------->     <------------->
        A ........... B ........... C
                   ^
       A and C both transmit to B simultaneously.
       A cannot hear C, and C cannot hear A.
       Collision occurs at B, but neither A nor C can detect it.
   ```

2. **Signal Fading and Attenuation:**
   - Wireless signals weaken rapidly with distance (inverse square law).
   - A station's own transmission signal is very strong compared to the incoming signal.
   - The station's transmitted signal **overwhelms** the received signal, making it practically impossible to simultaneously send and listen (detect collision).
   - This is unlike wired media where signal levels are comparable.

3. **Exposed Station Problem:**
   - Station B wants to send to A, and Station C wants to send to D.
   - C hears B transmitting and assumes the channel is busy, but actually C's transmission to D would not interfere with B's transmission to A.
   - This leads to unnecessary waiting and reduced throughput.

   ```
   Exposed Terminal Problem:

       A ........... B ........... C ........... D

       B is sending to A.
       C hears B and thinks medium is busy.
       But C could safely send to D without interference.
   ```

**Summary:** Collision Detection (CD) requires the ability to transmit and listen simultaneously, which is not feasible in wireless communication due to the vast difference between transmitted and received signal strengths, plus the hidden/exposed terminal problems.

---

### Part (c): Techniques to Avoid Collisions in WLAN [4 Marks]

Since collision detection is not possible in WLANs, **Collision Avoidance (CA)** techniques are used instead. IEEE 802.11 uses **CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)**.

#### 1. CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)

**Basic Mechanism:**
- Before transmitting, the station senses the channel.
- If the channel is idle for a period called **DIFS (Distributed Inter-Frame Space)**, the station starts a random backoff timer.
- The station transmits only after the backoff timer expires (and the channel is still idle).
- After successful reception, the receiver sends an **ACK** after a **SIFS (Short Inter-Frame Space)** period.
- If no ACK is received, the sender assumes collision and retransmits.

```
CSMA/CA Timeline:

Sender:   |--DIFS--|--Backoff--|====DATA====|
                                              |--SIFS--|
Receiver:                                              |==ACK==|
```

#### 2. RTS/CTS (Request to Send / Clear to Send) Mechanism

This is used to solve the **hidden terminal problem**.

**Working:**
1. The sender first sends a small **RTS (Request to Send)** control frame to the receiver. The RTS frame contains the duration of the intended data transmission.
2. If the receiver is free, it replies with a **CTS (Clear to Send)** control frame, also containing the duration information.
3. All stations that hear the RTS or CTS set their **NAV (Network Allocation Vector)** timer to the specified duration and defer their transmission.
4. The sender transmits the data frame after receiving CTS.
5. The receiver sends an **ACK** after successfully receiving data.

```
RTS/CTS Mechanism:

  Station A         Station B (AP)         Station C
  (Sender)          (Receiver)             (Hidden)
     |                   |                     |
     |-----RTS---------->|                     |
     |                   |------CTS----------->|
     |<------CTS---------|                     |
     |                   |              [NAV Timer Set]
     |====DATA==========>|                     |
     |                   |              [Defers sending]
     |<------ACK---------|                     |
     |                   |              [NAV expires]
     |                   |                     |
```

#### 3. NAV (Network Allocation Vector) -- Virtual Carrier Sensing

- The NAV is a timer maintained by each station.
- When a station hears an RTS, CTS, or any frame with a duration field, it sets its NAV to that duration.
- The station will not transmit until the NAV timer reaches zero.
- This acts as a **virtual carrier sensing** mechanism complementing the physical carrier sensing.

#### 4. Inter-Frame Spacing (IFS) Priority Mechanism

Different IFS values give priority to different types of traffic:

| IFS Type | Full Name | Duration | Priority | Used For |
|----------|-----------|----------|----------|----------|
| **SIFS** | Short IFS | Shortest | Highest | ACK, CTS, Poll response |
| **PIFS** | PCF IFS | Medium | Medium | Polling by Access Point (PCF mode) |
| **DIFS** | DCF IFS | Longest | Lowest | Normal data frames (DCF mode) |

Since ACK and CTS use SIFS (shorter wait), they get higher priority than new data transmissions that must wait for DIFS.

#### 5. Binary Exponential Backoff in CSMA/CA

- Similar to CSMA/CD, CSMA/CA uses random backoff.
- The contention window starts at CW_min and doubles with each failed attempt up to CW_max.
- The backoff timer only counts down when the channel is idle.
- If the channel becomes busy during backoff, the timer is **frozen** and resumed after the channel is idle for DIFS again.

```
Backoff Timer Freezing:

Station: |--DIFS--|--Backoff (counting)--|FREEZE|--DIFS--|--Backoff (resume)--|==DATA==|
Channel:   idle     idle                  busy    idle      idle
```

**Key Point:** WLAN uses CSMA/CA (collision avoidance) instead of CSMA/CD (collision detection) because wireless stations cannot detect collisions during transmission. The RTS/CTS mechanism, NAV, and IFS prioritization together help minimize collisions.

---

<a id="q2"></a>
## Q2. Hamming Distance, Error Control, CRC Calculation [1+2+5]

### **[HIGHLY IMPORTANT]**

---

### Part (a): What is Hamming Distance? [1 Mark]

**Hamming Distance** is the number of bit positions in which two codewords of equal length differ.

- It is calculated by XOR-ing the two codewords and counting the number of 1s in the result.
- **Example:** Codeword A = `10101` and Codeword B = `11110`
  - A XOR B = `01011`
  - Number of 1s = 3
  - Hamming Distance = **3**

**Minimum Hamming Distance (d_min):** The smallest Hamming distance between any two valid codewords in a coding scheme.

---

### Part (b): Application of Hamming Distance in DLL Error Control [2 Marks]

Hamming distance determines the **error detection and correction capability** of a code:

| Capability | Requirement |
|------------|-------------|
| **Detect** up to `s` errors | d_min >= s + 1 |
| **Correct** up to `t` errors | d_min >= 2t + 1 |
| **Detect `s` and Correct `t`** errors (s >= t) | d_min >= s + t + 1 |

**Examples:**

1. **Single Parity Check Code:**
   - d_min = 2
   - Can detect 1-bit errors (2 >= 1 + 1)
   - Cannot correct any errors

2. **Hamming Code (SEC - Single Error Correction):**
   - d_min = 3
   - Can correct 1-bit errors (3 >= 2(1) + 1)
   - Can detect 2-bit errors (3 >= 2 + 1)

3. **Hamming Code with extra parity (SEC-DED):**
   - d_min = 4
   - Can correct 1-bit errors and detect 2-bit errors (4 >= 2 + 1 + 1)

**Application in Data Link Layer:**
- Error detection codes (like CRC, parity) are used in the DLL to detect errors in received frames.
- If errors are detected, the frame is either corrected (using FEC like Hamming code) or retransmitted (using ARQ).
- The choice of code depends on the channel error characteristics and the required reliability.

---

### Part (c): CRC Calculation [5 Marks]

**Given:**
- Data (Message) = `1101011011`
- Generator Polynomial = `10011` (which represents x^4 + x + 1)

**Step 1: Append zeros to the data**

The degree of the generator polynomial is 4 (since the generator has 5 bits, degree = 5 - 1 = 4).

Append 4 zeros to the data:
- Augmented Data = `1101011011` + `0000` = `11010110110000`

**Step 2: Perform Binary (Modulo-2) Division**

Divide the augmented data `11010110110000` by the generator `10011` using XOR long division.

At each step, we take 5 bits. If the MSB is 1, we XOR with the divisor. If MSB is 0, we XOR with 00000 (i.e., skip). Then we shift left and bring in the next bit.

```
Dividend:  1 1 0 1 0 1 1 0 1 1 0 0 0 0
Divisor:   1 0 0 1 1

Step 1:  11010               | MSB=1, XOR with 10011
     XOR 10011
         -----
         01001               | Bring down next bit (1) -> 10011

Step 2:  10011               | MSB=1, XOR with 10011
     XOR 10011
         -----
         00000               | Bring down next bit (1) -> 00001

Step 3:  00001               | MSB=0, no XOR (shift only)
                             | Bring down next bit (0) -> 00010

Step 4:  00010               | MSB=0, no XOR
                             | Bring down next bit (1) -> 00101

Step 5:  00101               | MSB=0, no XOR
                             | Bring down next bit (1) -> 01011

Step 6:  01011               | MSB=0, no XOR
                             | Bring down next bit (0) -> 10110

Step 7:  10110               | MSB=1, XOR with 10011
     XOR 10011
         -----
         00101               | Bring down next bit (0) -> 01010

Step 8:  01010               | MSB=0, no XOR
                             | Bring down next bit (0) -> 10100

Step 9:  10100               | MSB=1, XOR with 10011
     XOR 10011
         -----
         00111               | Bring down next bit (0) -> 01110

Step 10: 01110               | MSB=0, no XOR
                             | No more bits to bring down

Final Remainder (CRC) = 1110
```

**Step 3: Form the transmitted frame**

- **CRC (Remainder)** = `1110`
- **Transmitted Frame** = Original Data + CRC = `1101011011` + `1110` = **`11010110111110`**

**Verification at Receiver:**
- The receiver divides the received frame `11010110111110` by the generator `10011`.
- If the remainder is `0000`, no error occurred.
- If the remainder is non-zero, an error is detected.

| Component | Value |
|-----------|-------|
| Original Data | `1101011011` |
| Generator | `10011` |
| Number of check bits | 4 |
| CRC (Remainder) | `1110` |
| **Transmitted Frame** | **`11010110111110`** |

---

<a id="q3"></a>
## Q3. Backward Error Correction Methods, Pure Aloha vs Slotted Aloha [4+4]

### **[HIGHLY IMPORTANT]**

---

### Part (a): Different Ways to Correct Errors - Backward Error Correction [4 Marks]

**Backward Error Correction (BEC)** is also called **error correction by retransmission** or **ARQ (Automatic Repeat reQuest)**. In BEC, when the receiver detects an error, it requests the sender to retransmit the frame.

There are **three main ARQ techniques:**

#### 1. Stop-and-Wait ARQ

- The sender sends one frame and waits for an acknowledgment (ACK) or negative acknowledgment (NAK).
- If ACK is received, the sender sends the next frame.
- If NAK is received or a timeout occurs, the sender retransmits the same frame.

```
Sender                          Receiver
  |                                |
  |------- Frame 0 --------------->|
  |                                | (Checks for errors)
  |<---------- ACK 0 -------------|  (No error)
  |                                |
  |------- Frame 1 --------------->|
  |                                | (Error detected!)
  |<---------- NAK 1 -------------|
  |                                |
  |------- Frame 1 (retransmit) -->|
  |                                | (No error)
  |<---------- ACK 1 -------------|
```

**Features:**
- Simple to implement
- Very low utilization: Efficiency = 1 / (1 + 2a), where a = propagation delay / transmission time
- Uses sequence numbers 0 and 1 (alternating)

#### 2. Go-Back-N ARQ

- The sender can send up to **N** frames without waiting for an ACK (sliding window protocol).
- Window size at sender: N (where N <= 2^m - 1, m = number of bits in sequence number)
- Window size at receiver: 1
- If a frame is lost or has an error, the receiver discards it and all subsequent frames.
- The sender must **go back** and retransmit that frame and all subsequent frames.

**Features:**
- Better utilization than Stop-and-Wait
- Receiver is simple (window size = 1)
- Wasteful retransmissions if error rate is high
- Uses cumulative acknowledgments

#### 3. Selective Repeat ARQ

- The sender can send up to **N** frames without waiting for ACK.
- Window size at sender: N (where N <= 2^(m-1))
- Window size at receiver: N
- Only the **errored or lost frame** is retransmitted, not subsequent frames.
- The receiver buffers out-of-order frames and delivers them in order to the network layer.

**Features:**
- Most efficient in terms of retransmission
- Receiver is more complex (needs buffer, reordering)
- Uses individual (selective) acknowledgments and NAKs

#### Comparison of ARQ Methods

| Feature | Stop-and-Wait | Go-Back-N | Selective Repeat |
|---------|---------------|-----------|-----------------|
| Sender Window Size | 1 | N (2^m - 1) | N (2^(m-1)) |
| Receiver Window Size | 1 | 1 | N (2^(m-1)) |
| Retransmission | Only lost frame | Lost + all subsequent | Only lost frame |
| Efficiency | Low | Medium | High |
| Receiver Complexity | Simple | Simple | Complex |
| NAK used | Yes | Optional | Yes |
| Buffer at Receiver | No | No | Yes |

---

### Part (b): Pure Aloha vs Slotted Aloha [4 Marks]

#### Pure Aloha

- Developed at the University of Hawaii (1970) by Norman Abramson.
- **Protocol:** A station transmits a frame whenever it has data to send, regardless of whether the channel is busy.
- If a collision occurs (no ACK received within a timeout period), the station waits for a **random backoff time** and retransmits.

**Vulnerable Period (Collision Window):**
- A frame transmitted at time `t0` is vulnerable to collision from any frame sent between `t0 - T_fr` and `t0 + T_fr` (where T_fr = frame transmission time).
- **Vulnerable period = 2 x T_fr**

```
Pure Aloha - Vulnerable Period:

          |<------- 2 * Tfr ------->|
          |                          |
  --------|---------|t0|---------|----------
     t0 - Tfr       ^        t0 + Tfr
                  Our frame

  Any frame that starts within this window will collide.
```

**Condition for No Collision in Pure Aloha:**
- No other station should transmit during the vulnerable period of 2 x T_fr.
- The probability of no collision depends on the traffic load (G).

**Maximum Throughput:**
- S = G x e^(-2G)
- **Maximum throughput S_max = 1/(2e) = 0.184 = 18.4%** (at G = 0.5)

#### Slotted Aloha

- Time is divided into discrete **slots**, each equal to one frame transmission time (T_fr).
- A station can only begin transmission at the **start of a time slot**.
- If a collision occurs, the station waits for a random number of slots and retransmits.

**Vulnerable Period (Collision Window):**
- Since all transmissions are synchronized to slot boundaries, a frame is only vulnerable to collisions from frames sent in the **same time slot**.
- **Vulnerable period = T_fr** (half of pure Aloha)

```
Slotted Aloha - Time Slots:

  |  Slot 1  |  Slot 2  |  Slot 3  |  Slot 4  |  Slot 5  |
  |  Frame A  |          |Frame B   | Collision | Frame D  |
  |  SUCCESS  |  EMPTY   |Frame C   | (B & C)   | SUCCESS  |
  |           |          | COLLISION|           |          |
```

**Condition for No Collision in Slotted Aloha:**
- No other station should transmit in the **same time slot**.
- Vulnerable period is only T_fr (one slot).

**Maximum Throughput:**
- S = G x e^(-G)
- **Maximum throughput S_max = 1/e = 0.368 = 36.8%** (at G = 1.0)

#### Comparison Table: Pure Aloha vs Slotted Aloha

| Feature | Pure Aloha | Slotted Aloha |
|---------|------------|---------------|
| Time Division | Continuous (no slots) | Discrete time slots |
| Transmission Time | Any time | Beginning of slot only |
| Vulnerable Period | 2 x T_fr | T_fr |
| Maximum Throughput | 18.4% (at G=0.5) | 36.8% (at G=1.0) |
| Throughput Formula | S = G.e^(-2G) | S = G.e^(-G) |
| Synchronization | Not required | Required (clock sync) |
| Complexity | Simpler | More complex |
| Condition for No Collision | No station transmits in interval [t0-Tfr, t0+Tfr] | No station transmits in the same slot |
| Efficiency | Lower | Double of Pure Aloha |

```
Throughput Comparison Graph (Approximate):

  S (Throughput)
  ^
  |
0.368|              * (Slotted Aloha peak at G=1)
  |            *   *
  |          *       *
  |        *           *
0.184|     * .  .  . (Pure Aloha peak at G=0.5)
  |   *  .        .     *
  |  * .            .      *
  | *.                .       *
  |*                    .        *
  +-------------------------------------------> G (Offered Load)
  0    0.5     1.0     1.5     2.0
```

---

<a id="q4"></a>
## Q4. Go-Back-N ARQ, Selective Repeat ARQ, CSMA/CD vs CSMA [4+4]

### **[IMPORTANT]**

---

### Part (a): Go-Back-N ARQ [4 Marks]

**Go-Back-N ARQ** is a sliding window protocol where the sender can transmit up to **N frames** before receiving an acknowledgment.

**Key Parameters:**
- Sender window size: **N = 2^m - 1** (where m = number of bits in sequence number)
- Receiver window size: **1**
- Uses **cumulative ACK**: ACK(n) means all frames up to frame n-1 have been received correctly.

**Working:**

1. The sender transmits frames 0, 1, 2, ..., N-1 without waiting for ACK.
2. The receiver only accepts the frame it expects (in sequence). If it receives an out-of-order frame, it discards it and resends the ACK for the last correctly received in-order frame.
3. When the sender receives ACK(n), it slides its window forward and can send new frames.
4. If a timer expires for the oldest unacknowledged frame, the sender **goes back** and retransmits that frame and all subsequent frames.

**Example (Window size N = 4, Sequence numbers 0-7):**

```
Go-Back-N ARQ Example (N=4):

Sender                                  Receiver
  |                                        |
  |------- Frame 0 ----------------------->| Accepted (expected 0)
  |------- Frame 1 ----------------------->| Accepted (expected 1)
  |------- Frame 2 ---X (lost) ------>     |
  |------- Frame 3 ----------------------->| Discarded (expected 2)
  |                                        |
  |<------------- ACK 1 ------------------|  (Cumulative: 0,1 received)
  |<------------- ACK 1 ------------------|  (Still expecting 2)
  |                                        |
  | Timer for Frame 2 expires!             |
  | GO BACK to Frame 2:                    |
  |                                        |
  |------- Frame 2 (retransmit) ---------->| Accepted (expected 2)
  |------- Frame 3 (retransmit) ---------->| Accepted (expected 3)
  |------- Frame 4 ----------------------->| Accepted (expected 4)
  |------- Frame 5 ----------------------->| Accepted (expected 5)
  |                                        |
  |<------------- ACK 5 ------------------|  (All received up to 5)

Note: When Frame 2 was lost, Frame 3 was also discarded even though
it arrived correctly, because receiver only accepts in-order frames.
```

**Advantages:**
- Simple receiver (no buffering needed)
- Good performance on low error rate channels

**Disadvantages:**
- Wastes bandwidth by retransmitting frames that were received correctly
- Inefficient on high error rate or high latency channels

---

### Part (b): Selective Repeat ARQ [4 Marks]

**Selective Repeat ARQ** is a sliding window protocol where only the **errored or lost frames** are retransmitted, not subsequent frames.

**Key Parameters:**
- Sender window size: **N = 2^(m-1)** (where m = number of bits in sequence number)
- Receiver window size: **N = 2^(m-1)**
- Uses **individual ACK**: Each frame is acknowledged separately.
- **NAK (Negative Acknowledgment)** can be sent for specifically damaged frames.

**Working:**

1. The sender transmits frames within its window.
2. The receiver accepts frames even if they arrive **out of order**, buffering them.
3. When a frame is missing or erroneous, the receiver sends a NAK for that specific frame.
4. The sender retransmits **only** the specific frame that was lost/erroneous.
5. Once the receiver has all frames in sequence, it delivers them to the upper layer.

**Example (Window size N = 4, Sequence numbers 0-7):**

```
Selective Repeat ARQ Example (N=4):

Sender                                   Receiver
  |                                         |
  |------- Frame 0 ----------------------->| Accepted, delivered
  |------- Frame 1 ----------------------->| Accepted, delivered
  |------- Frame 2 ---X (lost) ----->      |
  |------- Frame 3 ----------------------->| Buffered (out of order)
  |                                         |
  |<------------- ACK 0 -------------------|
  |<------------- ACK 1 -------------------|
  |<------------- NAK 2 -------------------|  (Frame 2 missing!)
  |<------------- ACK 3 -------------------|
  |                                         |
  |------- Frame 4 ----------------------->| Buffered
  |------- Frame 5 ----------------------->| Buffered
  |------- Frame 2 (retransmit only 2) --->| Accepted!
  |                                         |
  |  Now receiver has 2,3,4,5 in order      |
  |  Delivers 2,3,4,5 to network layer     |
  |                                         |
  |<------------- ACK 2 -------------------|
  |<------------- ACK 4 -------------------|
  |<------------- ACK 5 -------------------|
```

**Advantages:**
- Efficient use of bandwidth (only retransmit what is lost)
- Better performance on high error rate or high latency channels

**Disadvantages:**
- Complex receiver (needs buffer and sorting logic)
- More memory required at receiver

---

### Comparison: Go-Back-N vs Selective Repeat

| Feature | Go-Back-N | Selective Repeat |
|---------|-----------|-----------------|
| Sender Window | 2^m - 1 | 2^(m-1) |
| Receiver Window | 1 | 2^(m-1) |
| Retransmission | All frames from error onwards | Only the errored frame |
| Receiver Buffer | Not needed | Required |
| ACK Type | Cumulative | Individual |
| NAK | Optional | Used |
| Efficiency | Lower (wastes bandwidth) | Higher |
| Complexity | Simpler | More complex |

---

### Part (c): How is CSMA/CD Better than CSMA? [4 Marks]

**CSMA (Carrier Sense Multiple Access)** only senses the channel before transmission. Once a station starts transmitting, it completes the entire frame even if a collision occurs.

**CSMA/CD** adds **Collision Detection** -- the station listens while transmitting and stops immediately upon detecting a collision.

| Feature | CSMA (without CD) | CSMA/CD |
|---------|-------------------|---------|
| Collision Detection | No (during transmission) | Yes (during transmission) |
| Wasted Time on Collision | Entire frame transmission time | Only until collision is detected |
| Jam Signal | Not sent | Sent to notify all stations |
| Channel Recovery | Slow (full frame wasted) | Fast (abort + jam + backoff) |
| Throughput | Lower | Higher |
| Bandwidth Efficiency | Poor on collisions | Much better |

**Why CSMA/CD is better:**

1. **Reduced Wasted Bandwidth:** In CSMA, when two stations collide, both continue sending their entire frames, wasting the entire frame transmission time. In CSMA/CD, collision is detected early (usually within the first 512 bits in Ethernet), and transmission is aborted immediately.

2. **Faster Recovery:** CSMA/CD stations send a short jam signal and then enter the backoff period. This means the channel becomes available much sooner.

3. **Higher Throughput:** Because less time is wasted on collisions, the effective throughput of CSMA/CD is significantly higher than plain CSMA.

```
Collision Comparison:

CSMA (no CD) - Full frame wasted:
Station A: |========== FRAME A (entire frame sent) ==========|
Station B:      |========== FRAME B (entire frame sent) ======|
                ^                                              ^
            Collision starts                        Both finish (wasted!)

CSMA/CD - Early abort:
Station A: |==== |JAM| --backoff-- |====== FRAME A ======|
Station B:   |== |JAM| --backoff-- |
              ^    ^
         Collision  Abort!
         detected   (saved time!)
```

4. **Better Utilization:** The utilization of CSMA/CD is approximately:
   - Efficiency = 1 / (1 + 5a), where a = propagation delay / transmission time
   - This is significantly better than CSMA variants.

---

<a id="q5"></a>
## Q5. Functions of DLL, Collision Detection in CSMA/CD, Ethernet Standards [2+3+3]

### **[IMPORTANT]**

---

### Part (a): Functions of Data Link Layer [2 Marks]

The Data Link Layer (Layer 2 of OSI model) provides the following functions:

1. **Framing:** Divides the stream of bits from the physical layer into manageable units called frames. Adds header and trailer to the network layer packet.

2. **Physical Addressing (MAC Addressing):** Adds the sender's and receiver's physical (MAC) addresses to the frame header for local delivery.

3. **Error Control:** Detects and possibly corrects errors that occur during transmission using techniques like CRC, checksum, parity bits. Uses ACK/NAK and retransmission (ARQ).

4. **Flow Control:** Prevents the sender from overwhelming the receiver. Mechanisms include Stop-and-Wait, Sliding Window protocols.

5. **Access Control (Media Access Control):** When multiple devices share a link, determines which device has control of the channel at any given time. Uses protocols like CSMA/CD, Token Passing, Aloha.

6. **Link Management:** Establishes, maintains, and terminates the data link connection between two adjacent nodes.

---

### Part (b): How to Detect Signal Collision in CSMA/CD [3 Marks]

In CSMA/CD, collision detection is performed at the **physical layer** while the station is transmitting. The following mechanisms are used:

#### Method: Signal Comparison / Voltage Level Detection

1. **During transmission**, the station simultaneously sends data on the medium and monitors the signal on the medium.

2. **In baseband signaling** (used in Ethernet), the station compares its transmitted signal with the signal observed on the cable:
   - If the observed signal matches the transmitted signal, no collision has occurred.
   - If the observed signal differs (higher voltage levels due to overlapping signals), a **collision is detected**.

3. **Voltage-based detection in coaxial Ethernet:**
   - Normal signal: voltage level corresponds to one station's signal.
   - Collision: the voltage level exceeds the normal threshold because two or more signals overlap, resulting in a signal that is detectably different.

```
Signal Levels on the Medium:

Normal Transmission (No Collision):
Voltage
  ^
  |  +--+     +--+     +--+
  |  |  |     |  |     |  |
  +--+  +--+--+  +--+--+  +-----> Time
  (Signal matches what was sent)

Collision Detected:
Voltage
  ^
  | +--++--+--++--+--+
  | |  ||  |  ||  |  |    <- Combined signal
  +-+--++--+--++--+--+-----> Time
  (Signal is garbled / amplitude exceeds threshold)
```

4. **In Manchester Encoding** (used in 10 Mbps Ethernet):
   - Each bit period has a transition in the middle.
   - During collision, the transitions from multiple transmitters overlap, creating an invalid Manchester encoding pattern.
   - The transceiver detects this invalid pattern as a collision.

5. **After detection:**
   - The station immediately stops sending data.
   - Sends a **48-bit jam signal** to ensure all stations know a collision occurred.
   - Applies **Binary Exponential Backoff** algorithm and retries.

**Key Constraint:**
- For collision detection to work, the frame must be long enough that the collision signal propagates back to the sender before the sender finishes transmitting.
- **Minimum frame size = 2 x Propagation Time x Data Rate**
- For standard 10 Mbps Ethernet (2500m max): minimum frame = 512 bits = 64 bytes.

---

### Part (c): Ethernet Cable Specification Standards for IEEE 802.3 [3 Marks]

| Standard | Name | Cable Type | Max Segment Length | Data Rate | Topology |
|----------|------|------------|-------------------|-----------|----------|
| 10Base5 | Thick Ethernet | Thick Coaxial (RG-8) | 500 m | 10 Mbps | Bus |
| 10Base2 | Thin Ethernet / Cheapernet | Thin Coaxial (RG-58) | 185 m | 10 Mbps | Bus |
| 10Base-T | Twisted Pair Ethernet | Cat 3/5 UTP | 100 m | 10 Mbps | Star |
| 10Base-F | Fiber Ethernet | Fiber Optic | 2000 m | 10 Mbps | Star |
| 100Base-TX | Fast Ethernet | Cat 5 UTP | 100 m | 100 Mbps | Star |
| 100Base-FX | Fast Ethernet (Fiber) | Fiber Optic | 412 m (HD) / 2000 m (FD) | 100 Mbps | Star |
| 1000Base-T | Gigabit Ethernet | Cat 5e/6 UTP | 100 m | 1 Gbps | Star |
| 1000Base-SX | Gigabit (Short Wave) | Multimode Fiber | 550 m | 1 Gbps | Star |
| 1000Base-LX | Gigabit (Long Wave) | Single-mode Fiber | 5000 m | 1 Gbps | Star |
| 10GBase-T | 10 Gigabit Ethernet | Cat 6a/7 UTP | 100 m | 10 Gbps | Star |

**Naming Convention:** `<Speed><Signaling><Segment or Medium>`
- **Speed:** Data rate in Mbps (10, 100, 1000, 10G)
- **Signaling:** Base = Baseband, Broad = Broadband
- **Segment/Medium:** 5 = 500m, 2 = 185m, T = Twisted Pair, F/FX/SX/LX = Fiber

---

<a id="q6"></a>
## Q6. Multiple Access Protocols, Framing Techniques [2+6]

### **[IMPORTANT]**

---

### Part (a): What are Multiple Access Protocols? [2 Marks]

**Multiple Access Protocols** are a set of rules/protocols that coordinate how multiple stations share a common communication medium (broadcast link) to avoid or manage collisions.

When multiple devices are connected to a shared medium, they need a mechanism to determine **who can transmit and when**. Multiple access protocols provide this coordination.

**Classification of Multiple Access Protocols:**

```
Multiple Access Protocols
|
+--- Random Access (Contention)
|    |--- ALOHA (Pure & Slotted)
|    |--- CSMA (1-persistent, non-persistent, p-persistent)
|    |--- CSMA/CD
|    |--- CSMA/CA
|
+--- Controlled Access
|    |--- Reservation
|    |--- Polling
|    |--- Token Passing
|
+--- Channelization
     |--- FDMA (Frequency Division Multiple Access)
     |--- TDMA (Time Division Multiple Access)
     |--- CDMA (Code Division Multiple Access)
```

- **Random Access:** Stations compete for the channel. No station has priority. Collisions may occur and are handled.
- **Controlled Access:** Stations take turns or are given permission to transmit. No collisions.
- **Channelization:** The channel is divided into separate portions (by frequency, time, or code) allocated to each station.

---

### Part (b): Various Framing Techniques at Data Link Layer [6 Marks]

**Framing** is the process of dividing a continuous bit stream into discrete units called **frames**. The receiver must be able to identify the start and end of each frame.

There are **four main framing techniques:**

#### 1. Character Count (Byte Count)

- A field in the frame header specifies the **total number of characters (bytes)** in the frame, including the count field itself.
- The receiver reads the count field and knows exactly how many bytes to read for the current frame.

```
Character Count Framing:

  |5| A | B | C | D |7| E | F | G | H | I | J |5| K | L | M | N |
   ^                  ^                          ^
   |                  |                          |
  Count=5            Count=7                    Count=5
  (5 bytes           (7 bytes                   (5 bytes
   in frame)          in frame)                  in frame)
```

**Problem:** If the count field is corrupted, the receiver loses synchronization and cannot find the start of the next frame. Recovery is very difficult.

```
Error in count field:

  |5| A | B | C | D |7| E | F | G | H | I | J |
                      ^
                  If this becomes 5 due to error:
  |5| A | B | C | D |5| E | F | G | H | I | J |
                      ^
                   Receiver thinks frame is only 5 bytes
                   and misinterprets the rest.
```

**Disadvantage:** Not used alone due to vulnerability to errors in the count field.

#### 2. Character Stuffing (Byte Stuffing)

- Special characters mark the **beginning and end** of each frame:
  - **FLAG** character marks the start and end of a frame.
  - **ESC (Escape)** character is used when the FLAG or ESC character appears in the data.
- If the FLAG byte appears in the data, an ESC byte is inserted before it (**byte stuffing**).
- If the ESC byte appears in the data, another ESC byte is inserted before it.

```
Character Stuffing:

Original Data:  ... A FLAG B ESC C ...

After Stuffing:

|FLAG| ... | A | ESC | FLAG | B | ESC | ESC | C | ... |FLAG|
  ^                   ^                 ^                ^
Start              Stuffed           Stuffed            End
flag               ESC before        ESC before         flag
                   FLAG in data      ESC in data
```

**Destuffing at Receiver:**
- Receiver removes the leading ESC characters:
  - ESC + FLAG --> FLAG (data)
  - ESC + ESC --> ESC (data)

**Disadvantage:** Tied to 8-bit character encoding. Not suitable for arbitrary bit patterns.

#### 3. Bit Stuffing

- Used in protocols like **HDLC (High-Level Data Link Control)** and **PPP**.
- A special bit pattern called a **flag** marks the beginning and end of each frame.
- Flag pattern: **01111110** (0x7E)
- **Bit Stuffing Rule:** Whenever the sender encounters **five consecutive 1s** in the data, it automatically inserts (stuffs) a **0** bit after them.
- This ensures the flag pattern `01111110` never appears in the data.

```
Bit Stuffing Example:

Original Data:    0 1 1 1 1 1 1 0 1 1 0 0 0 1 1 1 1 1 0 1

After Stuffing:   0 1 1 1 1 1 [0] 1 0 1 1 0 0 0 1 1 1 1 1 [0] 0 1
                              ^                               ^
                         Stuffed 0                        Stuffed 0
                    (after five 1s)                   (after five 1s)

Transmitted Frame:
|01111110| 0 1 1 1 1 1 0 1 0 1 1 0 0 0 1 1 1 1 1 0 0 1 |01111110|
  FLAG                    DATA (with stuffed bits)           FLAG
```

**Destuffing at Receiver:**
- After every five consecutive 1s, the receiver removes the next 0 bit.
- If the 6th bit after five 1s is a 1, it is recognized as a flag.

**Advantage:** Works with any bit pattern, not limited to character boundaries.

#### 4. Physical Layer Coding Violations

- Used in networks that use **redundant encoding** at the physical layer (e.g., Manchester encoding, 4B/5B encoding).
- In Manchester encoding, each bit period has a transition:
  - 0 = high-to-low transition
  - 1 = low-to-high transition
- **Coding violations** (no transition or wrong transition) are impossible in normal data.
- These violations are used as frame delimiters.

```
Manchester Encoding with Violations:

Normal Data:     _|-|_|-|-|_|_|-|
                  0   0  1  1  0

Violation:       _|--|--|  (no mid-bit transition)
                 Used as frame delimiter
```

**Advantage:** No overhead from stuffing; frame boundaries are unambiguous.
**Disadvantage:** Only works with encoding schemes that have redundancy.

#### Summary Table

| Technique | Delimiter | Stuffing | Used In |
|-----------|-----------|----------|---------|
| Character Count | Count field in header | None | Rarely used alone |
| Character Stuffing | FLAG byte | ESC + FLAG, ESC + ESC | BSC protocol, PPP |
| Bit Stuffing | 01111110 flag | 0 after five 1s | HDLC, PPP |
| Coding Violation | Invalid encoding pattern | None | 802.3 (Manchester), Token Ring |

---

<a id="q7"></a>
## Q7. Piggybacking, Flow Control, CRC Calculation [1+2+5]

### **[IMPORTANT]**

---

### Part (a): What is Piggybacking? [1 Mark]

**Piggybacking** is a technique used in data link layer protocols where the **acknowledgment (ACK)** for a received frame is sent along with (attached to) the **next outgoing data frame** instead of sending a separate ACK frame.

- Instead of sending a separate ACK, the receiver waits briefly for a data frame it needs to send.
- The ACK information is "piggybacked" onto the outgoing data frame by including it in the frame header.
- This reduces overhead by eliminating separate ACK frames and improves channel utilization.

```
Without Piggybacking:
Node A:  |--Data-->|          |--Data-->|
Node B:       |<--ACK--|  |<--Data--|  |<--ACK--|

With Piggybacking:
Node A:  |--Data-->|              |--Data-->|
Node B:       |<--Data+ACK--|         |<--Data+ACK--|
              (ACK piggybacked        (ACK piggybacked
               on data frame)         on data frame)
```

---

### Part (b): Piggybacking in DLL Flow Control [2 Marks]

**Flow control** ensures that the sender does not overwhelm the receiver by sending frames faster than the receiver can process them.

**Application of Piggybacking in Flow Control:**

1. In **bidirectional (full-duplex)** communication, both sides are sending and receiving data simultaneously.

2. Without piggybacking, each side sends:
   - Data frames in one direction
   - Separate ACK frames in the other direction
   - This doubles the number of frames on the medium.

3. With piggybacking in **sliding window protocols**:
   - Each data frame contains an **ACK field** in its header.
   - When Node A sends a data frame to Node B, it includes the ACK number for the last correctly received frame from B.
   - Similarly, when B sends data to A, it includes the ACK for frames received from A.

4. **Delayed ACK Timer:**
   - The receiver starts a short timer when it receives a data frame.
   - If the receiver has data to send before the timer expires, it piggybacks the ACK onto the data frame.
   - If the timer expires before the receiver has data to send, it sends a standalone ACK to avoid excessive delay.

**Benefits for Flow Control:**
- Reduces traffic on the medium (fewer separate ACK frames).
- Improves channel utilization and throughput.
- Works well with sliding window flow control (both Go-Back-N and Selective Repeat).

---

### Part (c): CRC Calculation [5 Marks]

**Given:**
- Data (Message) = `100100`
- Generator Polynomial = `1101` (which represents x^3 + x^2 + 1)

**Step 1: Append zeros to the data**

Degree of generator polynomial = 3 (generator has 4 bits, degree = 4 - 1 = 3).

Append 3 zeros to the data:
- Augmented Data = `100100` + `000` = `100100000`

**Step 2: Perform Binary (Modulo-2) Division**

Divide `100100000` by `1101`:

```
              1 1 1 0 1 1
        +---------------------
  1101  | 1 0 0 1 0 0 0 0 0
          1 1 0 1
          -------
          0 1 0 0 0
            1 1 0 1
            -------
            0 1 0 1 0
              1 1 0 1
              -------
              0 1 1 1 0
                1 1 0 1
                -------
                0 0 1 1 0
                  0 0 0 0
                  -------
                  0 1 1 0 0
                    1 1 0 1
                    -------
                    0 0 0 1  <-- Remainder (CRC)
```

**Detailed Step-by-Step:**

```
Step 1: Take first 4 bits: 1001
        1001 XOR 1101 = 0100
        Bring down next bit (0): 01000

Step 2: 01000 -> take 4 bits from MSB: 0100
        MSB is 0, so look at it as: bring leading portion forward
        Actually let me redo properly:

Dividend:  1 0 0 1 0 0 0 0 0
Divisor:   1 1 0 1

Position 1: Take 1001
  1001 XOR 1101 = 0100                    | Quotient bit: 1
  Remainder: 100, bring down 0 -> 1000

Position 2: Take 1000
  1000 XOR 1101 = 0101                    | Quotient bit: 1
  Remainder: 101, bring down 0 -> 1010

Position 3: Take 1010
  1010 XOR 1101 = 0111                    | Quotient bit: 1
  Remainder: 111, bring down 0 -> 1110

Position 4: Take 1110
  1110 XOR 1101 = 0011                    | Quotient bit: 1
  Remainder: 011, bring down 0 -> 0110

Position 5: Take 0110
  MSB = 0, so XOR with 0000               | Quotient bit: 0
  Remainder: 110, bring down 0 -> 1100

Position 6: Take 1100
  1100 XOR 1101 = 0001                    | Quotient bit: 1
  Remainder: 001

Final Remainder (CRC) = 001
Quotient = 111101
```

**Step 3: Form the transmitted frame**

- **CRC (Remainder)** = `001`
- **Transmitted Frame** = Original Data + CRC = `100100` + `001` = **`100100001`**

**Verification at Receiver:**

The receiver divides the received frame `100100001` by the generator `1101`:

```
Verification: 100100001 / 1101

Position 1: 1001 XOR 1101 = 0100    Remainder: 100, next: 1000
Position 2: 1000 XOR 1101 = 0101    Remainder: 101, next: 1010
Position 3: 1010 XOR 1101 = 0111    Remainder: 111, next: 1110
Position 4: 1110 XOR 1101 = 0011    Remainder: 011, next: 0110
Position 5: 0110 XOR 0000 = 0110    Remainder: 110, next: 1101
Position 6: 1101 XOR 1101 = 0000    Remainder: 000

Final Remainder = 000 --> No Error! Frame is correct.
```

| Component | Value |
|-----------|-------|
| Original Data | `100100` |
| Generator | `1101` |
| Number of check bits | 3 |
| CRC (Remainder) | `001` |
| **Transmitted Frame** | **`100100001`** |

---

<a id="q8"></a>
## Q8. Bridge - Working and Throughput Improvement over Repeater [8]

### **[IMPORTANT]**

---

### What is a Bridge? [2 Marks]

A **bridge** is a Data Link Layer (Layer 2) networking device that connects two or more LAN segments and forwards frames between them based on **MAC (physical) addresses**.

- Operates at the **Data Link Layer** of the OSI model.
- Reads the destination MAC address from each incoming frame.
- Maintains a **forwarding table (MAC address table)** that maps MAC addresses to port numbers.
- Filters and forwards frames intelligently -- only forwards a frame to the segment where the destination resides.

---

### How Does a Bridge Work? [3 Marks]

A bridge uses a **learning and forwarding** algorithm:

#### 1. Learning Phase (Building the Forwarding Table)

- When a frame arrives on a port, the bridge records the **source MAC address** and the **port number** in its forwarding table.
- Over time, the bridge learns which MAC addresses are reachable through which ports.

#### 2. Forwarding/Filtering Phase

When a frame arrives, the bridge looks up the **destination MAC address** in its forwarding table:

| Scenario | Action |
|----------|--------|
| Destination is on the **same** segment as the source | **Filter** (discard) -- do not forward |
| Destination is on a **different** segment | **Forward** to the appropriate port |
| Destination is **unknown** (not in table) | **Flood** -- forward to all ports except the source port |
| Destination is **broadcast** (FF:FF:FF:FF:FF:FF) | **Flood** -- forward to all ports except the source port |

```
Bridge Operation Example:

 Segment 1                          Segment 2
+--------+    +--------+         +--------+    +--------+
|Station |    |Station |         |Station |    |Station |
|  A     |    |  B     |         |  C     |    |  D     |
+---+----+    +---+----+         +---+----+    +---+----+
    |             |                  |              |
====|=============|=====[BRIDGE]=====|==============|====
              Port 1       |       Port 2
                    +------+------+
                    | Forwarding  |
                    | Table:      |
                    | A -> Port 1 |
                    | B -> Port 1 |
                    | C -> Port 2 |
                    | D -> Port 2 |
                    +-------------+

Scenario 1: A sends to B
  Bridge sees destination B is on Port 1 (same as source).
  Action: FILTER (do not forward to Segment 2).

Scenario 2: A sends to C
  Bridge sees destination C is on Port 2 (different from source).
  Action: FORWARD frame to Port 2 (Segment 2).

Scenario 3: A sends to unknown address E
  Bridge does not find E in table.
  Action: FLOOD to all ports except Port 1.
```

#### 3. Aging

- Entries in the forwarding table have a **timeout** (typically 5 minutes).
- If no frame from a MAC address is received within the timeout, the entry is removed.
- This handles station movements and removals.

---

### How a Bridge Increases Throughput Compared to a Repeater [3 Marks]

#### Repeater (Layer 1 Device)

- A **repeater** operates at the Physical Layer (Layer 1).
- It receives a signal, regenerates/amplifies it, and forwards it to **all** connected segments.
- It does NOT look at MAC addresses or frame content.
- All segments connected by repeaters form a **single collision domain**.
- If any station transmits, all stations on all segments must wait.

#### Bridge (Layer 2 Device) - Throughput Advantages

1. **Collision Domain Separation:**
   - A bridge **divides** the network into separate collision domains.
   - Each segment is its own collision domain.
   - Stations on different segments can transmit simultaneously without collision.

   ```
   Repeater (Single Collision Domain):

   [A]--[B]--[REPEATER]--[C]--[D]
   <------One Collision Domain------>
   Only ONE station can transmit at a time.

   Bridge (Separate Collision Domains):

   [A]--[B]--[BRIDGE]--[C]--[D]
   <--Domain 1-->      <--Domain 2-->
   A can talk to B while C talks to D simultaneously!
   ```

2. **Traffic Filtering:**
   - A bridge filters **local traffic** -- frames destined for stations on the same segment are not forwarded to other segments.
   - A repeater forwards ALL traffic to ALL segments, including local traffic.
   - This dramatically reduces unnecessary traffic on each segment.

3. **Increased Aggregate Throughput:**
   - With a repeater: Total throughput = bandwidth of one segment (e.g., 10 Mbps).
   - With a bridge: Total throughput = bandwidth per segment x number of independent conversations.
   - If Segment 1 handles 10 Mbps locally and Segment 2 handles 10 Mbps locally, the aggregate throughput is up to 20 Mbps.

4. **Reduced Collisions:**
   - Fewer stations per collision domain = fewer collisions.
   - Fewer collisions = more successful transmissions = higher throughput.

5. **Support for Different Standards:**
   - A bridge can connect segments with different speeds or different MAC protocols (e.g., Ethernet to Token Ring via a translation bridge).
   - A repeater can only connect segments of the same type and speed.

#### Comparison Summary

| Feature | Repeater | Bridge |
|---------|----------|--------|
| OSI Layer | Layer 1 (Physical) | Layer 2 (Data Link) |
| Collision Domain | Single (extends it) | Separate per port |
| Addressing | None (bit-level) | MAC address based |
| Filtering | No | Yes |
| Traffic Forwarding | All frames to all ports | Only necessary frames |
| Throughput | Limited (shared) | Higher (aggregate) |
| Simultaneous Tx | No | Yes (different segments) |
| Broadcast Handling | Forwards all | Forwards all (same broadcast domain) |
| Latency | Very low | Slightly higher (processing) |

---

<a id="q9"></a>
## Q9. Ethernet (IEEE 802.3) Frame Structure [4]

### **[ASKED]**

---

### Ethernet Frame Format (IEEE 802.3)

```
+----------+------+------+------+--------+---------+-----+
| Preamble | SFD  | Dest | Src  | Length/| Data +  | FCS |
|          |      | MAC  | MAC  | Type   | Padding |     |
+----------+------+------+------+--------+---------+-----+
| 7 bytes  |1 byte|6 bytes|6 bytes|2 bytes|46-1500  |4 bytes|
|          |      |       |       |        | bytes   |      |
+----------+------+------+------+--------+---------+------+

|<-- Not part of frame -->|<---- Frame (64 to 1518 bytes) ---->|
     (Physical Layer)             (Data Link Layer)
```

### Field Descriptions

| Field | Size | Function |
|-------|------|----------|
| **Preamble** | 7 bytes (56 bits) | Pattern of alternating 1s and 0s (`10101010...`). Used for clock synchronization between sender and receiver. Allows the receiver's PLL (Phase-Locked Loop) to lock onto the sender's bit timing. |
| **SFD (Start Frame Delimiter)** | 1 byte (8 bits) | Pattern `10101011`. The last two bits `11` signal the receiver that the actual frame content starts next. Marks the end of timing synchronization. |
| **Destination MAC Address** | 6 bytes (48 bits) | Physical address of the intended receiver. Can be unicast (single station), multicast (group), or broadcast (`FF:FF:FF:FF:FF:FF`). First bit: 0 = unicast, 1 = multicast. |
| **Source MAC Address** | 6 bytes (48 bits) | Physical address of the sending station. Always a unicast address. Used by the receiver to identify the sender and by bridges/switches for learning. |
| **Length/Type** | 2 bytes (16 bits) | In IEEE 802.3: indicates the **length** of the data field in bytes. In Ethernet II (DIX): indicates the **type** of the upper-layer protocol (e.g., 0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6). Values <= 1500 are interpreted as length; values >= 1536 (0x0600) are type. |
| **Data + Padding** | 46 to 1500 bytes | Carries the payload (network layer packet). **Minimum 46 bytes** -- if the data is less than 46 bytes, padding (zeros) is added to meet the minimum frame size of 64 bytes (required for collision detection). **Maximum 1500 bytes** (Maximum Transmission Unit / MTU). |
| **FCS (Frame Check Sequence)** | 4 bytes (32 bits) | Contains a **CRC-32** (Cyclic Redundancy Check) value computed over all fields from Destination MAC to the end of Data. Used for error detection. The receiver recalculates the CRC and compares it with the FCS; if they differ, the frame is discarded. |

### Important Notes

- **Minimum frame size = 64 bytes** (excluding Preamble and SFD): 6 + 6 + 2 + 46 + 4 = 64 bytes.
- **Maximum frame size = 1518 bytes** (excluding Preamble and SFD): 6 + 6 + 2 + 1500 + 4 = 1518 bytes.
- The **Preamble and SFD** are considered part of the Physical Layer, not the frame itself.
- The minimum data payload of 46 bytes ensures the frame is at least 512 bits long (at 10 Mbps), which is necessary for CSMA/CD collision detection to work within the maximum network diameter.
- **Inter-Frame Gap (IFG):** A minimum gap of 96 bit-times (9.6 microseconds at 10 Mbps) must exist between consecutive frames to allow stations to process the previous frame.

---

<a id="q10"></a>
## Q10. DLL Framing Mechanisms, FDDI Features [8]

### **[ASKED]**

---

### Part (a): Data Link Layer Framing Mechanisms [4 Marks]

Framing is the process of encapsulating network layer packets into data link layer frames. The DLL must provide a way for the receiver to identify the boundaries (start and end) of each frame.

#### 1. Character Count (Byte Count)

- A field in the frame header contains the **count of the total number of bytes** in the frame.
- The receiver uses this count to determine where the frame ends and the next frame begins.
- **Problem:** If the count field gets corrupted due to a transmission error, the receiver loses frame synchronization and cannot recover easily.
- **Example:** Count = 5 means the frame has 5 bytes (including the count byte itself).

```
|5|D1|D2|D3|D4|8|D1|D2|D3|D4|D5|D6|D7|
 ^Frame 1      ^Frame 2
```

#### 2. Character Stuffing (Byte Stuffing)

- Each frame begins and ends with a special **FLAG** byte (e.g., `01111110` or 0x7E).
- If the FLAG or ESC byte appears in the data, an **ESC (escape)** byte is inserted before it:
  - Data contains FLAG --> ESC + FLAG is transmitted
  - Data contains ESC --> ESC + ESC is transmitted
- Used in protocols like **PPP** and **BSC**.

```
|FLAG|Header| ... Data (with ESC stuffing) ... |FLAG|
```

#### 3. Bit Stuffing

- Each frame begins and ends with a flag pattern: **01111110**.
- To prevent the flag from appearing in the data, a **0 is inserted after every five consecutive 1s** in the data.
- The receiver performs **destuffing**: removes the 0 bit after every five consecutive 1s.
- Used in **HDLC** protocol.

```
Original data:  011111101001
After stuffing: 01111101 01001
                      ^
                 Stuffed 0 after five 1s
```

#### 4. Physical Layer Coding Violations

- Some physical layer encoding schemes (e.g., **Manchester encoding**) have redundancy.
- Invalid signal patterns (violations) are used as frame delimiters.
- No stuffing overhead is needed.
- Used in IEEE 802.3 (Ethernet) with Manchester encoding and Token Ring with Differential Manchester encoding.

---

### Part (b): Features of FDDI (Fiber Distributed Data Interface) [4 Marks]

**FDDI** is a high-speed LAN standard (ANSI X3T9.5) based on token-passing over fiber optic cable in a dual-ring topology.

#### Key Features:

1. **Data Rate:** 100 Mbps (high speed for its era, standardized in the late 1980s).

2. **Topology: Dual Counter-Rotating Ring**
   - FDDI uses **two fiber optic rings**:
     - **Primary Ring:** Carries data in one direction (e.g., clockwise).
     - **Secondary Ring:** Carries data in the opposite direction (counterclockwise).
   - Under normal operation, only the primary ring is used.
   - The secondary ring provides **redundancy** -- if the primary ring fails, traffic is rerouted through the secondary ring.

   ```
   FDDI Dual Ring Topology:

        Station A
       /    |    \
      /     |     \
   Primary  |  Secondary
   (CW)     |   (CCW)
     |      |      |
   Station B --- Station C

   On failure (wrap-around):

        Station A
       /          \
      /   BREAK    \
   ---> B ======> C --->
   <--- B <====== C <---
         (Ring wraps around the break)
   ```

3. **Media:** Multimode or single-mode **fiber optic** cable (also supports copper as CDDI - Copper DDI).

4. **Maximum Ring Length:** Up to **100 km** (200 km with dual ring wrap).

5. **Maximum Number of Stations:** Up to **500 stations** on the ring.

6. **Maximum Distance Between Stations:** **2 km** (multimode fiber).

7. **Access Method: Timed Token Passing**
   - Uses a **token passing** protocol, similar to Token Ring (IEEE 802.5).
   - A station must capture the free token before it can transmit.
   - FDDI uses a **Timed Token Rotation (TTR)** protocol:
     - Each station has a **Target Token Rotation Time (TTRT)**.
     - If the token arrives earlier than expected, the station can use the saved time for data transmission.
     - This allows both **synchronous** (guaranteed bandwidth) and **asynchronous** (best effort) traffic.

8. **Frame Format:** Similar to IEEE 802.5 Token Ring but with some differences:
   - Preamble, Start Delimiter, Frame Control, Destination Address (6 bytes), Source Address (6 bytes), Data (up to 4500 bytes), FCS (4 bytes), End Delimiter, Frame Status.
   - **Maximum frame size: 4500 bytes** (much larger than Ethernet's 1500 bytes).

9. **Encoding: 4B/5B with NRZI**
   - Each 4-bit data nibble is encoded as a **5-bit symbol** (4B/5B encoding).
   - The 5-bit symbols are then transmitted using **NRZI (Non-Return-to-Zero Inverted)** encoding.
   - This ensures sufficient transitions for clock recovery and provides coding violations for delimiter detection.

10. **Fault Tolerance (Self-Healing):**
    - If a cable break or station failure occurs, the ring **wraps around** using the secondary ring, forming a single larger ring.
    - **Dual Attachment Stations (DAS)** connect to both rings.
    - **Single Attachment Stations (SAS)** connect only to the primary ring through a **concentrator**.

11. **Applications:**
    - Backbone network for interconnecting LANs.
    - High-speed campus networks.
    - Networks requiring high reliability and fault tolerance.

#### FDDI Summary Table

| Feature | Specification |
|---------|--------------|
| Standard | ANSI X3T9.5 |
| Data Rate | 100 Mbps |
| Topology | Dual counter-rotating ring |
| Media | Fiber optic (multimode/single-mode) |
| Access Method | Timed Token Passing (TTR) |
| Max Ring Length | 100 km (200 km wrapped) |
| Max Stations | 500 |
| Max Station Distance | 2 km |
| Max Frame Size | 4500 bytes |
| Encoding | 4B/5B + NRZI |
| Fault Tolerance | Dual ring wrap-around |

---

## Quick Revision Summary

| Q# | Topic | Key Points to Remember |
|----|-------|-----------------------|
| Q1 | CSMA/CD & WLAN | CD not possible in wireless (hidden terminal, signal strength); WLAN uses CSMA/CA with RTS/CTS |
| Q2 | Hamming Distance & CRC | d_min >= s+1 (detect), d_min >= 2t+1 (correct); CRC: append zeros, XOR divide, remainder = CRC |
| Q3 | ARQ & Aloha | 3 ARQ types; Pure Aloha: 18.4% at G=0.5; Slotted: 36.8% at G=1.0 |
| Q4 | GBN vs SR, CSMA/CD vs CSMA | GBN retransmits all from error; SR retransmits only errored; CD detects collision early |
| Q5 | DLL Functions & Standards | 6 functions; collision = voltage level change; 10Base5/2/T/F, 100BaseTX/FX, 1000BaseT |
| Q6 | MAC Protocols & Framing | Random/Controlled/Channelization; 4 framing methods |
| Q7 | Piggybacking & CRC | ACK in data frame; Data=100100, Gen=1101, CRC=001, Tx=100100001 |
| Q8 | Bridge vs Repeater | Bridge: Layer 2, filters, separates collision domains, higher aggregate throughput |
| Q9 | Ethernet Frame | Preamble(7)+SFD(1)+DA(6)+SA(6)+Len(2)+Data(46-1500)+FCS(4); Min=64B, Max=1518B |
| Q10 | Framing & FDDI | 4 framing methods; FDDI: 100Mbps, dual ring, token passing, 4B/5B, fault tolerant |

---

*Prepared for TU IOE BCT/BCE Computer Network and Security (ENCT 304 / CT 702) Exam.*
