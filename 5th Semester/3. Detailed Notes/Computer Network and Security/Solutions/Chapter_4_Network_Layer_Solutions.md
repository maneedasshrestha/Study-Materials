# Chapter 4: Network Layer - Detailed Solutions

**Subject:** Computer Network and Security (ENCT 304 / CT 702)
**Program:** BCE / BCT, Tribhuvan University, Institute of Engineering
**Exam Type:** TU IOE Board Exam - Long Answer Solutions
**Total Questions:** 10

---

## Table of Contents

1. [Q1: VLSM/CIDR Subnetting Problems](#q1) -- MOST IMPORTANT
2. [Q2: Routing Protocols, OSPF, Distance Vector vs Link State](#q2) -- MOST IMPORTANT
3. [Q3: Routed & Routing Protocol, RIP Operation with Timers](#q3) -- IMPORTANT
4. [Q4: Adaptive/Non-Adaptive Routing, Link State Properties, DR Election](#q4) -- IMPORTANT
5. [Q5: ICMP - Importance and Uses](#q5) -- IMPORTANT
6. [Q6: IPv4 Address Classes, Departmental LAN Assignment](#q6) -- IMPORTANT
7. [Q7: Unicast/Multicast, Distance Vector vs Link State Comparison](#q7) -- IMPORTANT
8. [Q8: Switch vs Hub, Characteristics of Good Routing Algorithm](#q8) -- ASKED
9. [Q9: Super-netting with Example](#q9) -- ASKED
10. [Q10: When and Why VLSM is Used](#q10) -- ASKED

---

<a id="q1"></a>
## Q1. VLSM/CIDR Subnetting Problems [8 Marks]

### **[MOST IMPORTANT]**

---

### General Methodology: Steps to Solve Any VLSM Problem

**VLSM (Variable Length Subnet Masking)** allows an organization to use different subnet masks for different subnets within the same network, enabling efficient utilization of IP addresses.

**Step-by-Step Methodology:**

1. **List all subnets in descending order** of the number of required hosts (largest first).
2. **For each subnet, calculate the block size:**
   - Find the smallest power of 2 that is >= (required hosts + 2).
   - The "+2" accounts for the **network address** and **broadcast address**.
   - Block size = 2^n where n = number of host bits.
3. **Determine the subnet mask:**
   - Prefix length = 32 - n (where n = host bits).
   - Subnet mask = corresponding dotted decimal.
4. **Assign network addresses sequentially:**
   - Start from the given base network address.
   - Each subsequent subnet starts at: previous network address + previous block size.
5. **Calculate for each subnet:**
   - Network address (first address in the block)
   - Broadcast address (last address in the block) = Network address + Block size - 1
   - First usable host = Network address + 1
   - Last usable host = Broadcast address - 1
   - Usable hosts = Block size - 2
   - Wasted IPs = Usable hosts - Required hosts

---

### Worked Example

**Given:** IP block `192.168.1.0/24` (256 total addresses)
**Divide among:**
- Dept A: 60 hosts
- Dept B: 30 hosts
- Dept C: 14 hosts
- Dept D: 6 hosts

---

#### Step 1: Sort Departments by Host Requirement (Descending)

| Priority | Department | Required Hosts |
|----------|-----------|----------------|
| 1        | Dept A    | 60             |
| 2        | Dept B    | 30             |
| 3        | Dept C    | 14             |
| 4        | Dept D    | 6              |

---

#### Step 2: Calculate Block Size and Prefix for Each Department

| Department | Required Hosts | Hosts + 2 | Nearest 2^n | n (host bits) | Block Size | Prefix |
|-----------|---------------|-----------|-------------|---------------|------------|--------|
| Dept A    | 60            | 62        | 64 (2^6)    | 6             | 64         | /26    |
| Dept B    | 30            | 32        | 32 (2^5)    | 5             | 32         | /27    |
| Dept C    | 14            | 16        | 16 (2^4)    | 4             | 16         | /28    |
| Dept D    | 6             | 8         | 8 (2^3)     | 3             | 8          | /29    |

**Explanation of prefix calculation:**
- Dept A: Need 62 addresses minimum. 2^6 = 64 >= 62. So host bits = 6, prefix = 32 - 6 = /26
- Dept B: Need 32 addresses minimum. 2^5 = 32 >= 32. So host bits = 5, prefix = 32 - 5 = /27
- Dept C: Need 16 addresses minimum. 2^4 = 16 >= 16. So host bits = 4, prefix = 32 - 4 = /28
- Dept D: Need 8 addresses minimum. 2^3 = 8 >= 8. So host bits = 3, prefix = 32 - 3 = /29

---

#### Step 3: Sequential Allocation Starting from Base Address

**Dept A (60 hosts) — /26 (Block = 64)**

| Field             | Value                          |
|-------------------|--------------------------------|
| CIDR Notation     | 192.168.1.0/26                 |
| Subnet Mask       | 255.255.255.192                |
| Network Address   | 192.168.1.0                    |
| First Usable Host | 192.168.1.1                    |
| Last Usable Host  | 192.168.1.62                   |
| Broadcast Address | 192.168.1.63                   |
| Total Addresses   | 64                             |
| Usable Hosts      | 62                             |
| Wasted IPs        | 62 - 60 = **2**               |

Next subnet starts at: 192.168.1.0 + 64 = **192.168.1.64**

---

**Dept B (30 hosts) — /27 (Block = 32)**

| Field             | Value                          |
|-------------------|--------------------------------|
| CIDR Notation     | 192.168.1.64/27                |
| Subnet Mask       | 255.255.255.224                |
| Network Address   | 192.168.1.64                   |
| First Usable Host | 192.168.1.65                   |
| Last Usable Host  | 192.168.1.94                   |
| Broadcast Address | 192.168.1.95                   |
| Total Addresses   | 32                             |
| Usable Hosts      | 30                             |
| Wasted IPs        | 30 - 30 = **0**               |

Next subnet starts at: 192.168.1.64 + 32 = **192.168.1.96**

---

**Dept C (14 hosts) — /28 (Block = 16)**

| Field             | Value                          |
|-------------------|--------------------------------|
| CIDR Notation     | 192.168.1.96/28                |
| Subnet Mask       | 255.255.255.240                |
| Network Address   | 192.168.1.96                   |
| First Usable Host | 192.168.1.97                   |
| Last Usable Host  | 192.168.1.110                  |
| Broadcast Address | 192.168.1.111                  |
| Total Addresses   | 16                             |
| Usable Hosts      | 14                             |
| Wasted IPs        | 14 - 14 = **0**               |

Next subnet starts at: 192.168.1.96 + 16 = **192.168.1.112**

---

**Dept D (6 hosts) — /29 (Block = 8)**

| Field             | Value                          |
|-------------------|--------------------------------|
| CIDR Notation     | 192.168.1.112/29               |
| Subnet Mask       | 255.255.255.248                |
| Network Address   | 192.168.1.112                  |
| First Usable Host | 192.168.1.113                  |
| Last Usable Host  | 192.168.1.118                  |
| Broadcast Address | 192.168.1.119                  |
| Total Addresses   | 8                              |
| Usable Hosts      | 6                              |
| Wasted IPs        | 6 - 6 = **0**                 |

---

#### Step 4: Summary Table

| Dept   | Hosts Needed | CIDR Notation        | Subnet Mask         | Network Addr    | Broadcast Addr  | Usable Range                    | Wasted |
|--------|-------------|----------------------|---------------------|-----------------|-----------------|---------------------------------|--------|
| Dept A | 60          | 192.168.1.0/26       | 255.255.255.192     | 192.168.1.0     | 192.168.1.63    | 192.168.1.1 - 192.168.1.62     | 2      |
| Dept B | 30          | 192.168.1.64/27      | 255.255.255.224     | 192.168.1.64    | 192.168.1.95    | 192.168.1.65 - 192.168.1.94    | 0      |
| Dept C | 14          | 192.168.1.96/28      | 255.255.255.240     | 192.168.1.96    | 192.168.1.111   | 192.168.1.97 - 192.168.1.110   | 0      |
| Dept D | 6           | 192.168.1.112/29     | 255.255.255.248     | 192.168.1.112   | 192.168.1.119   | 192.168.1.113 - 192.168.1.118  | 0      |

**Total addresses used:** 64 + 32 + 16 + 8 = **120 out of 256**
**Remaining addresses:** 256 - 120 = **136** (available from 192.168.1.120 to 192.168.1.255 for future use)
**Total wasted IPs (within allocated subnets):** 2

---

#### Visual Representation of Address Space

```
192.168.1.0                                                   192.168.1.255
|<--- Dept A (/26) --->|<- Dept B (/27) ->|<-C(/28)->|<D(/29)>|  Unused   |
|   0 ............. 63 | 64 .......... 95 | 96 . 111 |112.119 | 120 . 255 |
|     64 addresses     |   32 addresses   | 16 addrs | 8 addr | 136 addrs |
```

---

#### Key Formulas to Remember

```
Block Size         = 2^(32 - prefix) = 2^(host bits)
Usable Hosts       = Block Size - 2
Network Address    = First address of the block (host bits all 0)
Broadcast Address  = Last address of the block (host bits all 1)
                   = Network Address + Block Size - 1
First Usable Host  = Network Address + 1
Last Usable Host   = Broadcast Address - 1
Wasted IPs         = Usable Hosts - Required Hosts
```

#### Common Block Sizes Reference Table

| Prefix | Host Bits | Block Size | Usable Hosts | Subnet Mask         |
|--------|-----------|-----------|--------------|---------------------|
| /24    | 8         | 256       | 254          | 255.255.255.0       |
| /25    | 7         | 128       | 126          | 255.255.255.128     |
| /26    | 6         | 64        | 62           | 255.255.255.192     |
| /27    | 5         | 32        | 30           | 255.255.255.224     |
| /28    | 4         | 16        | 14           | 255.255.255.240     |
| /29    | 3         | 8         | 6            | 255.255.255.248     |
| /30    | 2         | 4         | 2            | 255.255.255.252     |
| /31    | 1         | 2         | 0*           | 255.255.255.254     |
| /32    | 0         | 1         | 0*           | 255.255.255.255     |

> **/30 is typically the smallest usable subnet** (2 hosts, used for point-to-point links).

---

<a id="q2"></a>
## Q2. Routing Protocols, OSPF Process, Distance Vector vs Link State [2+6 Marks]

### **[MOST IMPORTANT]**

---

### Part (a): What are Routing Protocols? [2 Marks]

**Routing protocols** are a set of rules and algorithms used by routers to communicate with each other and determine the best path (route) for forwarding packets from a source to a destination across an internetwork.

**Key Functions:**
- **Discover** remote networks
- **Maintain** up-to-date routing information
- **Choose** the best path among multiple routes to a destination
- **Replace** old routes when the network topology changes

**Types of Routing Protocols:**

```
Routing Protocols
├── Interior Gateway Protocols (IGP)
│   ├── Distance Vector: RIP, IGRP
│   └── Link State: OSPF, IS-IS
└── Exterior Gateway Protocols (EGP)
    └── Path Vector: BGP
```

---

### Part (b): OSPF Process in Link State Routing [6 Marks]

**OSPF (Open Shortest Path First)** is a link-state routing protocol that uses Dijkstra's Shortest Path First (SPF) algorithm to calculate the best path to every destination.

**OSPF Characteristics:**
- Uses **cost** as the metric (based on bandwidth: Cost = 10^8 / Bandwidth in bps)
- Administrative Distance = 110
- Uses IP protocol number 89
- Multicast addresses: 224.0.0.5 (all OSPF routers), 224.0.0.6 (DR/BDR)
- Supports VLSM and CIDR
- Classless routing protocol

---

#### OSPF Operation Process (Step-by-Step)

**Step 1: Neighbor Discovery (Hello Protocol)**
- Each OSPF router sends **Hello packets** on all OSPF-enabled interfaces.
- Hello packets are sent to multicast address **224.0.0.5** (AllSPFRouters).
- Hello interval: **10 seconds** (on broadcast/point-to-point), **30 seconds** (on NBMA).
- Dead interval: **4 x Hello interval** (40 seconds default).
- Routers that share a common link and agree on certain parameters become **neighbors**.
- Parameters that must match: Area ID, Hello/Dead intervals, Authentication, Stub area flag.

**Step 2: Two-Way State and Adjacency Formation**
- Once routers see their own Router ID in the neighbor's Hello packet, they reach the **2-Way state**.
- On multi-access networks, a **Designated Router (DR)** and **Backup DR (BDR)** are elected.
- Full adjacencies are formed only with DR and BDR (not between DROther routers).

**Step 3: Database Exchange (ExStart, Exchange, Loading States)**
- Adjacent routers exchange **Database Description (DBD)** packets containing summaries of their Link-State Database (LSDB).
- A **Master/Slave** relationship is established (higher Router ID becomes Master).
- Each router compares received DBD with its own LSDB.
- If information is missing or outdated, the router sends **Link-State Request (LSR)** packets.
- The responding router sends **Link-State Update (LSU)** packets containing the requested LSAs.
- The receiver acknowledges with **Link-State Acknowledgment (LSAck)** packets.

**Step 4: Full State - LSDB Synchronization**
- Once all LSAs are exchanged and databases are synchronized, routers reach the **Full state**.
- All routers in an area now have an **identical LSDB** (Link-State Database).

**Step 5: SPF Calculation (Dijkstra's Algorithm)**
- Each router independently runs the **SPF algorithm** on its LSDB.
- The router places itself as the root of the SPF tree.
- It calculates the shortest path (lowest cost) to every destination network.
- The result is the **SPF tree** (shortest path tree).

**Step 6: Routing Table Population**
- Best paths from the SPF tree are installed into the routing table.
- If topology changes, routers flood updated LSAs, rebuild the SPF tree, and update routing tables.

---

#### OSPF Packet Types

| Type | Name                    | Purpose                                      |
|------|------------------------|----------------------------------------------|
| 1    | Hello                  | Discover and maintain neighbors               |
| 2    | Database Description   | Summary of LSDB for database exchange         |
| 3    | Link-State Request     | Request specific LSAs from neighbor            |
| 4    | Link-State Update      | Send requested/updated LSAs                    |
| 5    | Link-State Acknowledge  | Acknowledge receipt of LSU                     |

---

#### OSPF State Machine Diagram

```
Down --> Init --> 2-Way --> ExStart --> Exchange --> Loading --> Full
  |       |         |                                            |
  |  (Hello Rcvd)  (DR/BDR Election                 (LSDB Synchronized,
  |                 on multi-access)                  SPF Calculated)
  |
(No Hello received within Dead Interval --> back to Down)
```

---

#### OSPF Area Concept

```
                  +------------------+
                  |   Area 0         |
                  | (Backbone Area)  |
                  +--------+---------+
                     |           |
              +------+---+  +---+------+
              |  Area 1  |  |  Area 2  |
              | (Regular)|  | (Stub)   |
              +----------+  +----------+
```

- **Area 0** is the backbone area; all other areas must connect to it.
- Areas reduce the size of the LSDB and limit SPF recalculations.
- **ABR (Area Border Router):** Connects two or more areas.
- **ASBR (Autonomous System Boundary Router):** Connects OSPF to external routing domains.

---

### Part (c): Comparison - Distance Vector vs Link State Routing

| Feature                  | Distance Vector                          | Link State                                |
|--------------------------|------------------------------------------|-------------------------------------------|
| **Algorithm**            | Bellman-Ford                             | Dijkstra (SPF)                            |
| **Knowledge**            | Knows only next hop and distance         | Knows entire network topology             |
| **Updates**              | Periodic (full table sent to neighbors)  | Event-triggered (only changes flooded)    |
| **Convergence**          | Slow                                     | Fast                                      |
| **Bandwidth Usage**      | High (full table updates)                | Low (incremental updates)                 |
| **Routing Loops**        | Susceptible (count-to-infinity)          | Loop-free (complete topology view)        |
| **CPU/Memory**           | Low                                      | High (stores full LSDB, runs SPF)         |
| **Metric**               | Hop count (RIP), Composite (IGRP)       | Cost based on bandwidth (OSPF)            |
| **Scalability**          | Limited (max 15 hops for RIP)            | Highly scalable (hierarchical areas)      |
| **Example Protocols**    | RIP, IGRP                               | OSPF, IS-IS                               |
| **View of Network**      | "Routing by rumor"                       | "Routing by complete map"                 |
| **Update Destination**   | Only to directly connected neighbors     | Flooded to all routers in the area        |

---

<a id="q3"></a>
## Q3. Routed & Routing Protocol, RIP Operation with Timers [2+6 Marks]

### **[IMPORTANT]**

---

### Part (a): Routed Protocol vs Routing Protocol [2 Marks]

| Feature             | Routed Protocol                          | Routing Protocol                          |
|---------------------|------------------------------------------|-------------------------------------------|
| **Definition**      | A protocol whose packets are forwarded (routed) by routers | A protocol used by routers to exchange routing information and build routing tables |
| **Purpose**         | Carries user data across the network     | Determines the path for forwarding packets |
| **Examples**        | IP (IPv4, IPv6), IPX, AppleTalk          | RIP, OSPF, EIGRP, BGP                    |
| **Layer**           | Network Layer (data plane)               | Network Layer (control plane)             |
| **Analogy**         | The "passenger" being transported        | The "map/GPS" that decides the route      |

> **Key Point:** IP is a routed protocol (its packets are routed), while RIP/OSPF are routing protocols (they decide how to route those packets).

---

### Part (b): RIP Routing Operation with Timer Details [6 Marks]

**RIP (Routing Information Protocol)** is a distance vector routing protocol that uses **hop count** as its metric.

**RIP Versions:**

| Feature        | RIP v1             | RIP v2              |
|----------------|--------------------|--------------------|
| Routing Type   | Classful           | Classless           |
| Subnet Mask    | Not included       | Included in updates |
| Update Method  | Broadcast (255.255.255.255) | Multicast (224.0.0.9) |
| Authentication | No                 | Yes (MD5/Plain text)|
| VLSM Support   | No                 | Yes                 |

**RIP Characteristics:**
- Maximum hop count: **15** (16 = unreachable/infinity)
- Administrative Distance: **120**
- Uses **UDP port 520**
- Sends full routing table to neighbors periodically

---

#### RIP Operation

**1. Initialization:**
- When RIP starts, each router knows only its **directly connected networks** (hop count = 0 for directly connected, cost to reach = 1 hop for neighbors).
- The router creates initial routing table entries for these networks.

**2. Periodic Updates:**
- Every **30 seconds** (Update Timer), each router sends its **entire routing table** to all directly connected neighbors.
- Neighbors update their own tables based on received information.

**3. Route Selection (Bellman-Ford Algorithm):**
- When a router receives an update, for each route entry:
  - If the destination is **new**, add it to the routing table with metric = received metric + 1.
  - If the destination **already exists** and the new path has a **lower metric**, replace the old route.
  - If the update is from the **same next-hop router**, update the metric regardless (even if higher).

**4. Convergence:**
- Over multiple update cycles, all routers eventually learn the shortest path (in hops) to all networks.

---

#### RIP Timers (Very Important for Exam)

| Timer               | Default Value | Purpose                                                        |
|---------------------|--------------|----------------------------------------------------------------|
| **Update Timer**    | 30 seconds   | Interval between periodic routing table broadcasts             |
| **Invalid Timer**   | 180 seconds  | If no update is received for a route within this time, the route is marked as **invalid** (metric set to 16/infinity) but kept in the table |
| **Hold-down Timer** | 180 seconds  | After a route is marked invalid, the router will not accept any new information about that route for this duration (prevents routing loops from stale updates) |
| **Flush Timer**     | 240 seconds  | After this time with no update, the route is **completely removed** from the routing table |

---

#### Timer Operation Diagram

```
Time ──────────────────────────────────────────────────────────>

t=0         t=30s       t=60s       ...    t=180s         t=240s
|           |           |                  |               |
Route       Update      Update             Invalid Timer   Flush Timer
Learned     Sent        Sent               Expires:        Expires:
            (Update     (Update            Route marked    Route REMOVED
            Timer)      Timer)             INVALID         from table
                                           (metric = 16)
                                           |               |
                                           |-- Hold-down --|
                                           Timer starts
                                           (180 seconds)
```

---

#### RIP Loop Prevention Mechanisms

1. **Split Horizon:** A router never advertises a route back through the interface from which it was learned.

2. **Route Poisoning:** When a route fails, the router immediately advertises it with a metric of 16 (infinity/unreachable).

3. **Poison Reverse:** A variation of split horizon where the router does advertise back through the source interface, but with a metric of 16.

4. **Hold-down Timer:** After a route is marked invalid, the router refuses to accept new (potentially incorrect) information about it for a specified period.

5. **Triggered Updates:** When a route changes, the router immediately sends an update rather than waiting for the next periodic update. This speeds up convergence.

---

#### RIP Example

```
Network Topology:
    [R1]----[R2]----[R3]
     |                |
  10.0.0.0/8     30.0.0.0/8
         20.0.0.0/8

R1's Routing Table (after convergence):
+---------------+----------+---------+
| Network       | Metric   | Next Hop|
+---------------+----------+---------+
| 10.0.0.0/8    | 0 (conn) | Direct  |
| 20.0.0.0/8    | 1        | R2      |
| 30.0.0.0/8    | 2        | R2      |
+---------------+----------+---------+
```

---

<a id="q4"></a>
## Q4. Adaptive/Non-Adaptive Routing, Link State Properties, DR Election [2+2+4 Marks]

### **[IMPORTANT]**

---

### Part (a): Adaptive and Non-Adaptive Routing [2 Marks]

**Non-Adaptive Routing (Static Routing):**
- Routes are computed **in advance** (offline) and loaded into routers before the network starts.
- Routes do **not change** in response to network topology changes or traffic conditions.
- Also called **static routing**.
- Examples: Flooding, Shortest Path Routing (pre-computed), Flow-based routing.
- **Advantages:** Simple, low overhead, predictable.
- **Disadvantages:** Cannot adapt to failures; manual reconfiguration needed.

**Adaptive Routing (Dynamic Routing):**
- Routes are computed and updated **dynamically** based on current network conditions.
- Routers continuously exchange information and recalculate routes in response to topology changes, link failures, or congestion.
- Also called **dynamic routing**.
- Examples: RIP, OSPF, BGP, EIGRP.
- **Advantages:** Adapts to failures and changes automatically; better for large networks.
- **Disadvantages:** Higher overhead, more CPU/memory usage, potential for routing loops during convergence.

| Feature           | Non-Adaptive (Static)           | Adaptive (Dynamic)                |
|-------------------|---------------------------------|-----------------------------------|
| Route Decision    | Pre-computed, fixed             | Computed in real-time             |
| Adaptability      | Cannot adapt to changes         | Adapts automatically              |
| Overhead          | Zero routing overhead           | Periodic/triggered updates        |
| Complexity        | Simple                          | Complex                           |
| Use Case          | Small, stable networks          | Large, dynamic networks           |

---

### Part (b): Properties of Link State Routing [2 Marks]

1. **Complete Topology Knowledge:** Every router maintains a complete map (Link-State Database) of the entire network (within its area).

2. **Event-Driven Updates:** Updates (LSAs) are sent only when there is a change in network topology, not periodically. This conserves bandwidth.

3. **Fast Convergence:** Due to immediate flooding of topology changes and independent SPF calculation, link state protocols converge much faster than distance vector protocols.

4. **Loop-Free Routing:** Since every router has the same complete view of the network, routing loops do not occur.

5. **Hierarchical Design:** Supports area-based hierarchy (e.g., OSPF areas) for scalability.

6. **Dijkstra's SPF Algorithm:** Each router independently computes the shortest path tree using Dijkstra's algorithm.

7. **Higher Resource Usage:** Requires more CPU and memory than distance vector protocols to maintain the LSDB and run SPF.

8. **Reliable Flooding:** LSAs are reliably flooded using acknowledgments, ensuring all routers have consistent information.

---

### Part (c): Designated Router (DR) Election in OSPF [4 Marks]

On **multi-access networks** (like Ethernet), OSPF elects a **Designated Router (DR)** and a **Backup Designated Router (BDR)** to reduce the number of adjacencies and the volume of routing traffic.

**Why DR is Needed:**

Without DR, on a network with `n` routers, the number of adjacencies would be n(n-1)/2 (full mesh). With DR/BDR, only `2(n-1)` adjacencies are needed (each router forms adjacency only with DR and BDR).

```
Without DR (Full Mesh):          With DR/BDR:
  R1 --- R2                        R1 ----- DR
  |  \ / |                         R2 ----- DR
  |   X  |                         R3 ----- DR
  |  / \ |                         R1 ----- BDR
  R3 --- R4                        R2 ----- BDR
                                   R3 ----- BDR
  Adjacencies = 4(3)/2 = 6        Adjacencies = 2(4-1) = 6
  (same here, but for larger       (much fewer for larger
   networks, full mesh grows        networks)
   quadratically)
```

---

**DR Election Process:**

**Step 1:** OSPF routers exchange **Hello packets** on the multi-access segment.

**Step 2:** The election is based on two criteria (in order of priority):

1. **OSPF Priority** (configured on the interface, range 0-255, default = 1)
   - The router with the **highest priority** becomes DR.
   - The router with the **second highest priority** becomes BDR.
   - A priority of **0** means the router is **ineligible** for DR/BDR election.

2. **Router ID** (used as tiebreaker if priorities are equal)
   - The router with the **highest Router ID** wins.
   - Router ID is determined by:
     1. Manually configured Router ID (highest priority)
     2. Highest IP address on any loopback interface
     3. Highest IP address on any active physical interface

**Step 3:** The elected DR and BDR are announced via Hello packets.

**Important Rules:**
- The election is **non-preemptive**: if a router with a higher priority joins later, it does NOT replace the current DR. The current DR remains until it fails.
- If the DR fails, the **BDR is promoted to DR**, and a new BDR is elected from the remaining DROther routers.
- **DROther** routers form adjacencies only with DR and BDR, not with each other.

**DR Election Example:**

```
Router   | Priority | Router ID    | Role
---------|----------|-------------|------
R1       | 1        | 1.1.1.1     | DROther
R2       | 1        | 2.2.2.2     | DROther
R3       | 2        | 3.3.3.3     | DR        (Highest Priority)
R4       | 2        | 4.4.4.4     | BDR?
```

Wait — R3 and R4 both have priority 2 (highest). Tiebreaker = Router ID.
- R4 has Router ID 4.4.4.4 > R3 has 3.3.3.3
- So **R4 = DR**, **R3 = BDR**, R1 and R2 = DROther.

```
Corrected:
Router   | Priority | Router ID    | Role
---------|----------|-------------|------
R1       | 1        | 1.1.1.1     | DROther
R2       | 1        | 2.2.2.2     | DROther
R3       | 2        | 3.3.3.3     | BDR (2nd highest: same priority, lower RID)
R4       | 2        | 4.4.4.4     | DR  (highest priority + highest RID as tiebreaker)
```

---

<a id="q5"></a>
## Q5. ICMP - Importance and Uses in TCP/IP [8 Marks]

### **[IMPORTANT]**

---

### What is ICMP?

**ICMP (Internet Control Message Protocol)** is a network layer protocol used for error reporting, diagnostic functions, and control messages in TCP/IP networks.

- Defined in **RFC 792**
- Uses **IP protocol number 1**
- ICMP messages are encapsulated within IP datagrams
- It is a **companion protocol** to IP — IP itself has no error-reporting or error-correction mechanism, so ICMP fills this gap

```
+------------------+------------------+-------------------+
| IP Header        | ICMP Header      | ICMP Data         |
| (Protocol = 1)   | (Type, Code,     |                   |
|                  |  Checksum)       |                   |
+------------------+------------------+-------------------+
```

---

### ICMP Message Format

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|     Type      |     Code      |          Checksum             |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Rest of Header / Data                       |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```

- **Type (8 bits):** Identifies the ICMP message type
- **Code (8 bits):** Provides further detail about the message type
- **Checksum (16 bits):** Error checking for the ICMP message

---

### Types of ICMP Messages

ICMP messages are divided into two categories:

#### 1. Error Reporting Messages

| Type | Message                       | Description                                            |
|------|-------------------------------|--------------------------------------------------------|
| 3    | Destination Unreachable       | Packet cannot be delivered to destination               |
| 4    | Source Quench (Deprecated)    | Congestion control — asks source to slow down           |
| 5    | Redirect                      | Informs host of a better route                          |
| 11   | Time Exceeded                 | TTL expired (Type 11, Code 0) or fragment reassembly timeout (Code 1) |
| 12   | Parameter Problem             | Error in IP header field                                |

#### 2. Query (Informational) Messages

| Type | Message                       | Description                                            |
|------|-------------------------------|--------------------------------------------------------|
| 8    | Echo Request                  | Ping request — tests reachability                       |
| 0    | Echo Reply                    | Ping reply — confirms reachability                      |
| 13   | Timestamp Request             | Requests current time from a host                       |
| 14   | Timestamp Reply               | Responds with current time                              |
| 9    | Router Advertisement          | Router announces its presence                           |
| 10   | Router Solicitation           | Host requests router information                        |

---

### Importance and Uses of ICMP

#### 1. Error Reporting
ICMP is the **primary error reporting mechanism** in TCP/IP. Since IP is unreliable and connectionless, it cannot report errors itself. ICMP notifies the source host when:
- A destination network, host, protocol, or port is unreachable (Type 3)
- A packet's TTL has expired in transit (Type 11)
- There is an error in the IP header (Type 12)

> **Note:** ICMP only reports errors to the **original source**; it does not correct errors.

#### 2. Network Diagnostics — Ping
The **ping** utility uses ICMP Echo Request (Type 8) and Echo Reply (Type 0) to:
- Test whether a remote host is reachable
- Measure round-trip time (RTT)
- Detect packet loss

```
Host A                          Host B
  |--- ICMP Echo Request (Type 8) -->|
  |<-- ICMP Echo Reply (Type 0) -----|

  RTT = Time(Reply received) - Time(Request sent)
```

#### 3. Path Discovery — Traceroute
The **traceroute** utility uses ICMP Time Exceeded messages (Type 11) to discover the path packets take:
- Sends packets with incrementally increasing TTL values (1, 2, 3, ...)
- Each router that decrements TTL to 0 sends back an ICMP Time Exceeded message
- This reveals each hop along the path to the destination

```
TTL=1: Host --> R1 (TTL expired, sends ICMP Time Exceeded) --> Host
TTL=2: Host --> R1 --> R2 (TTL expired, sends ICMP Time Exceeded) --> Host
TTL=3: Host --> R1 --> R2 --> Destination (sends ICMP Echo Reply) --> Host

Result: Host --> R1 --> R2 --> Destination
```

#### 4. Route Optimization — Redirect
When a router detects that a host is sending packets through it, but a better route exists via another router on the same network, it sends an **ICMP Redirect (Type 5)** to inform the host.

```
Before Redirect:
Host --> R1 --> R2 --> Destination
         |
    R1 knows R2 is a better first hop

After Redirect (ICMP Redirect to Host):
Host --> R2 --> Destination  (Host updates its routing table)
```

#### 5. Congestion Control — Source Quench (Deprecated)
- Type 4 was historically used to ask a source to reduce its transmission rate when a router experienced congestion.
- Now deprecated (RFC 6633) — modern congestion control is handled by TCP.

#### 6. MTU Path Discovery
- ICMP Destination Unreachable (Type 3, Code 4: "Fragmentation needed but DF bit set") is used in **Path MTU Discovery**.
- This allows hosts to determine the maximum packet size that can traverse a path without fragmentation.

#### 7. Router Discovery
- ICMP Router Advertisement (Type 9) and Router Solicitation (Type 10) allow hosts to discover routers on their local network.

---

### ICMP Rules and Restrictions

1. **No ICMP for ICMP errors:** ICMP error messages are never generated in response to other ICMP error messages (prevents infinite loops).
2. **No ICMP for broadcast/multicast:** ICMP errors are not sent for packets addressed to broadcast or multicast addresses.
3. **No ICMP for fragments (except first):** ICMP errors are only generated for the first fragment of a fragmented datagram.
4. **ICMP always reports to the source:** The error message is sent to the original source IP address, not to intermediate routers.

---

<a id="q6"></a>
## Q6. IPv4 Address Classes and Departmental LAN Assignment [1+7 Marks]

### **[IMPORTANT]**

---

### Part (a): Range of IPv4 Address Classes [1 Mark]

| Class | First Octet Range | First Bits | Network Bits | Host Bits | Default Subnet Mask | No. of Networks      | Hosts per Network |
|-------|-------------------|-----------|-------------|----------|--------------------|-----------------------|-------------------|
| A     | 1 - 126           | 0xxxxxxx | 8           | 24       | 255.0.0.0 (/8)    | 126 (2^7 - 2)        | 16,777,214 (2^24 - 2) |
| B     | 128 - 191         | 10xxxxxx | 16          | 16       | 255.255.0.0 (/16) | 16,384 (2^14)         | 65,534 (2^16 - 2)  |
| C     | 192 - 223         | 110xxxxx | 24          | 8        | 255.255.255.0 (/24)| 2,097,152 (2^21)     | 254 (2^8 - 2)      |
| D     | 224 - 239         | 1110xxxx | N/A         | N/A      | N/A                | N/A (Multicast)       | N/A                |
| E     | 240 - 255         | 1111xxxx | N/A         | N/A      | N/A                | N/A (Reserved/Experimental) | N/A        |

**Special Addresses:**
- **0.0.0.0:** Default route / "this network"
- **127.0.0.0/8:** Loopback (127.0.0.1 = localhost)
- **255.255.255.255:** Limited broadcast
- **10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16:** Private address ranges (RFC 1918)
- **169.254.0.0/16:** APIPA (Automatic Private IP Addressing / Link-local)

---

### Part (b): Assign Addresses to Departmental LANs [7 Marks]

**Problem:** Given IP block `172.16.0.0/16`, assign addresses to the following departmental LANs:
- Admin Department: 500 hosts
- Engineering Department: 200 hosts
- Sales Department: 100 hosts
- HR Department: 50 hosts
- WAN Links: 2 point-to-point links (2 hosts each)

---

#### Step 1: Sort by Requirement (Descending)

| Priority | Department  | Required Hosts |
|----------|------------|----------------|
| 1        | Admin      | 500            |
| 2        | Engineering| 200            |
| 3        | Sales      | 100            |
| 4        | HR         | 50             |
| 5        | WAN Link 1 | 2             |
| 6        | WAN Link 2 | 2             |

#### Step 2: Calculate Block Sizes

| Department   | Required | Hosts + 2 | Nearest 2^n  | n   | Prefix | Block Size |
|-------------|----------|-----------|---------------|-----|--------|------------|
| Admin       | 500      | 502       | 512 (2^9)     | 9   | /23    | 512        |
| Engineering | 200      | 202       | 256 (2^8)     | 8   | /24    | 256        |
| Sales       | 100      | 102       | 128 (2^7)     | 7   | /25    | 128        |
| HR          | 50       | 52        | 64 (2^6)      | 6   | /26    | 64         |
| WAN Link 1  | 2        | 4         | 4 (2^2)       | 2   | /30    | 4          |
| WAN Link 2  | 2        | 4         | 4 (2^2)       | 2   | /30    | 4          |

#### Step 3: Assign Addresses Sequentially

**Admin (500 hosts) — /23 (Block = 512)**

| Field             | Value                              |
|-------------------|------------------------------------|
| Network Address   | 172.16.0.0/23                      |
| Subnet Mask       | 255.255.254.0                      |
| First Usable      | 172.16.0.1                         |
| Last Usable       | 172.16.1.254                       |
| Broadcast         | 172.16.1.255                       |
| Usable Hosts      | 510                                |
| Wasted            | 510 - 500 = 10                     |

**Engineering (200 hosts) — /24 (Block = 256)**

| Field             | Value                              |
|-------------------|------------------------------------|
| Network Address   | 172.16.2.0/24                      |
| Subnet Mask       | 255.255.255.0                      |
| First Usable      | 172.16.2.1                         |
| Last Usable       | 172.16.2.254                       |
| Broadcast         | 172.16.2.255                       |
| Usable Hosts      | 254                                |
| Wasted            | 254 - 200 = 54                     |

**Sales (100 hosts) — /25 (Block = 128)**

| Field             | Value                              |
|-------------------|------------------------------------|
| Network Address   | 172.16.3.0/25                      |
| Subnet Mask       | 255.255.255.128                    |
| First Usable      | 172.16.3.1                         |
| Last Usable       | 172.16.3.126                       |
| Broadcast         | 172.16.3.127                       |
| Usable Hosts      | 126                                |
| Wasted            | 126 - 100 = 26                     |

**HR (50 hosts) — /26 (Block = 64)**

| Field             | Value                              |
|-------------------|------------------------------------|
| Network Address   | 172.16.3.128/26                    |
| Subnet Mask       | 255.255.255.192                    |
| First Usable      | 172.16.3.129                       |
| Last Usable       | 172.16.3.190                       |
| Broadcast         | 172.16.3.191                       |
| Usable Hosts      | 62                                 |
| Wasted            | 62 - 50 = 12                       |

**WAN Link 1 (2 hosts) — /30 (Block = 4)**

| Field             | Value                              |
|-------------------|------------------------------------|
| Network Address   | 172.16.3.192/30                    |
| Subnet Mask       | 255.255.255.252                    |
| First Usable      | 172.16.3.193                       |
| Last Usable       | 172.16.3.194                       |
| Broadcast         | 172.16.3.195                       |
| Usable Hosts      | 2                                  |
| Wasted            | 0                                  |

**WAN Link 2 (2 hosts) — /30 (Block = 4)**

| Field             | Value                              |
|-------------------|------------------------------------|
| Network Address   | 172.16.3.196/30                    |
| Subnet Mask       | 255.255.255.252                    |
| First Usable      | 172.16.3.197                       |
| Last Usable       | 172.16.3.198                       |
| Broadcast         | 172.16.3.199                       |
| Usable Hosts      | 2                                  |
| Wasted            | 0                                  |

#### Summary

| Subnet       | CIDR               | Mask              | Range                          | Wasted |
|-------------|--------------------|--------------------|--------------------------------|--------|
| Admin       | 172.16.0.0/23      | 255.255.254.0      | 172.16.0.1 - 172.16.1.254     | 10     |
| Engineering | 172.16.2.0/24      | 255.255.255.0      | 172.16.2.1 - 172.16.2.254     | 54     |
| Sales       | 172.16.3.0/25      | 255.255.255.128    | 172.16.3.1 - 172.16.3.126     | 26     |
| HR          | 172.16.3.128/26    | 255.255.255.192    | 172.16.3.129 - 172.16.3.190   | 12     |
| WAN 1       | 172.16.3.192/30    | 255.255.255.252    | 172.16.3.193 - 172.16.3.194   | 0      |
| WAN 2       | 172.16.3.196/30    | 255.255.255.252    | 172.16.3.197 - 172.16.3.198   | 0      |

**Total addresses used:** 512 + 256 + 128 + 64 + 4 + 4 = **968 out of 65,536**

---

<a id="q7"></a>
## Q7. Unicast/Multicast, Distance Vector vs Link State Comparison [4+4 Marks]

### **[IMPORTANT]**

---

### Part (a): Unicast and Multicast [4 Marks]

#### Unicast

**Unicast** is a one-to-one communication model where data is sent from a **single source** to a **single specific destination**.

- Each packet has a **single destination IP address**.
- The network delivers the packet to only that one recipient.
- If the same data needs to be sent to multiple recipients, the source must send separate copies to each.

```
Unicast Communication:
  Source ──────> Destination A    (one copy)
  Source ──────> Destination B    (another copy)
  Source ──────> Destination C    (yet another copy)
```

**Examples:** HTTP web browsing, SSH, FTP, email (SMTP), Telnet
**Address Range:** Any regular IP address (e.g., 192.168.1.10)

---

#### Multicast

**Multicast** is a one-to-many communication model where data is sent from a **single source** to a **group of interested receivers** simultaneously.

- The source sends only **one copy** of the packet.
- The network (routers) replicate the packet **only where needed** to reach all group members.
- Receivers must **join** the multicast group to receive data.
- Uses **IGMP (Internet Group Management Protocol)** for group membership management.

```
Multicast Communication:
                          +--> Dest A (member)
                         /
  Source ──── Router ───+──-> Dest B (member)
       (one copy)        \
                          +--> Dest C (member)

                          Dest D (not a member, doesn't receive)
```

**Examples:** Video conferencing, live streaming, IPTV, OSPF routing updates
**Address Range:** Class D (224.0.0.0 to 239.255.255.255)

---

#### Comparison: Unicast vs Multicast vs Broadcast

| Feature         | Unicast             | Multicast                | Broadcast              |
|-----------------|--------------------|--------------------------|-----------------------|
| Communication   | One-to-one         | One-to-many (group)      | One-to-all            |
| Destination     | Single host        | Group of hosts           | All hosts on network  |
| Bandwidth       | Inefficient for multiple receivers | Efficient (single copy) | Wastes bandwidth |
| IP Range        | Class A, B, C      | Class D (224-239)        | 255.255.255.255       |
| Receiver        | Specific host      | Only group members       | All devices           |

---

### Part (b): Distance Vector vs Link State Comparison with Examples [4 Marks]

| Feature                  | Distance Vector Routing             | Link State Routing                     |
|--------------------------|-------------------------------------|----------------------------------------|
| **Algorithm**            | Bellman-Ford algorithm              | Dijkstra's SPF algorithm               |
| **Network View**         | Partial (knows only neighbors)      | Complete (knows entire topology)        |
| **Information Shared**   | Entire routing table to neighbors   | Link-state info to all routers         |
| **Update Trigger**       | Periodic (every 30s for RIP)        | Event-triggered (on topology change)   |
| **Update Destination**   | Only directly connected neighbors   | Flooded to all routers in area         |
| **Convergence Speed**    | Slow                                | Fast                                   |
| **Routing Loops**        | Prone (count-to-infinity problem)   | Loop-free                              |
| **Bandwidth Usage**      | High (full table every cycle)       | Low (small updates only on change)     |
| **CPU/Memory**           | Low                                 | High (stores LSDB, runs SPF)          |
| **Metric**               | Hop count (RIP)                     | Cost/Bandwidth (OSPF)                  |
| **Scalability**          | Poor (RIP max 15 hops)             | Excellent (area-based hierarchy)        |
| **Complexity**           | Simple to configure                 | More complex                           |
| **Example Protocols**    | **RIP**, IGRP                       | **OSPF**, IS-IS                        |
| **Admin Distance**       | RIP = 120                           | OSPF = 110                             |
| **Standard**             | RFC 2453 (RIP v2)                   | RFC 2328 (OSPF v2)                     |
| **Analogy**              | "Routing by rumor" — trusts neighbors | "Routing by map" — sees everything    |

---

#### How Distance Vector Works (Example: RIP)

```
R1 tells R2: "I can reach Network X in 1 hop"
R2 tells R3: "I can reach Network X in 2 hops" (adds 1 to R1's metric)
R3 tells R4: "I can reach Network X in 3 hops" (adds 1 to R2's metric)

Each router only knows the direction (next hop) and distance (hop count).
```

#### How Link State Works (Example: OSPF)

```
R1 floods LSA: "I am R1. My links: to R2 (cost 10), to R3 (cost 5)"
R2 floods LSA: "I am R2. My links: to R1 (cost 10), to R4 (cost 20)"
R3 floods LSA: "I am R3. My links: to R1 (cost 5), to R4 (cost 15)"

Every router builds the complete map and runs Dijkstra independently.
```

---

<a id="q8"></a>
## Q8. Switch vs Hub for LAN, Characteristics of Good Routing Algorithm [4+4 Marks]

### **[ASKED]**

---

### Part (a): Why Switch is Preferred Over Hub for LAN Connection [4 Marks]

#### Hub (Repeater Hub)

- Operates at **Layer 1 (Physical Layer)**
- **Broadcasts** incoming frames to **all ports** except the source port
- All devices share the **same collision domain** and **same bandwidth**
- **Half-duplex** communication only
- No intelligence — does not read or process frames

#### Switch

- Operates at **Layer 2 (Data Link Layer)**
- Reads the **MAC address** of incoming frames and forwards only to the **destination port**
- Each port is a **separate collision domain**
- Supports **full-duplex** communication
- Maintains a **MAC address table** (CAM table) for intelligent forwarding

---

#### Detailed Comparison

| Feature               | Hub                                | Switch                              |
|-----------------------|------------------------------------|-------------------------------------|
| **OSI Layer**         | Layer 1 (Physical)                 | Layer 2 (Data Link)                 |
| **Forwarding**        | Broadcasts to all ports            | Forwards only to destination port   |
| **Collision Domain**  | Single (shared by all ports)       | Separate per port                   |
| **Bandwidth**         | Shared among all devices           | Dedicated per port                  |
| **Duplex**            | Half-duplex only                   | Full-duplex supported               |
| **Intelligence**      | None (dumb repeater)               | MAC address table-based forwarding  |
| **Security**          | Poor (all devices see all traffic) | Better (traffic goes only to destination) |
| **Performance**       | Degrades with more devices         | Scales well with more devices       |
| **Collisions**        | Frequent                           | Virtually eliminated                |
| **Cost**              | Cheaper                            | More expensive (but affordable now) |

---

#### Why Switch is Preferred

```
Hub Network:                         Switch Network:
+---+  +---+  +---+  +---+          +---+  +---+  +---+  +---+
| A |  | B |  | C |  | D |          | A |  | B |  | C |  | D |
+---+  +---+  +---+  +---+          +---+  +---+  +---+  +---+
  |      |      |      |              |      |      |      |
  +------+------+------+              +------+------+------+
         |                                   |
      [HUB]                              [SWITCH]
  All traffic goes to                  A->B traffic goes
  ALL ports (waste)                    ONLY to B's port
  Single collision domain             Each port = own domain
```

**Reasons for Preferring Switch:**

1. **Eliminates Collisions:** Each switch port is a separate collision domain, so devices can transmit simultaneously without collisions.

2. **Better Bandwidth Utilization:** Each port gets dedicated bandwidth (e.g., each port gets full 100 Mbps instead of sharing 100 Mbps among all ports).

3. **Full-Duplex Support:** Switches support simultaneous send and receive, effectively doubling throughput.

4. **Improved Security:** Traffic is only sent to the intended recipient, making it harder for other devices to eavesdrop (compared to hub where everyone sees everything).

5. **Better Performance Under Load:** As the number of devices increases, switch performance remains stable while hub performance degrades significantly.

6. **Supports VLANs:** Managed switches can create Virtual LANs for logical network segmentation.

---

### Part (b): Characteristics of a Good Routing Algorithm [4 Marks]

A good routing algorithm should possess the following desirable properties:

#### 1. Correctness
- The algorithm must correctly deliver packets from source to destination.
- Routes computed must be valid and lead to the intended destination.

#### 2. Simplicity
- The algorithm should be simple to understand, implement, and maintain.
- Complex algorithms are harder to debug and may have more bugs.

#### 3. Robustness
- The algorithm must continue to function correctly despite hardware/software failures, topology changes, and traffic fluctuations.
- It should recover gracefully from router or link failures.

#### 4. Stability
- The algorithm should converge to a steady state after topology changes.
- It should not oscillate between routes (route flapping).
- Should reach equilibrium and stay there.

#### 5. Fairness
- The algorithm should treat all users/traffic fairly.
- No single flow should be starved of bandwidth while others get excessive resources.

#### 6. Optimality
- The algorithm should find the optimal (shortest/lowest cost) path.
- If not globally optimal, it should at least find near-optimal paths.
- Note: There can be a trade-off between fairness and optimality.

#### 7. Fast Convergence
- After a topology change, the algorithm should quickly compute new routes.
- Slow convergence leads to routing loops, packet loss, and network instability.

#### 8. Low Overhead
- The algorithm should minimize the amount of routing traffic (control messages) generated.
- Excessive overhead wastes bandwidth that could be used for actual data.

#### 9. Scalability
- The algorithm should work well as the network grows in size.
- It should handle hundreds or thousands of routers without degradation.

#### 10. Flexibility
- Should support multiple metrics (bandwidth, delay, cost, reliability).
- Should adapt to different network topologies and requirements.

```
Characteristics of a Good Routing Algorithm:

     +------------------+
     |  GOOD ROUTING    |
     |  ALGORITHM       |
     +--------+---------+
              |
   +----------+----------+
   |          |          |
Correct   Optimal    Robust
   |          |          |
Simple    Stable     Fair
   |          |          |
Scalable  Fast       Low
          Convergence Overhead
```

---

<a id="q9"></a>
## Q9. Super-netting with Example [1+7 Marks]

### **[ASKED]**

---

### What is Super-netting? [1 Mark]

**Super-netting (CIDR — Classless Inter-Domain Routing)** is the process of combining multiple smaller contiguous network address blocks into a single, larger address block with a shorter prefix (fewer network bits).

It is the **opposite of subnetting** — while subnetting divides a large network into smaller subnets, super-netting aggregates multiple smaller networks into a single larger network.

**Purpose:** Reduce the size of routing tables and improve routing efficiency (route summarization/aggregation).

---

### Detailed Explanation with Example [7 Marks]

#### Why Super-netting is Needed

- The internet routing table was growing rapidly due to the explosion of Class C network allocations.
- Each Class C network (254 hosts) required a separate routing table entry.
- An organization needing 1,000 hosts would get 4 Class C networks, creating 4 routing table entries.
- Super-netting combines these into a single entry, reducing routing table size.

---

#### Conditions for Super-netting

1. **Contiguous:** The network blocks being combined must be **contiguous** (consecutive address ranges with no gaps).
2. **Power of 2:** The number of blocks being combined must be a **power of 2** (2, 4, 8, 16, ...).
3. **Divisibility:** The first network address (in binary) must be evenly divisible by the total number of addresses in the supernet.

---

#### Example 1: Combining Four Class C Networks

**Given four contiguous Class C networks:**
- 192.168.0.0/24 (addresses: 192.168.0.0 - 192.168.0.255)
- 192.168.1.0/24 (addresses: 192.168.1.0 - 192.168.1.255)
- 192.168.2.0/24 (addresses: 192.168.2.0 - 192.168.2.255)
- 192.168.3.0/24 (addresses: 192.168.3.0 - 192.168.3.255)

**Objective:** Combine into a single supernet.

**Step 1: Verify contiguity**
- 192.168.0.0, 192.168.1.0, 192.168.2.0, 192.168.3.0 — Yes, contiguous.

**Step 2: Number of networks = 4 = 2^2** (power of 2, valid)

**Step 3: Write the third octet in binary**
```
192.168.0.0   --> 192.168.  00000000  .0
192.168.1.0   --> 192.168.  00000001  .0
192.168.2.0   --> 192.168.  00000010  .0
192.168.3.0   --> 192.168.  00000011  .0
```

**Step 4: Find common prefix bits**
```
00000000
00000001
00000010
00000011
--------
000000xx   <-- First 6 bits of the 3rd octet are common
```

The last 2 bits differ, so we need to "borrow" 2 bits from the network portion.

**Step 5: Calculate new prefix**
- Original prefix: /24
- Bits borrowed for supernetting: 2
- New prefix: 24 - 2 = **/22**

**Step 6: Supernet address**
- **192.168.0.0/22**
- Subnet mask: **255.255.252.0**

**Verification:**
- Total addresses = 2^(32-22) = 2^10 = **1024**
- Usable hosts = 1024 - 2 = **1022**
- Range: 192.168.0.0 to 192.168.3.255 (covers all four original networks)

```
Before Super-netting:                After Super-netting:
Routing Table has 4 entries:         Routing Table has 1 entry:
  192.168.0.0/24 --> Interface 1       192.168.0.0/22 --> Interface 1
  192.168.1.0/24 --> Interface 1
  192.168.2.0/24 --> Interface 1     (Single summarized route replaces
  192.168.3.0/24 --> Interface 1      all four individual routes)
```

---

#### Example 2: Combining Eight Class C Networks

**Given:** 8 contiguous Class C networks starting from 200.0.16.0/24

```
200.0.16.0/24   --> 200.0. 00010000 .0
200.0.17.0/24   --> 200.0. 00010001 .0
200.0.18.0/24   --> 200.0. 00010010 .0
200.0.19.0/24   --> 200.0. 00010011 .0
200.0.20.0/24   --> 200.0. 00010100 .0
200.0.21.0/24   --> 200.0. 00010101 .0
200.0.22.0/24   --> 200.0. 00010110 .0
200.0.23.0/24   --> 200.0. 00010111 .0
                          -----^^^
                    Common: 00010     (first 5 bits of 3rd octet)
                    Varying: last 3 bits
```

- Networks to combine: 8 = 2^3
- Bits to borrow: 3
- New prefix: 24 - 3 = **/21**
- Supernet: **200.0.16.0/21**
- Subnet Mask: **255.255.248.0**
- Total hosts: 2^11 - 2 = **2046 usable hosts**

---

#### Super-netting vs Subnetting Comparison

| Feature        | Subnetting                         | Super-netting                       |
|----------------|------------------------------------|------------------------------------|
| **Direction**  | Divides large network into smaller | Combines smaller networks into larger |
| **Prefix**     | Prefix gets **longer** (more bits) | Prefix gets **shorter** (fewer bits) |
| **Mask bits**  | Borrows bits from host portion     | Borrows bits from network portion   |
| **Purpose**    | Efficient address allocation       | Reduce routing table size           |
| **Example**    | /24 --> /26, /27, /28              | /24, /24, /24, /24 --> /22         |
| **Also called**| VLSM                               | CIDR (Classless Inter-Domain Routing) |

---

<a id="q10"></a>
## Q10. When and Why VLSM is Used [3+5 Marks]

### **[ASKED]**

---

### Part (a): In Which Case is VLSM Used? [3 Marks]

**VLSM (Variable Length Subnet Masking)** is used when dividing a given block of IP addresses into subnets that have **different (varying) numbers of hosts**.

**Specific Cases When VLSM is Used:**

1. **Unequal Subnet Sizes:** When different departments, branches, or network segments require **different numbers of hosts**. For example, if a head office needs 200 hosts, a branch office needs 50 hosts, and a point-to-point WAN link needs only 2 hosts.

2. **Presence of Point-to-Point Links:** WAN links between routers require only 2 usable addresses (/30 subnet). Using a /24 for such a link would waste 252 addresses.

3. **IP Address Conservation:** When the total available address space is limited and must be used efficiently without wasting addresses on oversized subnets.

4. **Hierarchical Network Design:** In networks with a mix of large LANs, small LANs, and WAN links — a common real-world scenario.

**Without VLSM (Fixed-Length Subnet Masking / FLSM):**
- All subnets must use the **same subnet mask**.
- The mask is chosen based on the **largest** subnet requirement.
- This leads to massive address waste in smaller subnets.

---

### Part (b): Why VLSM is Used — Advantages and Justification [5 Marks]

#### The Problem with Fixed-Length Subnet Masking (FLSM)

**Example: Given 192.168.1.0/24, allocate to:**
- Dept A: 100 hosts
- Dept B: 50 hosts
- Dept C: 10 hosts
- WAN Link: 2 hosts

**With FLSM (all subnets use same mask):**
- Largest subnet needs 100 hosts, so we need at least 128 addresses (2^7).
- We use /25 (128 addresses per subnet) for ALL subnets.
- 192.168.1.0/24 gives us only 2 subnets of /25 (128 + 128 = 256).
- We need 4 subnets, but we can only create 2!
- **FLSM FAILS** to meet the requirement.

Even if we could create enough subnets with /25:

| Subnet   | Allocated | Needed | Wasted  |
|----------|----------|--------|---------|
| Dept A   | 126      | 100    | 26      |
| Dept B   | 126      | 50     | 76      |
| Dept C   | 126      | 10     | 116     |
| WAN Link | 126      | 2      | 124     |
| **Total Wasted** |  |        | **342** |

---

**With VLSM (each subnet uses optimal mask):**

| Subnet   | Prefix | Allocated | Needed | Wasted |
|----------|--------|----------|--------|--------|
| Dept A   | /25    | 126      | 100    | 26     |
| Dept B   | /26    | 62       | 50     | 12     |
| Dept C   | /28    | 14       | 10     | 4      |
| WAN Link | /30    | 2        | 2      | 0      |
| **Total Wasted** | | |        | **42** |
| **Total Used** | | 204 addresses | | |

```
Address Space Utilization:

FLSM:  |====Dept A (100/126)====|====Dept B (50/126)====|  NOT ENOUGH SPACE!
        |<------ /25 = 128 ---->|<------ /25 = 128 ---->|

VLSM:  |===Dept A (100/126)===|=Dept B(50/62)=|=C(10/14)=|WAN|  Remaining
        |<---- /25 = 128 ---->|<- /26 = 64 -->|<-/28=16->|/30|  available
```

---

#### Why VLSM is Preferred — Key Reasons

**1. Efficient IP Address Utilization**
- VLSM assigns the smallest possible subnet to each segment based on actual need.
- Minimizes wasted IP addresses.
- Critical when public IP addresses are scarce and expensive.

**2. Ability to Meet Diverse Requirements**
- Real-world networks have segments of vastly different sizes.
- A data center LAN might need 500 hosts while a WAN link needs only 2.
- VLSM handles this naturally; FLSM cannot.

**3. Supports Hierarchical Network Design**
- Enables multi-level subnetting where a large subnet can be further divided.
- Supports route summarization, which reduces routing table size.

**4. Maximizes Number of Subnets**
- By using smaller masks for small subnets, more address space is available for additional subnets.
- FLSM locks all subnets to the same (often too large) size.

**5. Better Scalability**
- As the network grows, remaining address space can be efficiently allocated to new subnets of any size.
- FLSM would require re-addressing the entire network if requirements change.

---

#### VLSM Requirements

For VLSM to work, the routing protocol must support it:

| Supports VLSM          | Does NOT Support VLSM    |
|-------------------------|--------------------------|
| RIP v2                  | RIP v1                   |
| OSPF                    | IGRP                     |
| EIGRP                   |                          |
| IS-IS                   |                          |
| BGP                     |                          |

> The routing protocol must carry **subnet mask information** in its updates. Classful protocols (RIP v1, IGRP) do not include subnet masks and therefore cannot support VLSM.

---

#### Summary: FLSM vs VLSM

| Feature                 | FLSM                              | VLSM                               |
|-------------------------|-----------------------------------|-------------------------------------|
| Subnet Masks            | Same for all subnets              | Different for each subnet           |
| Address Efficiency      | Poor (much waste)                 | Excellent (minimal waste)           |
| Flexibility             | Low                               | High                                |
| Routing Protocol Needed | Any (classful or classless)       | Classless only (carries subnet mask)|
| Complexity              | Simple                            | More complex to plan                |
| Real-World Use          | Rare (outdated approach)          | Standard practice                   |

---

## Quick Revision Summary

| Q#  | Topic                                    | Key Points to Remember                          |
|-----|------------------------------------------|-------------------------------------------------|
| Q1  | VLSM/CIDR Subnetting                    | Sort descending, block = 2^n >= hosts+2, sequential allocation |
| Q2  | OSPF & Routing Protocols                 | 5 OSPF packets, Dijkstra SPF, Area 0 backbone   |
| Q3  | RIP with Timers                          | Update=30s, Invalid=180s, Hold-down=180s, Flush=240s |
| Q4  | Adaptive/Non-Adaptive, DR Election       | DR = highest priority then highest Router ID     |
| Q5  | ICMP                                     | Error reporting (Type 3,11) + Diagnostics (ping, traceroute) |
| Q6  | IPv4 Classes + LAN Assignment            | Class A(1-126), B(128-191), C(192-223), D(224-239), E(240-255) |
| Q7  | Unicast/Multicast + DV vs LS             | Unicast=1-to-1, Multicast=1-to-group(Class D)   |
| Q8  | Switch vs Hub + Routing Algorithm        | Switch = dedicated bandwidth, separate collision domains |
| Q9  | Super-netting/CIDR                       | Combine contiguous networks, shorten prefix      |
| Q10 | When/Why VLSM                            | Used when subnets need different host counts     |

---

*End of Chapter 4: Network Layer Solutions*
