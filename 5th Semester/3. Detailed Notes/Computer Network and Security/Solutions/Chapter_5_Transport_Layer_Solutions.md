# Chapter 5: Transport Layer - Detailed Solutions

**Subject:** Computer Network and Security (ENCT 304 / CT 702)
**Program:** TU IOE BCT
**Chapter:** 5 - Transport Layer
**Prepared for:** Exam-ready long answer solutions

---

## Table of Contents

1. [Q1: TCP 3-Way Handshake (Connection Establishment & Release)](#q1)
2. [Q2: UDP Header, Fields, Functions & TCP vs UDP Comparison](#q2)
3. [Q3: Leaky Bucket and Token Bucket Algorithm](#q3)
4. [Q4: Transport Layer Services & Congestion Control Techniques](#q4)
5. [Q5: TCP Reliability & Congestion Control Techniques](#q5)
6. [Q6: Why UDP is Used & TCP Three-Way Handshake](#q6)
7. [Q7: TCP Protocol with Header & Sockets](#q7)
8. [Q8: Port Numbers & Standardization](#q8)

---

<a id="q1"></a>
## Q1. Explain TCP 3-Way Handshaking for Connection Establishment and Release. [2+3+3] [MOST IMPORTANT]

### Introduction [2 marks]

TCP (Transmission Control Protocol) is a **connection-oriented** protocol that requires a logical connection to be established before data transfer. TCP uses a **3-way handshake** mechanism for connection establishment and a **4-way handshake** (or modified 3-way) for connection release. These handshakes ensure both sides are ready to communicate and agree on initial parameters like sequence numbers.

Key terms:
- **SYN:** Synchronize flag - used to initiate a connection and synchronize sequence numbers.
- **ACK:** Acknowledgment flag - used to acknowledge received segments.
- **FIN:** Finish flag - used to request connection termination.
- **Sequence Number (seq):** A unique number assigned to each byte of data.
- **Acknowledgment Number (ack):** The next expected byte from the other side.

---

### A. TCP 3-Way Handshake for Connection Establishment [3 marks]

TCP connection establishment uses a **three-way handshake** to synchronize sequence numbers and establish a full-duplex connection between client and server.

#### ASCII Diagram:

```
    Client                                        Server
      |                                              |
      |  (State: CLOSED)                (State: LISTEN)
      |                                              |
      |-------- SYN (seq = x) ---------------------->|   Step 1
      |  (State: SYN-SENT)                           |
      |                                              |
      |<------- SYN + ACK (seq = y, ack = x+1) -----|   Step 2
      |                              (State: SYN-RCVD)|
      |                                              |
      |-------- ACK (seq = x+1, ack = y+1) -------->|   Step 3
      |  (State: ESTABLISHED)        (State: ESTABLISHED)
      |                                              |
      |<========= Data Transfer Begins ==============>|
      |                                              |
```

#### Step-by-Step Explanation:

**Step 1: SYN (Client -> Server)**
- The client initiates the connection by sending a TCP segment with the **SYN flag set to 1**.
- The client chooses an **Initial Sequence Number (ISN)**, say `x`, and places it in the sequence number field.
- The segment contains: `SYN = 1, seq = x`
- The client transitions from **CLOSED** state to **SYN-SENT** state.
- No data is carried in this segment, but it consumes one sequence number.

**Step 2: SYN-ACK (Server -> Client)**
- The server receives the SYN segment and, if willing to accept the connection, responds with a segment that has **both SYN and ACK flags set to 1**.
- The server chooses its own **Initial Sequence Number**, say `y`, and acknowledges the client's SYN by setting `ack = x + 1`.
- The segment contains: `SYN = 1, ACK = 1, seq = y, ack = x + 1`
- The server transitions from **LISTEN** state to **SYN-RCVD** state.
- This segment also consumes one sequence number.

**Step 3: ACK (Client -> Server)**
- The client receives the SYN-ACK and sends an acknowledgment back to the server.
- The ACK segment has: `ACK = 1, seq = x + 1, ack = y + 1`
- The client transitions to the **ESTABLISHED** state.
- Upon receiving this ACK, the server also transitions to the **ESTABLISHED** state.
- This ACK segment can carry data (piggybacking).

After these three steps, the connection is fully established and both sides can send and receive data in **full-duplex** mode.

#### Why 3-Way (Not 2-Way)?
- A 2-way handshake would not allow the server to confirm that the client received its ISN.
- The third segment (ACK) confirms that both sides have synchronized their sequence numbers.
- It also prevents **duplicate delayed SYN** segments from creating false connections (half-open connection problem).

---

### B. TCP 4-Way Handshake for Connection Release [3 marks]

TCP uses a **4-way handshake** for connection termination because TCP is full-duplex -- each direction must be shut down independently (half-close).

#### ASCII Diagram:

```
    Client                                        Server
      |                                              |
      |  (State: ESTABLISHED)        (State: ESTABLISHED)
      |                                              |
      |-------- FIN (seq = u) ---------------------->|   Step 1
      |  (State: FIN-WAIT-1)                         |
      |                                              |
      |<------- ACK (seq = v, ack = u+1) -----------|   Step 2
      |  (State: FIN-WAIT-2)         (State: CLOSE-WAIT)
      |                                              |
      |          [Server may still send data]        |
      |                                              |
      |<------- FIN (seq = w, ack = u+1) -----------|   Step 3
      |  (State: TIME-WAIT)          (State: LAST-ACK)
      |                                              |
      |-------- ACK (seq = u+1, ack = w+1) -------->|   Step 4
      |  (State: TIME-WAIT)          (State: CLOSED) |
      |                                              |
      |  [Wait for 2*MSL timeout]                    |
      |  (State: CLOSED)                             |
      |                                              |
```

#### Step-by-Step Explanation:

**Step 1: FIN (Client -> Server) -- Active Close**
- The client application decides to close the connection and sends a segment with **FIN flag set to 1**.
- The segment contains: `FIN = 1, seq = u`
- The client transitions from **ESTABLISHED** to **FIN-WAIT-1** state.
- The FIN segment consumes one sequence number.

**Step 2: ACK (Server -> Client)**
- The server receives the FIN and sends an **ACK** to acknowledge it.
- The segment contains: `ACK = 1, seq = v, ack = u + 1`
- The server transitions to **CLOSE-WAIT** state.
- The client, upon receiving this ACK, transitions to **FIN-WAIT-2** state.
- At this point, the connection is **half-closed**: the client can no longer send data, but the server can still send data to the client.

**Step 3: FIN (Server -> Client) -- Passive Close**
- When the server application is also ready to close, it sends its own **FIN** segment.
- The segment contains: `FIN = 1, ACK = 1, seq = w, ack = u + 1`
- The server transitions to **LAST-ACK** state.

**Step 4: ACK (Client -> Server)**
- The client receives the server's FIN and sends a final **ACK**.
- The segment contains: `ACK = 1, seq = u + 1, ack = w + 1`
- The server transitions to **CLOSED** state upon receiving this ACK.
- The client enters the **TIME-WAIT** state and waits for **2 x MSL (Maximum Segment Lifetime)** before transitioning to CLOSED.

#### Why TIME-WAIT?
- To ensure the final ACK reaches the server. If the ACK is lost, the server will retransmit its FIN, and the client can re-send the ACK.
- To allow old duplicate segments from this connection to expire in the network, preventing them from interfering with a new connection using the same socket pair.
- Typical TIME-WAIT duration: **2 x MSL = 2 x 2 minutes = 4 minutes** (varies by implementation).

#### State Transition Summary Table:

| Step | Client State          | Server State          | Segment Sent      |
|------|-----------------------|-----------------------|-------------------|
| 0    | ESTABLISHED           | ESTABLISHED           | --                |
| 1    | FIN-WAIT-1            | ESTABLISHED           | Client -> FIN     |
| 2    | FIN-WAIT-2            | CLOSE-WAIT            | Server -> ACK     |
| 3    | TIME-WAIT             | LAST-ACK              | Server -> FIN     |
| 4    | TIME-WAIT             | CLOSED                | Client -> ACK     |
| 5    | CLOSED (after 2*MSL)  | --                    | --                |

---

<a id="q2"></a>
## Q2. Write UDP Header Field and Functions. Compare UDP with TCP. [2+2+4]

### A. UDP Header Structure [2 marks]

UDP (User Datagram Protocol) is a **connectionless**, **unreliable** transport layer protocol defined in **RFC 768**. It has a simple, fixed-size header of **8 bytes (64 bits)**.

#### ASCII Diagram of UDP Header:

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|          Source Port          |       Destination Port        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|            Length             |           Checksum            |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                                                               |
|                         Data (Payload)                        |
|                                                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```

**Total Header Size: 8 bytes (4 fields x 2 bytes each)**

---

### B. UDP Header Fields and Functions [2 marks]

| Field | Size | Description |
|-------|------|-------------|
| **Source Port** | 16 bits (2 bytes) | Identifies the port number of the sending application. Used by the receiver to send a reply back. Optional field -- can be set to 0 if no reply is expected. Range: 0 - 65535. |
| **Destination Port** | 16 bits (2 bytes) | Identifies the port number of the receiving application. This is a mandatory field and is used for demultiplexing at the receiver to deliver data to the correct process. Range: 0 - 65535. |
| **Length** | 16 bits (2 bytes) | Specifies the total length of the UDP datagram (header + data) in bytes. Minimum value is **8 bytes** (header only, no data). Maximum value is **65535 bytes** (limited by the 16-bit field, though practical limit depends on IP layer). |
| **Checksum** | 16 bits (2 bytes) | Used for error detection. Covers the UDP header, data, and a **pseudo-header** (source IP, destination IP, protocol, UDP length) borrowed from the IP layer. Optional in IPv4 (set to 0 if unused), but **mandatory in IPv6**. Uses one's complement arithmetic. |

#### Functions of UDP:
1. **Process-to-process communication** using port numbers (multiplexing/demultiplexing).
2. **Minimal error checking** via optional checksum.
3. **Encapsulation** of application layer data for transmission over IP.
4. Provides a simple interface between the application layer and the network layer.

---

### C. Comparison of TCP and UDP [4 marks]

| S.N. | Feature | TCP | UDP |
|------|---------|-----|-----|
| 1 | **Full Form** | Transmission Control Protocol | User Datagram Protocol |
| 2 | **Connection Type** | Connection-oriented (requires 3-way handshake before data transfer) | Connectionless (no handshake; data sent immediately) |
| 3 | **Reliability** | Reliable -- uses acknowledgments, retransmissions, and sequencing to guarantee delivery | Unreliable -- no acknowledgments or retransmissions; "best-effort" delivery |
| 4 | **Ordering** | Guarantees in-order delivery using sequence numbers | No ordering guarantee; packets may arrive out of order |
| 5 | **Header Size** | 20-60 bytes (20 bytes minimum, variable due to options) | 8 bytes (fixed) |
| 6 | **Speed / Overhead** | Slower due to connection setup, acknowledgments, flow control, and congestion control | Faster due to minimal overhead and no connection setup |
| 7 | **Flow Control** | Yes -- uses sliding window mechanism | No flow control |
| 8 | **Congestion Control** | Yes -- uses Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery | No congestion control |
| 9 | **Error Control** | Full error control with checksums, ACKs, and retransmission | Only checksum for error detection; no error correction |
| 10 | **Data Boundary** | Stream-oriented -- no concept of message boundaries; data is a continuous byte stream | Message-oriented -- preserves message boundaries; each UDP datagram is independent |
| 11 | **Broadcasting/Multicasting** | Does not support broadcast or multicast | Supports broadcast and multicast |
| 12 | **Applications** | HTTP, HTTPS, FTP, SMTP, SSH, Telnet, where reliability is critical | DNS, DHCP, SNMP, VoIP, video streaming, online gaming, where speed matters |
| 13 | **RFC** | RFC 793 | RFC 768 |
| 14 | **State** | Maintains connection state (sequence numbers, timers, buffers) | Stateless -- no connection state maintained |

---

<a id="q3"></a>
## Q3. Explain Leaky Bucket and Token Bucket Algorithm for Traffic Shaping/Congestion Control. [4+4] [MOST IMPORTANT]

### Introduction

Traffic shaping (also called traffic policing) is a mechanism to control the rate of data flow into the network. It smooths out bursty traffic to prevent congestion. Two major algorithms used are the **Leaky Bucket** and **Token Bucket** algorithms.

---

### A. Leaky Bucket Algorithm [4 marks]

#### Concept

The Leaky Bucket algorithm converts **bursty traffic** into a **smooth, constant-rate output** by using a finite-capacity bucket (buffer) with a constant drain rate. Regardless of how fast data arrives, it leaves the bucket at a fixed rate.

#### ASCII Diagram:

```
       Bursty Input (variable rate)
            |   |   |   |
            v   v   v   v
       +--------------------+
       |                    |   <-- Bucket (finite capacity = b)
       |    ####  ####      |
       |    ####  ####      |       If bucket overflows,
       |    ############    |  ---> packets are DISCARDED
       |    ############    |
       +--------------------+
              |
              |  (constant output rate = r)
              v
       ~~~~~~~~~~~~~~~~~~~~~~~~
           Network
       ~~~~~~~~~~~~~~~~~~~~~~~~
```

#### How It Works (Step by Step):

1. **Incoming packets** arrive at the bucket at a **variable (bursty) rate**.
2. The bucket has a **finite capacity (b)**. It acts as a FIFO queue/buffer.
3. If the bucket is **not full**, incoming packets are added to the bucket.
4. If the bucket is **full** (overflow), incoming packets are **discarded** (or may be queued depending on implementation).
5. Packets **leak out** (are transmitted) from the bucket at a **constant rate (r)**, regardless of the input rate.
6. If the bucket is empty, nothing is transmitted (no output).

#### Characteristics:
- **Output rate is always constant** at rate `r`, no matter how bursty the input.
- Acts as a **traffic smoother** -- completely eliminates bursts.
- Parameters: Bucket size `b` (determines maximum burst that can be buffered) and leak rate `r` (output rate).
- **Disadvantage:** It does not allow any burstiness in output. Even if the network can handle bursts, the leaky bucket forces a constant rate, leading to potential inefficiency.

#### Example:
- Bucket capacity: 500 KB
- Leak rate: 10 KB/s
- If 200 KB arrives in 1 second and 0 KB in the next, the output is still 10 KB/s consistently.

---

### B. Token Bucket Algorithm [4 marks]

#### Concept

The Token Bucket algorithm is a more **flexible** traffic shaping mechanism that allows **controlled bursts** while still regulating the average output rate. Tokens are generated at a fixed rate and stored in a bucket. A packet can only be transmitted if there are enough tokens available.

#### ASCII Diagram:

```
       Token Generator
       (rate = r tokens/sec)
              |
              v
       +--------------------+
       |  Tokens:           |
       |  * * * * * * * *   |   <-- Token Bucket (capacity = b tokens)
       |  * * * * *         |
       +--------------------+       If bucket full, new tokens
              |                     are DISCARDED
              |
              v
       +--------------------+
       |   Packet Queue     |------ Packets waiting to be sent
       +--------------------+
              |
              | For each packet:
              | Remove tokens = packet size
              | If enough tokens -> SEND
              | If not enough tokens -> WAIT
              v
       ~~~~~~~~~~~~~~~~~~~~~~~~
           Network
       ~~~~~~~~~~~~~~~~~~~~~~~~
```

#### How It Works (Step by Step):

1. **Tokens** are generated at a **constant rate (r tokens per second)** and added to the token bucket.
2. The token bucket has a **maximum capacity (b tokens)**. If the bucket is full, new tokens are **discarded**.
3. When a packet of size `s` arrives and wants to be transmitted:
   - If there are **>= s tokens** in the bucket, the packet is sent and `s` tokens are removed from the bucket.
   - If there are **< s tokens** in the bucket, the packet must **wait** until enough tokens accumulate.
4. If the bucket is full (b tokens) and a burst of data arrives, up to `b` tokens worth of data can be sent **immediately** (allowing a burst).
5. Over time, the average transmission rate is limited to `r` (the token generation rate).

#### Characteristics:
- **Allows controlled bursts** up to the bucket capacity `b`.
- **Average output rate** is limited to `r` (token generation rate).
- **Maximum burst size** = `b` (bucket capacity in tokens/bytes).
- **Maximum burst duration** = `b / (M - r)` where `M` is the maximum output rate of the network.
- More flexible than leaky bucket because it allows accumulated tokens to enable bursty transmission when needed.

#### Example:
- Token rate: 10 tokens/sec, Bucket capacity: 50 tokens
- If no packets arrive for 5 seconds, 50 tokens accumulate.
- A burst of 50 packets can then be sent immediately.
- After the burst, the rate returns to 10 packets/sec.

---

### C. Comparison of Leaky Bucket vs Token Bucket

| Feature | Leaky Bucket | Token Bucket |
|---------|-------------|-------------|
| **Output Rate** | Strictly constant (rate = r) | Variable; allows bursts up to bucket capacity |
| **Bursty Traffic Handling** | Completely smooths out bursts | Allows controlled bursts |
| **Flexibility** | Rigid -- no burstiness allowed | Flexible -- permits short bursts |
| **Bucket Stores** | Packets (data) | Tokens (permits to send) |
| **Overflow** | Excess packets are discarded | Excess tokens are discarded |
| **Idle Period Benefit** | None -- unused capacity is wasted | Tokens accumulate during idle periods, enabling future bursts |
| **Average Rate** | Exactly r | At most r (long-term average) |
| **Complexity** | Simpler | Slightly more complex |
| **Use Case** | When strict constant rate is needed (ATM networks) | When bursty traffic needs to be regulated with some flexibility (ISP traffic policing) |

---

<a id="q4"></a>
## Q4. What Are the Services Provided by Transport Layer? Explain Congestion Control Techniques. [3+5]

### A. Services Provided by Transport Layer [3 marks]

The Transport Layer (Layer 4 of OSI model) acts as a bridge between the application layer and the network layer. It provides **end-to-end (process-to-process)** communication services.

#### Key Services:

1. **Process-to-Process Delivery (Multiplexing/Demultiplexing)**
   - The network layer provides host-to-host delivery using IP addresses.
   - The transport layer extends this to **process-to-process delivery** using **port numbers**.
   - **Multiplexing:** At the sender, data from multiple application processes is collected and encapsulated with appropriate port numbers.
   - **Demultiplexing:** At the receiver, data is delivered to the correct process based on the destination port number.

2. **Connection Management**
   - Connection-oriented protocols (like TCP) provide connection establishment (3-way handshake), data transfer, and connection release (4-way handshake).
   - Connectionless protocols (like UDP) send data without establishing a connection.

3. **Reliable Data Transfer**
   - Ensures data is delivered accurately, in order, and without duplication (TCP).
   - Mechanisms include: sequence numbers, acknowledgments, retransmissions, and checksums.

4. **Flow Control**
   - Prevents a fast sender from overwhelming a slow receiver.
   - TCP uses a **sliding window** mechanism where the receiver advertises its buffer capacity (receive window).

5. **Congestion Control**
   - Prevents the sender from overwhelming the **network** (not just the receiver).
   - Adjusts sending rate based on network conditions to avoid packet loss and delays.

6. **Error Control**
   - Detects errors using checksums.
   - Corrects errors through retransmission of lost or corrupted segments.

7. **Segmentation and Reassembly**
   - Large messages from the application layer are broken into smaller **segments** for transmission.
   - At the receiver, segments are reassembled into the original message.

8. **Byte Stream Service**
   - TCP provides a byte-stream abstraction where data is treated as a continuous stream of bytes, not individual messages.

---

### B. Congestion Control Techniques [5 marks]

**Congestion** occurs when the load on the network exceeds its capacity, causing packet loss, increased delay, and reduced throughput. Congestion control techniques can be classified into two broad categories:

#### I. Open-Loop Congestion Control (Prevention)

These techniques prevent congestion **before it occurs** through careful design policies.

**a) Retransmission Policy**
- Efficient retransmission timers reduce unnecessary retransmissions that add to congestion.
- If timers are too aggressive, packets are retransmitted prematurely, worsening congestion.

**b) Window Policy**
- Selective Repeat is preferred over Go-Back-N because Go-Back-N retransmits all frames from the lost frame onward, increasing traffic.

**c) Acknowledgment Policy**
- Delayed acknowledgments or cumulative ACKs reduce the number of acknowledgment packets in the network.

**d) Discarding Policy**
- Routers can selectively discard less important packets when congestion is detected (e.g., discard older video frames first).

**e) Admission Policy**
- Used in virtual circuit networks. A new connection is only admitted if the network has sufficient resources (e.g., in ATM networks).

#### II. Closed-Loop Congestion Control (Detection and Removal)

These techniques detect congestion **after it occurs** and take corrective action.

**a) Backpressure**
- A congested node signals the upstream node to reduce its sending rate.
- This signal propagates hop-by-hop backward toward the source.
- Effective in virtual circuit networks.

```
Source --> Node1 --> Node2 (congested) --> Node3 --> Dest
                <--- "slow down" <---
        <--- "slow down" <---
```

**b) Choke Packet**
- A congested router sends a **choke packet** directly to the source, telling it to reduce its sending rate.
- The source reduces its rate upon receiving the choke packet.
- Example: ICMP Source Quench message.

**c) Implicit Signaling**
- The source detects congestion indirectly through symptoms like:
  - Packet loss (timeout without ACK)
  - Increased round-trip time (RTT)
- TCP uses this approach -- packet loss is interpreted as a sign of congestion.

**d) Explicit Signaling**
- Routers experiencing congestion explicitly mark packets to notify the sender or receiver.
- **Forward signaling:** A bit is set in a packet traveling toward the destination; the receiver then informs the sender.
- **Backward signaling:** A bit is set in a packet traveling back toward the source.
- Example: **ECN (Explicit Congestion Notification)** in TCP/IP.

**e) Traffic Shaping**
- Controls the rate of traffic entering the network using algorithms like:
  - **Leaky Bucket Algorithm** (constant output rate)
  - **Token Bucket Algorithm** (controlled bursty output)
- (See Q3 for detailed explanation of these algorithms.)

---

<a id="q5"></a>
## Q5. Why Is TCP Known as a Reliable Protocol? What Are the Congestion Control Techniques Applied in Network Communication? [2+2+4]

### A. Why TCP Is a Reliable Protocol [2 marks]

TCP is called a **reliable protocol** because it guarantees that data sent by the sender is delivered to the receiver **accurately, in order, and without loss or duplication**. TCP achieves reliability through the following mechanisms:

1. **Sequence Numbers:** Each byte in the data stream is assigned a unique sequence number, ensuring data can be reassembled in the correct order at the receiver.

2. **Acknowledgments (ACKs):** The receiver sends ACKs to confirm receipt of data. TCP uses **cumulative acknowledgments** -- an ACK for byte `n` means all bytes up to `n-1` have been received.

3. **Retransmission:** If an ACK is not received within a timeout period (RTO - Retransmission Timeout), the sender retransmits the unacknowledged segment.

4. **Checksum:** Every TCP segment includes a checksum that covers the header and data. Corrupted segments are discarded and retransmitted.

5. **Flow Control:** The receiver advertises a **receive window (rwnd)** indicating how much buffer space is available. The sender never sends more than this amount, preventing receiver buffer overflow.

6. **Duplicate Detection:** Sequence numbers allow the receiver to detect and discard duplicate segments caused by retransmissions.

7. **Ordered Delivery:** Out-of-order segments are buffered and delivered to the application in the correct sequence.

8. **Connection-Oriented:** The 3-way handshake ensures both sides are ready before data transfer begins.

---

### B. Overview of Congestion Control [2 marks]

**Congestion** occurs when too many packets are present in a part of the network, causing delays, packet loss, and degraded performance. Congestion control mechanisms aim to limit the sender's transmission rate to match the network's capacity.

TCP uses a variable called **congestion window (cwnd)** to control how much data can be in transit. The effective sending window is:

```
Effective Window = min(cwnd, rwnd)
```

Where `rwnd` is the receiver's advertised window and `cwnd` is the congestion window.

TCP also uses a **threshold (ssthresh)** variable to switch between different congestion control phases.

---

### C. TCP Congestion Control Techniques [4 marks]

TCP employs four interrelated algorithms for congestion control, defined in **RFC 5681**:

#### 1. Slow Start

```
     cwnd
      ^
      |                    ssthresh
      |                   . . . . . . . . .
      |                 /
      |               /
      |             /    <- Exponential growth
      |           /
      |         /
      |       /
      |     /
      |   /
      |  /
      | /
      |/
      +-------------------------------------> Time (RTTs)
```

- **Initial state:** `cwnd = 1 MSS` (Maximum Segment Size), `ssthresh = 65535 bytes` (or receiver's window).
- **Rule:** For every ACK received, `cwnd = cwnd + 1 MSS`.
- **Effect:** The window size **doubles every RTT** (exponential growth): 1, 2, 4, 8, 16, 32, ...
- **Transition:** When `cwnd >= ssthresh`, TCP switches to **Congestion Avoidance**.
- **On timeout:** `ssthresh = cwnd / 2`, `cwnd = 1 MSS`, restart Slow Start.

Despite the name "Slow Start," the growth is actually exponential. It is called "slow" because it starts from 1 MSS rather than immediately sending a full window.

#### 2. Congestion Avoidance

```
     cwnd
      ^
      |                              * * * * (linear growth)
      |                          *
      |                      *
      |                  *
      |  ssthresh --> *
      |             / (slow start ends here)
      |           /
      |         /
      |       /
      |     /
      +-------------------------------------> Time (RTTs)
```

- **When:** `cwnd >= ssthresh`
- **Rule:** For every full window of segments acknowledged, `cwnd = cwnd + 1 MSS` (i.e., increase by 1 MSS per RTT).
- **Effect:** **Linear growth** (additive increase) -- much slower than Slow Start.
- **On timeout (packet loss detected by timeout):**
  - `ssthresh = cwnd / 2`
  - `cwnd = 1 MSS`
  - Go back to **Slow Start**.
- This phase probes for available bandwidth cautiously.

#### 3. Fast Retransmit

- **Problem:** Waiting for a timeout to detect loss is too slow. Timeout values can be large, causing significant delays.
- **Solution:** If the sender receives **3 duplicate ACKs** (i.e., 4 ACKs for the same sequence number), it assumes the segment is lost and retransmits it **immediately** without waiting for the timeout.
- **Rationale:** Duplicate ACKs indicate that some segments are being received (the network is still delivering data), but one segment is missing. This suggests a single packet loss, not severe congestion.

```
  Sender                          Receiver
    |--- Segment 1 (seq=100) ----->|  ACK 200
    |--- Segment 2 (seq=200) ----->|  ACK 300
    |--- Segment 3 (seq=300) --X   |  (lost!)
    |--- Segment 4 (seq=400) ----->|  ACK 300 (dup 1)
    |--- Segment 5 (seq=500) ----->|  ACK 300 (dup 2)
    |--- Segment 6 (seq=600) ----->|  ACK 300 (dup 3)
    |                               |
    | 3 dup ACKs received!         |
    | Retransmit Segment 3         |
    |--- Segment 3 (seq=300) ----->|  ACK 700 (cumulative)
```

#### 4. Fast Recovery

- **When:** After Fast Retransmit (3 duplicate ACKs received).
- **Instead of going back to Slow Start (which is too aggressive):**
  - `ssthresh = cwnd / 2`
  - `cwnd = ssthresh + 3 MSS` (inflate for the 3 dup ACKs already received)
  - For each additional duplicate ACK: `cwnd = cwnd + 1 MSS`
  - When a **new ACK** (non-duplicate) arrives: `cwnd = ssthresh`, enter **Congestion Avoidance**.
- **Rationale:** Receiving duplicate ACKs means the network is still delivering segments. There is no need to reset to Slow Start; the congestion is likely mild.

#### Summary of TCP Congestion Control Actions:

| Event | Action |
|-------|--------|
| **Connection start** | `cwnd = 1 MSS`, `ssthresh = 65535` or `rwnd` |
| **ACK received (cwnd < ssthresh)** | Slow Start: `cwnd = cwnd + 1 MSS` (exponential) |
| **ACK received (cwnd >= ssthresh)** | Congestion Avoidance: `cwnd = cwnd + 1/cwnd MSS` (linear) |
| **Timeout** | `ssthresh = cwnd/2`, `cwnd = 1 MSS`, go to Slow Start |
| **3 duplicate ACKs** | Fast Retransmit: retransmit lost segment immediately |
| **After Fast Retransmit** | Fast Recovery: `ssthresh = cwnd/2`, `cwnd = ssthresh + 3`, enter Congestion Avoidance |

#### Combined Behavior Graph:

```
  cwnd
   ^
   |          ssthresh=16
   |          :        *Timeout!
   | 32 ..   :   * *  :
   |         :  *     :
   | 16 .....*........:....ssthresh=8 (new)
   |       / :        :
   |  8   /  :        :    * * * (Congestion Avoidance)
   |    /    :        :  *
   |  4/     :        :*
   |  /      :        * ssthresh=4
   | 2       :       /
   |1        :      /
   +--+--+--+--+--+--+--+--+--+--+--> RTTs
     Slow   Cong.  Slow  Cong.
     Start  Avoid  Start  Avoid
```

---

<a id="q6"></a>
## Q6. Though UDP Is Unreliable, It Is Used in the Internet. Why? Explain the Three-Way Handshake Principle of TCP. [3+5]

### A. Why UDP Is Used Despite Being Unreliable [3 marks]

Although UDP provides no guarantees for delivery, ordering, or error correction, it is widely used on the Internet for the following reasons:

#### 1. Speed and Low Latency
- UDP has **no connection setup** (no 3-way handshake), so data can be sent immediately.
- No acknowledgments or retransmissions mean less delay.
- Critical for **real-time applications** where delay is worse than occasional data loss:
  - Voice over IP (VoIP)
  - Video conferencing (Zoom, Google Meet)
  - Live streaming
  - Online gaming

#### 2. Minimal Overhead
- UDP header is only **8 bytes** compared to TCP's 20-60 bytes.
- No connection state maintenance, no congestion control, no flow control.
- This means **less processing** at both sender and receiver and **less bandwidth** consumed by headers.

#### 3. Support for Broadcasting and Multicasting
- UDP supports **one-to-many** communication (broadcast and multicast), which TCP cannot do.
- Applications: DHCP (broadcast), streaming to multiple receivers, service discovery.

#### 4. Simple and Suitable for Request-Reply Protocols
- For protocols where a single request gets a single reply, the overhead of TCP connection setup/teardown is disproportionate.
- Examples: **DNS** (a query and a response), **SNMP** (network management), **TFTP**.

#### 5. Application-Level Control
- Some applications prefer to implement their own reliability mechanisms tailored to their needs.
- Example: Video streaming applications can tolerate some packet loss but need low latency -- they handle error recovery at the application level.

#### 6. No Congestion Control Restriction
- UDP does not throttle its sending rate due to congestion.
- Useful when applications need a **constant sending rate** regardless of network conditions (e.g., real-time sensor data).

#### Common Applications of UDP:

| Application | Protocol | Reason |
|------------|----------|--------|
| DNS | Port 53 | Simple query-reply; speed matters |
| DHCP | Port 67/68 | Broadcast needed; no connection before IP assigned |
| VoIP | RTP/SIP | Low latency required; minor loss acceptable |
| Video Streaming | RTP | Real-time; retransmission adds unacceptable delay |
| Online Gaming | Custom | Low latency critical |
| SNMP | Port 161/162 | Simple management queries |
| TFTP | Port 69 | Lightweight file transfer |
| NTP | Port 123 | Time synchronization needs speed |

---

### B. TCP Three-Way Handshake Principle [5 marks]

(This is a detailed expansion of the connection establishment covered in Q1.)

#### Why Is a Handshake Needed?

TCP is a **connection-oriented** protocol. Before any data transfer, both the client and server must agree on connection parameters, primarily:
- **Initial Sequence Numbers (ISN)** for both directions
- **Window sizes** for flow control
- **MSS (Maximum Segment Size)** and other options

The three-way handshake ensures **mutual agreement** and **synchronization** between both parties.

#### Detailed ASCII Diagram with Segment Contents:

```
    Client (Active Open)                     Server (Passive Open)
    State: CLOSED                            State: LISTEN
      |                                          |
      | Step 1: SYN                              |
      |----------------------------------------->|
      | SYN=1, ACK=0                             |
      | seq=x (ISN of client)                    |
      | Options: MSS=1460, Window Scale,         |
      |          SACK Permitted, Timestamps       |
      |                                          |
      | State: SYN-SENT                State: SYN-RCVD
      |                                          |
      | Step 2: SYN + ACK                        |
      |<-----------------------------------------|
      |                        SYN=1, ACK=1      |
      |                        seq=y (ISN of server)
      |                        ack=x+1           |
      |                        Options: MSS=1460 |
      |                                          |
      | State: ESTABLISHED                       |
      |                                          |
      | Step 3: ACK                              |
      |----------------------------------------->|
      | SYN=0, ACK=1                             |
      | seq=x+1                                  |
      | ack=y+1                                  |
      | [May carry data]                         |
      |                                          |
      |                            State: ESTABLISHED
      |                                          |
      |<========= Full-Duplex Data Transfer ====>|
```

#### Detailed Step-by-Step Explanation:

**Step 1: SYN -- Client Initiates Connection**

The client process issues an **active open** command. TCP creates a segment with:
- **SYN flag = 1** (synchronize)
- **ACK flag = 0** (no acknowledgment yet)
- **Sequence number = x**, where `x` is the client's ISN (Initial Sequence Number)
  - The ISN is chosen based on a timer or pseudo-random algorithm to prevent overlap with segments from old connections (prevents sequence number wrapping attacks).
- **TCP Options** may include:
  - MSS (Maximum Segment Size) -- typically 1460 bytes for Ethernet
  - Window Scale factor
  - SACK (Selective ACK) permitted
  - Timestamps

The client enters the **SYN-SENT** state and starts a timer. If no response is received, the SYN is retransmitted.

**Step 2: SYN-ACK -- Server Responds**

The server, which has been in **LISTEN** state (passive open), receives the SYN segment. If it accepts the connection:
- **SYN flag = 1** (server also synchronizes its sequence number)
- **ACK flag = 1** (acknowledging the client's SYN)
- **Sequence number = y**, where `y` is the server's ISN
- **Acknowledgment number = x + 1** (expecting the next byte from client to be `x+1`)
- Server's TCP options are also included.

The server enters the **SYN-RCVD** state and allocates resources (buffers, variables) for the connection.

**Step 3: ACK -- Client Confirms**

The client receives the SYN-ACK and sends the final acknowledgment:
- **SYN flag = 0** (synchronization phase complete)
- **ACK flag = 1**
- **Sequence number = x + 1**
- **Acknowledgment number = y + 1** (expecting next byte from server to be `y+1`)
- This segment **can carry data** (piggybacking), but it is not mandatory.

The client transitions to **ESTABLISHED** state. When the server receives this ACK, it also transitions to **ESTABLISHED** state.

#### Why Not a 2-Way Handshake?

A 2-way handshake would fail in cases like:

```
  Client                              Server
    |--- SYN (seq=x) -----> [delayed in network]
    |--- SYN (seq=x') ----->|
    |<-- SYN-ACK (ack=x'+1)-|  Connection established
    |--- ACK --------------->|  Data transfer
    |--- FIN --------------->|  Connection closed
    |                        |
    |   [Old SYN arrives]    |
    |--- SYN (seq=x) ------>|  Server thinks NEW connection!
    |<-- SYN-ACK (ack=x+1)--|  Server allocates resources
    |                        |  Client ignores (didn't send SYN)
    |                        |  HALF-OPEN connection! (resource waste)
```

With a 3-way handshake, the server only fully establishes the connection after receiving the third segment (ACK), which the client would not send for an old duplicate SYN.

#### SYN Flood Attack

A vulnerability of the 3-way handshake is the **SYN Flood Attack**:
- Attacker sends many SYN segments with spoofed source IP addresses.
- Server allocates resources for each half-open connection (SYN-RCVD state).
- The third ACK never arrives, exhausting server resources.
- **Defense:** SYN cookies -- server does not allocate resources until the third ACK is received, encoding connection information in the ISN.

---

<a id="q7"></a>
## Q7. Explain the TCP Protocol with Its Header. What Do You Understand by Socket? [5+3]

### A. TCP Protocol and Header [5 marks]

#### Overview of TCP

TCP (Transmission Control Protocol) is a **connection-oriented, reliable, byte-stream** transport layer protocol defined in **RFC 793**. It provides:
- Full-duplex communication
- Reliable, ordered delivery
- Flow control and congestion control
- Multiplexing/demultiplexing via port numbers

#### TCP Header Structure (20-60 bytes):

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|          Source Port          |       Destination Port        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                        Sequence Number                        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Acknowledgment Number                      |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
| Data  |       |U|A|P|R|S|F|                                   |
|Offset |Reserve|R|C|S|S|Y|I|            Window Size            |
| (4)   |  (3)  |G|K|H|T|N|N|                                   |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|           Checksum            |         Urgent Pointer        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Options (variable length)                   |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                          Data (Payload)                        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```

#### Detailed Field Descriptions:

| Field | Size | Description |
|-------|------|-------------|
| **Source Port** | 16 bits | Port number of the sending process. Combined with source IP, it identifies the sender. |
| **Destination Port** | 16 bits | Port number of the receiving process. Combined with destination IP, it identifies the receiver. |
| **Sequence Number** | 32 bits | The byte number of the first data byte in this segment. During connection setup (SYN), it contains the ISN. Range: 0 to 2^32 - 1. |
| **Acknowledgment Number** | 32 bits | The sequence number of the next byte the sender expects to receive. Valid only when ACK flag = 1. Provides cumulative acknowledgment. |
| **Data Offset (HLEN)** | 4 bits | Length of the TCP header in 32-bit words (4-byte units). Min value = 5 (20 bytes), Max = 15 (60 bytes). Needed because options make the header variable-length. |
| **Reserved** | 3 bits | Reserved for future use. Must be set to 0. |
| **Control Flags** | 6 bits | Six 1-bit flags (see below). |
| **Window Size** | 16 bits | The number of bytes the receiver is willing to accept (receive window, rwnd). Used for **flow control**. Max = 65535 bytes (can be extended using Window Scale option). |
| **Checksum** | 16 bits | Mandatory error-detection field covering the TCP header, data, and a pseudo-header (source IP, dest IP, protocol, TCP length). Uses one's complement sum. |
| **Urgent Pointer** | 16 bits | Valid only when URG flag = 1. Points to the last byte of urgent data. Allows prioritized data delivery. |
| **Options** | 0-40 bytes | Variable-length field for additional features. Common options: MSS, Window Scale, SACK, Timestamps, NOP (padding). |

#### Control Flags (6 bits):

| Flag | Name | Purpose |
|------|------|---------|
| **URG** | Urgent | Indicates the Urgent Pointer field is valid. Data up to the urgent pointer should be delivered to the application immediately. |
| **ACK** | Acknowledgment | Indicates the Acknowledgment Number field is valid. Set in all segments after the initial SYN. |
| **PSH** | Push | Requests the receiver to push data to the application immediately without waiting for the buffer to fill. |
| **RST** | Reset | Resets the connection. Used when an error occurs or to reject an invalid segment (e.g., connection refused). |
| **SYN** | Synchronize | Used during connection establishment to synchronize sequence numbers. SYN consumes one sequence number. |
| **FIN** | Finish | Used for connection termination. Indicates the sender has no more data to send. FIN consumes one sequence number. |

#### Common TCP Options:

| Option | Description |
|--------|-------------|
| **MSS (Maximum Segment Size)** | Sent during SYN. Specifies the largest segment the sender is willing to receive. Typical value: 1460 bytes. |
| **Window Scale** | Extends the 16-bit window field by a scale factor (up to 2^14 = 16384), allowing windows up to ~1 GB. |
| **SACK (Selective ACK)** | Allows the receiver to acknowledge non-contiguous blocks of data, improving retransmission efficiency. |
| **Timestamps** | Used for RTT measurement and protection against wrapped sequence numbers (PAWS). |

---

### B. Sockets [3 marks]

#### Definition

A **socket** is an endpoint for communication between two processes over a network. It is the interface between the application layer and the transport layer. A socket is uniquely identified by a combination of:

```
Socket = (IP Address, Port Number)
```

#### Socket Pair

A TCP connection is uniquely identified by a **socket pair** -- the combination of the local socket and the remote socket:

```
Connection = (Source IP, Source Port, Destination IP, Destination Port)
```

For example:
```
Client Socket:  (192.168.1.10, 49152)
Server Socket:  (203.0.113.5, 80)
Socket Pair:    (192.168.1.10:49152, 203.0.113.5:80)
```

#### Types of Sockets:

1. **Stream Sockets (SOCK_STREAM)**
   - Use TCP protocol.
   - Connection-oriented, reliable, byte-stream communication.
   - Used by HTTP, FTP, SMTP, SSH.

2. **Datagram Sockets (SOCK_DGRAM)**
   - Use UDP protocol.
   - Connectionless, unreliable, message-oriented communication.
   - Used by DNS, DHCP, VoIP.

3. **Raw Sockets (SOCK_RAW)**
   - Provide access to lower-level protocols (IP, ICMP).
   - Used for network utilities like ping, traceroute.

#### Socket Operations (TCP):

```
Server Side:                          Client Side:
  socket()    - Create socket           socket()    - Create socket
  bind()      - Bind to IP:Port
  listen()    - Listen for connections
  accept()    - Accept connection       connect()   - Connect to server
       <------- 3-Way Handshake -------->
  read/write  - Data transfer           read/write  - Data transfer
  close()     - Close connection        close()     - Close connection
```

#### Significance of Sockets:
- Sockets provide a **standard API** (e.g., Berkeley/BSD Sockets, Winsock) for network programming.
- They abstract the complexity of the transport layer, allowing developers to focus on application logic.
- Multiple connections can share the same server port (distinguished by the full socket pair).
- A web server on port 80 can serve thousands of clients simultaneously because each connection has a unique socket pair.

---

<a id="q8"></a>
## Q8. What Is Port Number? Why Is It Necessary to Standardize Port Numbers for Well-Known Servers? [2+4+2]

### A. What Is a Port Number? [2 marks]

A **port number** is a 16-bit unsigned integer (range: **0 to 65535**) used by the transport layer to identify a specific **process or service** running on a host. While IP addresses identify hosts on a network, port numbers identify individual applications/processes on that host.

```
 +-----------------+
 |   Application   |  <- Identified by Port Number
 +-----------------+
 |  Transport Layer|  <- Uses (IP Address + Port Number) for
 +-----------------+     process-to-process delivery
 |  Network Layer  |  <- Uses IP Address for host-to-host delivery
 +-----------------+
```

Port numbers enable **multiplexing** (multiple processes using the network simultaneously) and **demultiplexing** (directing incoming data to the correct process).

A transport layer address (port number) combined with a network layer address (IP address) forms a **socket address**:

```
Socket Address = IP Address + Port Number
Example: 192.168.1.1:80
```

---

### B. Port Number Ranges and Categories [4 marks]

Port numbers are divided into three ranges managed by **IANA (Internet Assigned Numbers Authority)**:

| Range | Category | Description |
|-------|----------|-------------|
| **0 - 1023** | Well-Known Ports | Reserved for standard/well-known services. Assigned by IANA. Typically require root/admin privileges to use. |
| **1024 - 49151** | Registered Ports | Registered with IANA for specific services by software vendors. Can be used by ordinary users. |
| **49152 - 65535** | Dynamic/Ephemeral Ports | Used temporarily by client applications. Assigned dynamically by the OS when a client initiates a connection. |

#### Common Well-Known Port Numbers:

| Port | Protocol | Service | Description |
|------|----------|---------|-------------|
| 20 | TCP | FTP Data | File Transfer Protocol (data channel) |
| 21 | TCP | FTP Control | File Transfer Protocol (control channel) |
| 22 | TCP | SSH | Secure Shell (remote login) |
| 23 | TCP | Telnet | Remote terminal access (unencrypted) |
| 25 | TCP | SMTP | Simple Mail Transfer Protocol |
| 53 | TCP/UDP | DNS | Domain Name System |
| 67/68 | UDP | DHCP | Dynamic Host Configuration Protocol |
| 69 | UDP | TFTP | Trivial File Transfer Protocol |
| 80 | TCP | HTTP | Hypertext Transfer Protocol (Web) |
| 110 | TCP | POP3 | Post Office Protocol v3 |
| 143 | TCP | IMAP | Internet Message Access Protocol |
| 161/162 | UDP | SNMP | Simple Network Management Protocol |
| 443 | TCP | HTTPS | HTTP Secure (TLS/SSL) |
| 3306 | TCP | MySQL | MySQL Database |

---

### C. Why Is It Necessary to Standardize Port Numbers for Well-Known Servers? [2 marks]

Standardization of port numbers for well-known services is essential for the following reasons:

#### 1. Universal Accessibility
- If HTTP always uses port 80, any web browser in the world can connect to any web server without needing to know a custom port number.
- Without standardization, users would need to manually specify the port for every service, e.g., `http://example.com:7943` instead of `http://example.com`.

#### 2. Interoperability
- Standardized ports ensure that software from different vendors can communicate seamlessly.
- A client application from one vendor can connect to a server from another vendor because both agree on the port number.
- Example: Any email client can send mail via SMTP on port 25 to any SMTP server.

#### 3. Simplified Configuration
- Network administrators can configure firewalls, proxies, and security policies based on well-known port numbers.
- Example: A firewall rule to "allow HTTP traffic" simply permits TCP port 80 and 443.

#### 4. Service Discovery
- Clients can automatically discover and connect to services without prior knowledge of the server's configuration.
- The client simply connects to the well-known port for the desired service.

#### 5. Security
- Firewalls and Intrusion Detection Systems (IDS) rely on standard port numbers to identify and filter traffic.
- Non-standard ports can indicate suspicious activity.
- Well-known ports (0-1023) require administrative privileges to bind, preventing unauthorized users from impersonating critical services.

#### 6. Protocol Design Simplification
- Higher-level protocols can reference services by their standard port numbers rather than negotiating ports dynamically.
- Reduces protocol complexity and makes the Internet architecture more predictable and manageable.

---

## Quick Revision Summary

| Topic | Key Points to Remember |
|-------|----------------------|
| **TCP 3-Way Handshake** | SYN(x) -> SYN-ACK(y, x+1) -> ACK(x+1, y+1). States: CLOSED -> SYN-SENT -> ESTABLISHED |
| **TCP 4-Way Release** | FIN -> ACK -> FIN -> ACK. TIME-WAIT = 2*MSL. Half-close possible. |
| **UDP Header** | 8 bytes: Src Port, Dst Port, Length, Checksum |
| **TCP vs UDP** | TCP = reliable, connection-oriented, stream. UDP = unreliable, connectionless, message. |
| **Leaky Bucket** | Constant output rate. Smooths bursts completely. Stores packets. |
| **Token Bucket** | Allows controlled bursts. Tokens generated at constant rate. More flexible. |
| **TCP Reliability** | Seq numbers, ACKs, retransmission, checksum, flow control, ordered delivery |
| **Congestion Control** | Slow Start (exponential) -> Congestion Avoidance (linear). Timeout: reset. 3 dup ACKs: Fast Retransmit + Fast Recovery. |
| **TCP Header** | 20-60 bytes. 6 flags: URG, ACK, PSH, RST, SYN, FIN. Key fields: seq, ack, window. |
| **Socket** | (IP, Port). Socket pair identifies a connection. Types: Stream, Datagram, Raw. |
| **Port Numbers** | 0-1023: Well-known. 1024-49151: Registered. 49152-65535: Dynamic/Ephemeral. |

---

*End of Chapter 5: Transport Layer Solutions*
