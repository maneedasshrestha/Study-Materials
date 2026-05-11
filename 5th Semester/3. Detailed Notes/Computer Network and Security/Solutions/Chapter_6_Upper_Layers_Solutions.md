# Chapter 6: Upper Layers and Network Design - Detailed Solutions

> **Course:** Computer Networks (ENCT 304 / CT 702)
> **Program:** TU IOE BCT
> **Chapter:** 6 - Upper Layers and Network Design
> **Prepared for:** Exam-ready long-answer solutions

---

## Table of Contents

| Q.No | Topic | Marks | Priority |
|------|-------|-------|----------|
| Q1 | DNS Recursive vs Iterative Query + Website Browsing | 2+6 | MOST IMPORTANT |
| Q2 | DNS Recursive Query + DHCP Lease Renew | 2+6 | IMPORTANT |
| Q3 | FTP Client-Server + POP3 vs IMAP | 4+4 | IMPORTANT |
| Q4 | Proxy Server + HTTP/HTTPS | 4+4 | IMPORTANT |
| Q5 | DNS Delegation + SMTP Working | 2+6 | IMPORTANT |
| Q6 | DNS Resource Records + DNS Query Types | 3+5 | IMPORTANT |
| Q7 | Email Protocols + POP3 vs IMAP | 5+3 | ASKED |
| Q8 | Proxy Server Functions + Electronic Mail | 3+5 | ASKED |

---

## Q1. Compare DNS recursive query vs. iterative query. Explain iterative/recursive query for browsing a website. [2+6] [MOST IMPORTANT]

### Part A: Comparison of DNS Recursive Query vs. Iterative Query [2 Marks]

| Feature | Recursive Query | Iterative Query |
|---------|----------------|-----------------|
| **Definition** | The DNS client requires the DNS server to respond with either the final answer or an error. The server takes full responsibility for resolving. | The DNS client allows the DNS server to return the best answer it currently has. The client itself iterates through multiple servers. |
| **Burden** | The burden of resolution is on the **DNS server** (usually the local resolver). | The burden of resolution is on the **DNS client** (or the resolver acting iteratively). |
| **Query flow** | Client asks once; server does all the work and returns the final IP. | Client may need to query multiple servers one by one. |
| **Common usage** | Between **client (stub resolver) and local DNS resolver**. | Between **local DNS resolver and authoritative name servers**. |
| **Response** | Must be the final answer (IP address) or an error. | Can be a referral to another DNS server. |
| **Load** | Higher load on the recursive server. | Load is distributed across the client and multiple servers. |

---

### Part B: Iterative and Recursive Query for Browsing a Website [6 Marks]

When a user types `www.example.com` in a browser, the following DNS resolution process takes place. In practice, **both** recursive and iterative queries are used together:

- **Recursive query:** From the user's machine (stub resolver) to the Local DNS Resolver.
- **Iterative queries:** From the Local DNS Resolver to Root, TLD, and Authoritative servers.

#### Step-by-Step Process of Browsing `www.example.com`

1. **User types** `www.example.com` in the browser's address bar.
2. The browser checks its **local cache**. If not found, the OS checks the **hosts file** and **OS DNS cache**.
3. If still unresolved, the OS stub resolver sends a **recursive query** to the configured **Local DNS Resolver** (e.g., ISP's DNS or 8.8.8.8).
4. The Local DNS Resolver checks its own **cache**. If the answer is cached and TTL has not expired, it returns immediately.
5. If not cached, the Local DNS Resolver begins **iterative resolution**:
   - **Step 5a:** Queries a **Root DNS Server** (e.g., `a.root-servers.net`) for `www.example.com`. The root server does not know the IP but responds with a **referral** to the `.com` TLD servers.
   - **Step 5b:** Queries the **.com TLD Server** (e.g., `a.gtld-servers.net`). The TLD server responds with a **referral** to the authoritative name server for `example.com`.
   - **Step 5c:** Queries the **Authoritative Name Server** for `example.com` (e.g., `ns1.example.com`). This server has the actual DNS record and responds with the IP address (e.g., `93.184.216.34`).
6. The Local DNS Resolver **caches** the result (with TTL) and sends the **final answer** back to the client (completing the recursive query).
7. The browser uses the IP address to initiate a **TCP connection** (3-way handshake) to port 80 (HTTP) or port 443 (HTTPS).
8. The browser sends an **HTTP GET request**, receives the webpage, and renders it.

---

#### ASCII Diagram: Recursive Query

```
  USER / CLIENT                    LOCAL DNS RESOLVER
  (Stub Resolver)                  (Recursive Resolver)
       |                                  |
       |  1. Recursive Query              |
       |  "What is IP of www.example.com?"|
       |--------------------------------->|
       |                                  |
       |    (Resolver does ALL the work   |
       |     by making iterative queries  |
       |     to Root, TLD, Auth servers)  |
       |                                  |
       |  2. Final Answer                 |
       |  "IP = 93.184.216.34"            |
       |<---------------------------------|
       |                                  |

  Note: The client sends ONE query and gets the FINAL answer.
        The resolver MUST return the answer or an error.
```

---

#### ASCII Diagram: Iterative Query Resolution (Full Process)

```
 CLIENT          LOCAL DNS         ROOT DNS        .COM TLD       AUTHORITATIVE
(Browser)        RESOLVER          SERVER          SERVER         NAME SERVER
   |                |                 |               |               |
   | 1. Recursive   |                 |               |               |
   |    Query        |                 |               |               |
   |  "Resolve       |                 |               |               |
   |  www.example    |                 |               |               |
   |  .com"          |                 |               |               |
   |--------------->|                 |               |               |
   |                |  2. Iterative   |               |               |
   |                |     Query       |               |               |
   |                |  "www.example   |               |               |
   |                |   .com?"        |               |               |
   |                |--------------->|               |               |
   |                |                 |               |               |
   |                |  3. Referral    |               |               |
   |                |  "Go ask .com   |               |               |
   |                |   TLD servers"  |               |               |
   |                |<---------------|               |               |
   |                |                                 |               |
   |                |  4. Iterative Query             |               |
   |                |  "www.example.com?"             |               |
   |                |------------------------------->|               |
   |                |                                 |               |
   |                |  5. Referral                    |               |
   |                |  "Go ask ns1.example.com"       |               |
   |                |<-------------------------------|               |
   |                |                                                 |
   |                |  6. Iterative Query                             |
   |                |  "www.example.com?"                             |
   |                |----------------------------------------------->|
   |                |                                                 |
   |                |  7. Final Answer                                |
   |                |  "IP = 93.184.216.34"                           |
   |                |<-----------------------------------------------|
   |                |                                                 |
   | 8. Final       |                                                 |
   |    Answer       |                                                 |
   | "93.184.216.34"|                                                 |
   |<---------------|                                                 |
   |                                                                  |

   Steps 1, 8     = RECURSIVE (client expects final answer)
   Steps 2-7      = ITERATIVE (resolver gets referrals, follows them)
```

---

#### Summary of What Happens When You Type `www.example.com`

| Step | Action |
|------|--------|
| 1 | Browser checks its own DNS cache |
| 2 | OS checks hosts file and OS DNS cache |
| 3 | Stub resolver sends recursive query to Local DNS Resolver |
| 4 | Local resolver checks its cache |
| 5 | Local resolver queries Root Server (iterative) -- gets referral to .com TLD |
| 6 | Local resolver queries .com TLD (iterative) -- gets referral to authoritative NS |
| 7 | Local resolver queries authoritative NS (iterative) -- gets IP address |
| 8 | Local resolver caches result and returns IP to client |
| 9 | Browser opens TCP connection to the IP (3-way handshake) |
| 10 | Browser sends HTTP/HTTPS request and renders the page |

---

## Q2. How does a DNS recursive query work? Discuss DHCP lease renew process with example diagram. [2+6] [IMPORTANT]

### Part A: DNS Recursive Query [2 Marks]

A **DNS recursive query** is a query in which the DNS client demands a complete and final answer from the DNS server. The DNS server (typically a local/recursive resolver) takes full responsibility for resolving the domain name. It will:

1. Accept the query from the client.
2. If the answer is not cached, it will perform iterative queries to Root, TLD, and Authoritative DNS servers on behalf of the client.
3. Return the **final IP address** or an **error message** (e.g., NXDOMAIN if the domain does not exist) to the client.

**Key characteristics:**
- The client sends only **one query** and waits for the final answer.
- The entire resolution burden falls on the recursive DNS server.
- Commonly used between the end-user's device (stub resolver) and the ISP's DNS resolver or a public resolver like Google DNS (8.8.8.8).

```
  Client                 Recursive DNS Resolver
    |                           |
    | "Resolve www.tu.edu.np"   |
    |-------------------------->|
    |                           |--- (queries Root, TLD, Auth servers internally)
    |                           |
    | "IP = 202.70.xx.xx"      |
    |<--------------------------|
```

---

### Part B: DHCP Lease Renew Process [6 Marks]

#### What is DHCP?

**Dynamic Host Configuration Protocol (DHCP)** is an application-layer protocol that automatically assigns IP addresses and other network configuration parameters (subnet mask, default gateway, DNS server) to devices on a network.

DHCP operates on:
- **Server port:** UDP 67
- **Client port:** UDP 68

---

#### DHCP DORA Process (Initial Lease)

The initial IP address assignment follows the **DORA** process:

```
  DHCP CLIENT                                    DHCP SERVER
      |                                               |
      |  1. DHCP DISCOVER (Broadcast)                 |
      |  src: 0.0.0.0, dst: 255.255.255.255           |
      |---------------------------------------------->|
      |                                               |
      |  2. DHCP OFFER (Unicast/Broadcast)            |
      |  "I can offer you 192.168.1.100"              |
      |<----------------------------------------------|
      |                                               |
      |  3. DHCP REQUEST (Broadcast)                  |
      |  "I accept 192.168.1.100"                     |
      |---------------------------------------------->|
      |                                               |
      |  4. DHCP ACKNOWLEDGE (Unicast/Broadcast)      |
      |  "Confirmed: 192.168.1.100, Lease=24hrs"      |
      |<----------------------------------------------|
      |                                               |
```

| Step | Message | Description |
|------|---------|-------------|
| 1 | **DISCOVER** | Client broadcasts to find available DHCP servers. Uses src IP 0.0.0.0 since it has no IP yet. |
| 2 | **OFFER** | Server responds with an available IP address, subnet mask, gateway, DNS, and lease duration. |
| 3 | **REQUEST** | Client formally requests the offered IP. Broadcast so other DHCP servers know. |
| 4 | **ACKNOWLEDGE** | Server confirms the lease. Client can now use the IP address. |

---

#### DHCP Lease Renewal Process

Once a client receives an IP lease, it must renew the lease before it expires. DHCP defines specific timers for this:

| Timer | Value | Action |
|-------|-------|--------|
| **T1 (Renewal Timer)** | 50% of lease time | Client sends DHCP REQUEST (unicast) to the original server |
| **T2 (Rebinding Timer)** | 87.5% of lease time | Client broadcasts DHCP REQUEST to any available server |
| **Lease Expiry** | 100% of lease time | Client must stop using the IP address |

**Example:** If the lease duration is **24 hours (86400 seconds)**:
- **T1 = 12 hours:** Client attempts unicast renewal with the original server.
- **T2 = 21 hours:** If T1 renewal failed, client broadcasts to any DHCP server.
- **24 hours:** Lease expires; client releases the IP and restarts DORA.

---

#### DHCP Lease Renewal Diagram

```
  LEASE START                T1 (50%)              T2 (87.5%)         LEASE EXPIRY
      |                         |                      |                    |
      |<--- Normal Use -------->|                      |                    |
      |                         |                      |                    |
      |                    RENEWAL PHASE          REBINDING PHASE      EXPIRED
      |                         |                      |                    |
      |                         |                      |                    |
  0 hrs                     12 hrs                 21 hrs              24 hrs
```

**Renewal Phase (at T1 = 50% of lease):**

```
  DHCP CLIENT                              ORIGINAL DHCP SERVER
      |                                          |
      |  DHCP REQUEST (Unicast)                  |
      |  "Please renew my lease for              |
      |   192.168.1.100"                         |
      |----------------------------------------->|
      |                                          |
      |  DHCP ACK (Unicast)                      |
      |  "Lease renewed. New lease = 24hrs"      |
      |<-----------------------------------------|
      |                                          |
      (Lease timer resets to full duration)
```

If the original server is unavailable and does not respond:

**Rebinding Phase (at T2 = 87.5% of lease):**

```
  DHCP CLIENT                              ANY DHCP SERVER
      |                                          |
      |  DHCP REQUEST (Broadcast)                |
      |  "Anyone renew my lease for              |
      |   192.168.1.100?"                        |
      |----------------------------------------->|
      |                                          |
      |  DHCP ACK or DHCP NACK                   |
      |<-----------------------------------------|
      |                                          |
      If ACK  --> Lease renewed with new server
      If NACK --> Client must release IP, restart DORA
```

**If Lease Expires (100%):**
- Client **must stop using** the IP address immediately.
- Client returns to the **DISCOVER** phase (full DORA process).
- All TCP/IP communications are halted until a new lease is obtained.

---

#### DHCP Lease States Summary

```
    +------------+
    |   INIT     |  (No IP assigned)
    +-----+------+
          |
          | DHCP DISCOVER
          v
    +------------+
    | SELECTING  |  (Waiting for OFFER)
    +-----+------+
          |
          | DHCP OFFER received, send REQUEST
          v
    +------------+
    | REQUESTING |  (Waiting for ACK)
    +-----+------+
          |
          | DHCP ACK received
          v
    +------------+
    |   BOUND    |  (IP assigned, using it)
    +-----+------+
          |
          | T1 timer expires (50%)
          v
    +------------+
    |  RENEWING  |  (Unicast REQUEST to server)
    +-----+------+
          |
          | If no response, T2 expires (87.5%)
          v
    +------------+
    | REBINDING  |  (Broadcast REQUEST to any server)
    +-----+------+
          |
          | If no response, lease expires
          v
    +------------+
    |   INIT     |  (Restart DORA)
    +------------+
```

---

## Q3. How does an FTP client connect to an FTP server? Compare POP3 and IMAP protocols. [4+4] [IMPORTANT]

### Part A: FTP Client-Server Connection [4 Marks]

**File Transfer Protocol (FTP)** is an application-layer protocol used for transferring files between a client and a server over a TCP/IP network. FTP uses **two separate TCP connections**:

| Connection | Port | Purpose |
|------------|------|---------|
| **Control Connection** | TCP Port **21** | For sending commands (login, directory listing, file operations) |
| **Data Connection** | TCP Port **20** (active) or dynamic (passive) | For actual file data transfer |

---

#### FTP Active Mode

In **active mode**, the client opens the control connection, and the **server initiates** the data connection back to the client.

```
  FTP CLIENT                                  FTP SERVER
  (Port 1025)                                 (Port 21, Port 20)
      |                                            |
      |  1. Control Connection (TCP)               |
      |  Client:1025 ------> Server:21             |
      |------------------------------------------->|
      |                                            |
      |  2. Client sends PORT command              |
      |  "PORT 192,168,1,5,4,1"                    |
      |  (= IP 192.168.1.5, Port 1025)            |
      |------------------------------------------->|
      |                                            |
      |  3. Data Connection (TCP)                  |
      |  Server:20 ------> Client:1025             |
      |<-------------------------------------------|
      |                                            |
      |  4. File data transferred                  |
      |<===========================================>|
      |                                            |
```

**Problem with Active Mode:** Firewalls and NAT often block the incoming data connection from the server because the server is initiating a connection to the client.

---

#### FTP Passive Mode

In **passive mode**, the **client initiates both** the control and data connections. This is firewall-friendly.

```
  FTP CLIENT                                  FTP SERVER
  (Port 1025, 1026)                           (Port 21, Port 2024)
      |                                            |
      |  1. Control Connection (TCP)               |
      |  Client:1025 ------> Server:21             |
      |------------------------------------------->|
      |                                            |
      |  2. Client sends PASV command              |
      |------------------------------------------->|
      |                                            |
      |  3. Server responds with port number       |
      |  "227 Entering Passive Mode (x,x,x,x,7,232)" |
      |  (= Server IP, Port 2024)                 |
      |<-------------------------------------------|
      |                                            |
      |  4. Data Connection (TCP)                  |
      |  Client:1026 ------> Server:2024           |
      |------------------------------------------->|
      |                                            |
      |  5. File data transferred                  |
      |<===========================================>|
      |                                            |
```

---

#### FTP Connection Steps

1. Client establishes a **TCP control connection** to server port **21**.
2. Client authenticates using **USER** and **PASS** commands.
3. Client sends file operation commands (LIST, RETR, STOR, etc.) over the control connection.
4. For data transfer, either **active** (PORT) or **passive** (PASV) mode is used to establish a data connection.
5. Data is transferred over the data connection.
6. Data connection is closed after transfer; control connection remains open.
7. Client sends **QUIT** to close the control connection.

| Active Mode | Passive Mode |
|-------------|-------------|
| Server initiates data connection | Client initiates data connection |
| Server uses port 20 for data | Server uses a random high port for data |
| Blocked by client-side firewalls | Firewall-friendly |
| PORT command | PASV command |

---

### Part B: Comparison of POP3 and IMAP [4 Marks]

| Feature | POP3 (Post Office Protocol v3) | IMAP (Internet Message Access Protocol) |
|---------|-------------------------------|----------------------------------------|
| **Full Form** | Post Office Protocol version 3 | Internet Message Access Protocol (v4) |
| **Port Number** | TCP Port **110** (SSL: 995) | TCP Port **143** (SSL: 993) |
| **Primary Function** | Downloads emails from server to local device | Accesses and manages emails directly on the server |
| **Email Storage** | Emails stored **locally** on the client device | Emails stored **on the server** |
| **Server Storage** | Emails are typically **deleted from server** after download | Emails **remain on the server** |
| **Multiple Device Access** | **Not suitable** -- email exists only on one device | **Ideal** -- emails synced across all devices |
| **Offline Access** | Fully available (emails are local) | Limited (requires server connection for full access) |
| **Bandwidth Usage** | Higher initially (downloads entire emails), lower later | Lower initially, but requires ongoing connection |
| **Folder Management** | No server-side folder management | Full server-side folder management (create, delete, move) |
| **Partial Download** | Downloads entire message | Can download headers only, then fetch body on demand |
| **Synchronization** | No sync -- actions on one device do not reflect elsewhere | Full sync -- read/delete/move actions reflected everywhere |
| **Complexity** | Simpler protocol | More complex protocol |
| **Best For** | Single device users with limited server storage | Multi-device users who need access from anywhere |

---

## Q4. What is a proxy server? Why is it used? Discuss briefly on HTTP and HTTPS services. [4+4] [IMPORTANT]

### Part A: Proxy Server [4 Marks]

#### Definition

A **proxy server** is an intermediary server that sits between a client and the destination server. It receives requests from clients, forwards them to the target server, receives the response, and sends it back to the client. The destination server sees the proxy's IP address, not the client's.

```
  CLIENT  -------->  PROXY SERVER  -------->  DESTINATION SERVER
          <--------                <--------
                  (Intermediary)
```

#### Types of Proxy Servers

| Type | Description |
|------|-------------|
| **Forward Proxy** | Acts on behalf of the client. Client configures the proxy. Used for access control, caching, anonymity. |
| **Reverse Proxy** | Acts on behalf of the server. Client does not know about the proxy. Used for load balancing, SSL termination, caching. |
| **Transparent Proxy** | Intercepts traffic without client configuration. Client is unaware. Used by ISPs and organizations. |
| **Anonymous Proxy** | Hides the client's IP address from the destination server. |
| **Web Proxy** | Specifically handles HTTP/HTTPS traffic. |

#### Why is a Proxy Server Used? (Benefits)

1. **Caching:** Stores frequently accessed web pages locally, reducing bandwidth usage and improving response time.
2. **Access Control / Filtering:** Organizations use proxies to block access to certain websites (e.g., social media in offices).
3. **Anonymity / Privacy:** Hides the client's real IP address from the destination server.
4. **Security:** Acts as a firewall; can filter malicious content, block malware, and inspect traffic.
5. **Bandwidth Savings:** Compresses traffic and caches content to save bandwidth.
6. **Load Balancing (Reverse Proxy):** Distributes incoming requests across multiple backend servers.
7. **Logging and Monitoring:** Logs all web requests for auditing and monitoring purposes.
8. **Bypassing Geo-Restrictions:** Allows access to geographically restricted content by routing through a proxy in the permitted region.

```
                          +------------------+
    +--------+            |                  |           +------------------+
    | Client |----------->|   PROXY SERVER   |---------->| Destination      |
    |   A    |<-----------|                  |<----------| Server           |
    +--------+            | - Caching        |           | (www.example.com)|
                          | - Filtering      |           +------------------+
    +--------+            | - Logging        |
    | Client |----------->| - Authentication |
    |   B    |<-----------|                  |
    +--------+            +------------------+
```

---

### Part B: HTTP and HTTPS Services [4 Marks]

#### HTTP (HyperText Transfer Protocol)

- **HTTP** is an application-layer protocol used for transmitting hypermedia documents (web pages) on the World Wide Web.
- It follows a **client-server model**: the browser (client) sends a request and the web server sends a response.
- **Port:** TCP **80**
- **Stateless Protocol:** Each request-response pair is independent.
- Data is transmitted in **plaintext** (not encrypted).

**HTTP Methods:**

| Method | Purpose |
|--------|---------|
| GET | Retrieve a resource |
| POST | Submit data to the server |
| PUT | Update/replace a resource |
| DELETE | Delete a resource |
| HEAD | Same as GET but returns only headers |

**HTTP Request-Response:**

```
  BROWSER (Client)                    WEB SERVER
      |                                   |
      |  HTTP Request                     |
      |  GET /index.html HTTP/1.1         |
      |  Host: www.example.com            |
      |---------------------------------->|
      |                                   |
      |  HTTP Response                    |
      |  HTTP/1.1 200 OK                  |
      |  Content-Type: text/html          |
      |  <html>...</html>                 |
      |<----------------------------------|
```

#### HTTPS (HyperText Transfer Protocol Secure)

- **HTTPS** is HTTP with encryption using **SSL/TLS** (Secure Sockets Layer / Transport Layer Security).
- **Port:** TCP **443**
- Provides **encryption**, **data integrity**, and **authentication**.
- Uses **digital certificates** (issued by Certificate Authorities) to verify server identity.
- HTTPS establishes a **TLS handshake** before any HTTP data is exchanged.

**HTTPS Connection Flow:**

```
  BROWSER                                 WEB SERVER
      |                                       |
      |  1. TCP 3-Way Handshake               |
      |<------------------------------------->|
      |                                       |
      |  2. TLS Handshake                     |
      |  - Client Hello (supported ciphers)   |
      |-------------------------------------->|
      |  - Server Hello (chosen cipher +      |
      |    digital certificate)               |
      |<--------------------------------------|
      |  - Key Exchange (shared secret)       |
      |<------------------------------------->|
      |                                       |
      |  3. Encrypted HTTP Communication      |
      |  GET /index.html HTTP/1.1             |
      |  (encrypted with session key)         |
      |<====================================>|
```

#### Comparison: HTTP vs HTTPS

| Feature | HTTP | HTTPS |
|---------|------|-------|
| **Full Form** | HyperText Transfer Protocol | HyperText Transfer Protocol Secure |
| **Port** | 80 | 443 |
| **Encryption** | No encryption (plaintext) | Encrypted using SSL/TLS |
| **Security** | Vulnerable to eavesdropping, MITM attacks | Secure against eavesdropping and tampering |
| **Certificate** | Not required | Requires SSL/TLS certificate from a CA |
| **URL Prefix** | `http://` | `https://` |
| **Speed** | Slightly faster (no encryption overhead) | Slightly slower (encryption/decryption overhead) |
| **Use Case** | Non-sensitive content | Banking, login pages, e-commerce, sensitive data |
| **SEO** | Lower ranking preference | Google gives ranking boost to HTTPS sites |

---

## Q5. What do you mean by DNS delegation? List the step-by-step working principle of SMTP. [2+6] [IMPORTANT]

### Part A: DNS Delegation [2 Marks]

**DNS Delegation** is the process of assigning responsibility for a subdomain (a DNS zone) to a different set of authoritative name servers. It is the mechanism by which the hierarchical DNS namespace is distributed across different organizations and servers.

**Key Points:**
- The parent zone creates **NS (Name Server) records** pointing to the authoritative servers of the child zone.
- The parent zone also includes **glue records** (A records for the child's name servers) if the child's NS is within the delegated zone.
- Delegation allows distributed, decentralized management of DNS.

**Example:**
- The `.com` TLD zone delegates `example.com` to its own name servers:
  ```
  ;; In the .com zone file:
  example.com.    IN  NS  ns1.example.com.
  example.com.    IN  NS  ns2.example.com.
  ns1.example.com. IN  A   93.184.216.1     ; Glue record
  ns2.example.com. IN  A   93.184.216.2     ; Glue record
  ```
- Now, the organization managing `example.com` can independently create records like `www.example.com`, `mail.example.com`, etc.

```
  ROOT (.)
    |
    +-- .com (TLD)
    |     |
    |     +-- example.com  --> Delegated to ns1.example.com, ns2.example.com
    |     |     |
    |     |     +-- www.example.com  (A record: 93.184.216.34)
    |     |     +-- mail.example.com (A record: 93.184.216.50)
    |     |
    |     +-- google.com   --> Delegated to ns1.google.com, ns2.google.com
    |
    +-- .np (TLD)
          |
          +-- tu.edu.np    --> Delegated to ns1.tu.edu.np
```

---

### Part B: Step-by-Step Working Principle of SMTP [6 Marks]

#### What is SMTP?

**Simple Mail Transfer Protocol (SMTP)** is the standard application-layer protocol for sending emails across the Internet. It works on **TCP Port 25** (or port 587 for submission with authentication).

SMTP is a **push protocol** -- it pushes emails from sender to receiver's mail server.

---

#### SMTP Communication Steps (with Commands)

**Scenario:** User `alice@sender.com` sends an email to `bob@receiver.com`.

```
  SENDER'S MUA         SENDER'S MTA          RECEIVER'S MTA
  (Mail User Agent)    (Mail Server)          (Mail Server)
  e.g., Outlook        smtp.sender.com        smtp.receiver.com
      |                      |                       |
      |  1. Compose & Send   |                       |
      |--------------------->|                       |
      |                      |  2. DNS lookup for    |
      |                      |     MX record of      |
      |                      |     receiver.com      |
      |                      |                       |
      |                      |  3. SMTP Session      |
      |                      |<--------------------->|
      |                      |                       |
```

#### Detailed SMTP Session Between Two Mail Servers

```
  SENDER'S SMTP SERVER                    RECEIVER'S SMTP SERVER
  (smtp.sender.com)                       (smtp.receiver.com)
         |                                        |
         |  1. TCP Connection (Port 25)           |
         |--------------------------------------->|
         |                                        |
         |  2. Server Greeting                    |
         |  "220 smtp.receiver.com ESMTP Ready"   |
         |<---------------------------------------|
         |                                        |
         |  3. HELO / EHLO Command                |
         |  "EHLO smtp.sender.com"                |
         |--------------------------------------->|
         |                                        |
         |  4. Server Response                    |
         |  "250 Hello smtp.sender.com"           |
         |<---------------------------------------|
         |                                        |
         |  5. MAIL FROM Command                  |
         |  "MAIL FROM:<alice@sender.com>"        |
         |--------------------------------------->|
         |                                        |
         |  6. Server Response                    |
         |  "250 OK"                              |
         |<---------------------------------------|
         |                                        |
         |  7. RCPT TO Command                    |
         |  "RCPT TO:<bob@receiver.com>"          |
         |--------------------------------------->|
         |                                        |
         |  8. Server Response                    |
         |  "250 OK"                              |
         |<---------------------------------------|
         |                                        |
         |  9. DATA Command                       |
         |  "DATA"                                |
         |--------------------------------------->|
         |                                        |
         |  10. Server Response                   |
         |  "354 Start mail input; end with       |
         |       <CRLF>.<CRLF>"                   |
         |<---------------------------------------|
         |                                        |
         |  11. Email Content (Headers + Body)    |
         |  "From: alice@sender.com"              |
         |  "To: bob@receiver.com"                |
         |  "Subject: Hello Bob"                  |
         |  ""                                    |
         |  "Hi Bob, how are you?"                |
         |  "."                                   |
         |--------------------------------------->|
         |                                        |
         |  12. Server Response                   |
         |  "250 OK: Message queued"              |
         |<---------------------------------------|
         |                                        |
         |  13. QUIT Command                      |
         |  "QUIT"                                |
         |--------------------------------------->|
         |                                        |
         |  14. Server Response                   |
         |  "221 Bye"                             |
         |<---------------------------------------|
         |                                        |
         |  (TCP Connection Closed)               |
```

---

#### Summary of SMTP Commands

| Step | Command | Description | Response Code |
|------|---------|-------------|---------------|
| 1 | (TCP Connect) | Establish TCP connection to port 25 | -- |
| 2 | (Greeting) | Server sends greeting message | 220 |
| 3 | **HELO / EHLO** | Client identifies itself to the server | 250 |
| 4 | **MAIL FROM:** | Specifies the sender's email address | 250 |
| 5 | **RCPT TO:** | Specifies the recipient's email address | 250 |
| 6 | **DATA** | Indicates start of email content | 354 |
| 7 | (Message body) | Email headers and body, terminated by a line with just "." | 250 |
| 8 | **QUIT** | Ends the SMTP session | 221 |

#### SMTP Response Codes

| Code | Meaning |
|------|---------|
| 220 | Service ready |
| 250 | Requested action completed |
| 354 | Start mail input |
| 221 | Service closing |
| 450 | Mailbox unavailable (try later) |
| 550 | Mailbox not found |

---

## Q6. What are resource records in DNS? Explain the types of DNS queries with example. [3+5] [IMPORTANT]

### Part A: DNS Resource Records [3 Marks]

**Resource Records (RRs)** are the fundamental data elements in the DNS database. Each resource record maps a domain name to specific information. They are stored in **zone files** on authoritative DNS servers.

#### General Format of a Resource Record

```
  Name          TTL     Class    Type    Data
  example.com.  3600    IN       A       93.184.216.34
```

| Field | Description |
|-------|-------------|
| **Name** | The domain name this record belongs to |
| **TTL** | Time To Live -- how long (in seconds) the record can be cached |
| **Class** | Almost always **IN** (Internet) |
| **Type** | The type of resource record (A, AAAA, MX, etc.) |
| **Data** | The actual value/information of the record |

#### Types of DNS Resource Records

| Type | Name | Description | Example |
|------|------|-------------|---------|
| **A** | Address | Maps a domain name to an **IPv4** address | `example.com. IN A 93.184.216.34` |
| **AAAA** | IPv6 Address | Maps a domain name to an **IPv6** address | `example.com. IN AAAA 2606:2800:220:1:248:1893:25c8:1946` |
| **CNAME** | Canonical Name | Creates an **alias** for another domain name | `www.example.com. IN CNAME example.com.` |
| **MX** | Mail Exchange | Specifies the **mail server** for a domain with priority | `example.com. IN MX 10 mail.example.com.` |
| **NS** | Name Server | Specifies the **authoritative name servers** for a domain | `example.com. IN NS ns1.example.com.` |
| **PTR** | Pointer | Maps an **IP address to a domain name** (reverse DNS) | `34.216.184.93.in-addr.arpa. IN PTR example.com.` |
| **SOA** | Start of Authority | Contains **administrative information** about the zone (primary NS, admin email, serial number, refresh/retry/expire timers) | `example.com. IN SOA ns1.example.com. admin.example.com. 2024010101 3600 900 604800 86400` |
| **TXT** | Text | Holds **arbitrary text** data; used for SPF, DKIM, domain verification | `example.com. IN TXT "v=spf1 include:_spf.google.com ~all"` |
| **SRV** | Service | Specifies the **host and port** for specific services | `_sip._tcp.example.com. IN SRV 10 60 5060 sipserver.example.com.` |

---

### Part B: Types of DNS Queries with Examples [5 Marks]

DNS queries can be classified into **three types**:

#### 1. Recursive Query

**Definition:** The client demands a **complete answer** (the final IP address or an error). The DNS server must resolve the query fully before responding.

**Who uses it:** End-user devices (stub resolvers) when querying their configured DNS resolver.

**Example:**
```
  Laptop                          Local DNS Resolver (8.8.8.8)
    |                                    |
    | "What is the IP of www.tu.edu.np?" |
    | (Recursive query)                  |
    |----------------------------------->|
    |                                    |
    |  (Resolver queries Root, .np TLD,  |
    |   edu.np, tu.edu.np servers)       |
    |                                    |
    | "IP = 202.70.83.40"               |
    |<-----------------------------------|

  The client sends ONE query and expects the FINAL answer.
```

---

#### 2. Iterative Query

**Definition:** The DNS server returns the **best answer it currently has**. If it does not know the final answer, it returns a **referral** to another DNS server that may know more. The querying entity must then follow up with the referred server.

**Who uses it:** DNS resolvers when querying Root, TLD, and Authoritative servers.

**Example:**
```
  Local DNS Resolver                Root DNS Server
       |                                 |
       | "What is the IP of              |
       |  www.tu.edu.np?"                |
       |-------------------------------->|
       |                                 |
       | "I don't know, but ask          |
       |  the .np TLD server at          |
       |  ns1.npnic.np"                  |
       |<--------------------------------|
       |
       | (Resolver now queries .np TLD server)
       |
  Local DNS Resolver                .np TLD Server
       |                                 |
       | "What is the IP of              |
       |  www.tu.edu.np?"                |
       |-------------------------------->|
       |                                 |
       | "I don't know, but ask          |
       |  tu.edu.np's NS at              |
       |  ns1.tu.edu.np"                 |
       |<--------------------------------|

  Each server gives a REFERRAL, not the final answer.
```

---

#### 3. Inverse Query (Reverse Query)

**Definition:** Instead of resolving a domain name to an IP address (forward lookup), an inverse query resolves an **IP address to a domain name** (reverse lookup). It uses **PTR records** and the special domain `in-addr.arpa`.

**Example:**
```
  Query: "What domain name is associated with IP 93.184.216.34?"

  The query is formed by reversing the IP octets and appending in-addr.arpa:
  --> 34.216.184.93.in-addr.arpa  IN  PTR  ?

  Answer:
  --> 34.216.184.93.in-addr.arpa  IN  PTR  example.com.
```

**Use cases for reverse DNS:**
- Email server verification (anti-spam)
- Network troubleshooting
- Security logging

---

#### Combined Example: Full DNS Query Flow

When a user visits `www.tu.edu.np`:

```
  USER's PC         LOCAL RESOLVER      ROOT         .np TLD      tu.edu.np AUTH
     |                   |               |              |              |
     | RECURSIVE         |               |              |              |
     | "Resolve           |               |              |              |
     |  www.tu.edu.np"   |               |              |              |
     |------------------>|               |              |              |
     |                   | ITERATIVE     |              |              |
     |                   |-------------->|              |              |
     |                   |   Referral    |              |              |
     |                   |   ".np TLD"   |              |              |
     |                   |<--------------|              |              |
     |                   | ITERATIVE                    |              |
     |                   |---------------------------->|              |
     |                   |   Referral                   |              |
     |                   |   "tu.edu.np NS"             |              |
     |                   |<----------------------------|              |
     |                   | ITERATIVE                                   |
     |                   |-------------------------------------------->|
     |                   |   Answer: 202.70.83.40                     |
     |                   |<--------------------------------------------|
     | ANSWER            |                                             |
     | "202.70.83.40"    |                                             |
     |<------------------|                                             |
```

---

## Q7. Which protocols are used in sending and receiving an email? Illustrate with necessary figure. Compare POP3 and IMAP. [5+3] [ASKED]

### Part A: Email Protocols and Architecture [5 Marks]

#### Protocols Used in Email

| Function | Protocol | Port | Description |
|----------|----------|------|-------------|
| **Sending email** | SMTP (Simple Mail Transfer Protocol) | TCP 25 (server-to-server), TCP 587 (client submission) | Push protocol; used to send emails from client to server and between mail servers |
| **Receiving email** | POP3 (Post Office Protocol v3) | TCP 110 (SSL: 995) | Downloads email from server to client; deletes from server |
| **Receiving email** | IMAP (Internet Message Access Protocol) | TCP 143 (SSL: 993) | Accesses email on the server; synchronizes across devices |

#### Email System Components

| Component | Description |
|-----------|-------------|
| **MUA (Mail User Agent)** | The email client software (e.g., Outlook, Thunderbird, Gmail app) used to compose, read, and manage emails. |
| **MTA (Mail Transfer Agent)** | The mail server software (e.g., Postfix, Sendmail, Exchange) responsible for routing and delivering emails between servers using SMTP. |
| **MDA (Mail Delivery Agent)** | Delivers the email to the recipient's mailbox on the server. Works alongside MTA. |
| **MAA (Mail Access Agent)** | The server-side component that allows users to retrieve email using POP3 or IMAP. |

---

#### Email Architecture: ASCII Diagram

```
  SENDER                                                         RECEIVER
  (Alice)                                                        (Bob)

  +--------+    SMTP     +-----------+   SMTP    +-----------+   POP3/IMAP   +--------+
  |  MUA   |------------>|   MTA     |---------->|   MTA     |-------------->|  MUA   |
  | (Mail  |   (Port     | (Sender's |  (Port    | (Receiver's|  (Port       | (Mail  |
  | Client)|    587)     |  Mail     |   25)     |  Mail     |   110/143)   | Client)|
  |        |             |  Server)  |           |  Server)  |              |        |
  |Outlook |             |smtp.sender|           |smtp.recv  |              |Outlook |
  +--------+             |   .com    |           |  .com     |              +--------+
                         +-----------+           +-----------+
                                                      |
                                                  +--------+
                                                  | MDA    |
                                                  |(stores |
                                                  | email  |
                                                  | in     |
                                                  | mailbox|
                                                  +--------+
```

#### Complete Email Flow: Alice sends email to Bob

```
  alice@sender.com  --->  bob@receiver.com

  +----------+     SMTP      +----------------+
  |  Alice's |  (Port 587)   |  Sender's MTA  |
  |  MUA     |-------------->| (smtp.sender   |
  | (Outlook)|               |      .com)     |
  +----------+               +-------+--------+
                                     |
                                     | 1. DNS MX Lookup:
                                     |    "What is the mail server
                                     |     for receiver.com?"
                                     |    Answer: smtp.receiver.com
                                     |
                                     | 2. SMTP (Port 25)
                                     v
                             +----------------+
                             | Receiver's MTA |
                             | (smtp.receiver |
                             |      .com)     |
                             +-------+--------+
                                     |
                                     | 3. MDA delivers to
                                     |    Bob's mailbox
                                     v
                             +----------------+
                             |  Bob's Mailbox |
                             | (stored on     |
                             |  server)       |
                             +-------+--------+
                                     |
                                     | 4. POP3 (Port 110)
                                     |    or
                                     |    IMAP (Port 143)
                                     v
                             +----------+
                             |  Bob's   |
                             |  MUA     |
                             | (Gmail)  |
                             +----------+
```

#### Step-by-Step Process

1. **Alice composes** an email in her MUA (e.g., Outlook) and clicks Send.
2. The MUA connects to her outgoing mail server (smtp.sender.com) using **SMTP on port 587** and submits the email.
3. The sender's MTA performs a **DNS MX lookup** for `receiver.com` to find the recipient's mail server.
4. The sender's MTA connects to the receiver's MTA (smtp.receiver.com) using **SMTP on port 25** and transfers the email.
5. The receiver's MTA uses the **MDA** to deliver the email to Bob's mailbox on the server.
6. When Bob opens his email client, it connects to the mail server using **POP3 (port 110)** or **IMAP (port 143)** to retrieve the email.

---

### Part B: Comparison of POP3 and IMAP [3 Marks]

| Feature | POP3 | IMAP |
|---------|------|------|
| **Port** | TCP 110 (SSL: 995) | TCP 143 (SSL: 993) |
| **Storage** | Emails downloaded to client, deleted from server | Emails remain on the server |
| **Multi-device sync** | No synchronization | Full synchronization across devices |
| **Offline access** | Full offline access (emails are local) | Limited offline access |
| **Folder management** | No server-side folders | Server-side folder management |
| **Bandwidth** | Downloads entire email at once | Can fetch headers first, then body on demand |
| **Best for** | Single device, limited server storage | Multiple devices, always-connected users |
| **Protocol type** | Pull protocol (download and delete) | Pull protocol (access and sync) |

---

## Q8. What is the function of proxy server? Explain about electronic mail. [3+5] [ASKED]

### Part A: Functions of Proxy Server [3 Marks]

A **proxy server** is an intermediary between clients and destination servers that forwards requests and responses on behalf of clients.

#### Key Functions

1. **Caching:** Stores copies of frequently accessed web content. Subsequent requests for the same content are served from the cache, reducing latency and bandwidth consumption.

2. **Content Filtering and Access Control:** Administrators can configure the proxy to block access to specific websites, categories, or content types. Commonly used in schools, offices, and organizations.

3. **Anonymity and Privacy:** Masks the client's real IP address from the destination server. The server sees the proxy's IP instead, providing a layer of privacy.

4. **Security and Firewall:** Inspects incoming and outgoing traffic for malicious content, malware, or policy violations. Acts as an additional layer of security.

5. **Logging and Monitoring:** Records all requests passing through it, enabling network administrators to audit web usage and detect suspicious activity.

6. **Load Balancing (Reverse Proxy):** Distributes incoming requests across multiple backend servers to optimize resource use and prevent overload.

7. **Bandwidth Control:** Limits bandwidth usage per user or per application, ensuring fair distribution of network resources.

8. **SSL/TLS Termination:** A reverse proxy can handle SSL encryption/decryption, offloading this work from the backend servers.

```
  +----------+                                      +------------------+
  | Client A |---+                              +-->| Web Server 1     |
  +----------+   |     +------------------+     |   +------------------+
                  |---->|                  |-----|
  +----------+   |     |   PROXY SERVER   |     |   +------------------+
  | Client B |---+     |                  |-----|-->| Web Server 2     |
  +----------+   |     | Functions:       |     |   +------------------+
                  |---->| - Cache          |-----|
  +----------+   |     | - Filter         |         +------------------+
  | Client C |---+     | - Log            |-------->| Web Server 3     |
  +----------+         | - Anonymize      |         +------------------+
                       | - Load Balance   |
                       +------------------+
```

---

### Part B: Electronic Mail (E-mail) System [5 Marks]

#### What is Electronic Mail?

**Electronic mail (E-mail)** is a method of exchanging digital messages between users over a computer network (typically the Internet). It is one of the most widely used applications on the Internet.

#### Components of an Email System

| Component | Full Form | Role |
|-----------|-----------|------|
| **MUA** | Mail User Agent | Software used by the end-user to compose, send, read, and manage emails. Examples: Microsoft Outlook, Mozilla Thunderbird, Gmail (web-based). |
| **MTA** | Mail Transfer Agent | Server software responsible for transferring emails between mail servers using SMTP. Examples: Postfix, Sendmail, Microsoft Exchange. |
| **MDA** | Mail Delivery Agent | Receives email from MTA and delivers it to the recipient's local mailbox. Examples: Procmail, Dovecot. |
| **MAA** | Mail Access Agent | Allows the recipient to access their mailbox using POP3 or IMAP. |

#### Protocols Used

| Protocol | Function | Port |
|----------|----------|------|
| **SMTP** | Sending emails (client to server, server to server) | TCP 25, 587 |
| **POP3** | Retrieving emails (download to client) | TCP 110 (SSL: 995) |
| **IMAP** | Accessing emails (view on server) | TCP 143 (SSL: 993) |
| **MIME** | Extends email format to support attachments, multimedia, non-ASCII text | -- (extension, not a transport protocol) |

#### Email Message Format (RFC 5322)

An email message consists of two parts:

```
  +----------------------------------+
  |           HEADER                 |
  |  From: alice@sender.com         |
  |  To: bob@receiver.com           |
  |  Subject: Meeting Tomorrow      |
  |  Date: Mon, 24 Mar 2026 10:00   |
  |  MIME-Version: 1.0              |
  |  Content-Type: text/plain       |
  +----------------------------------+
  |         (Blank Line)             |
  +----------------------------------+
  |            BODY                  |
  |                                  |
  |  Hi Bob,                         |
  |  Let's meet tomorrow at 2 PM.   |
  |                                  |
  |  Regards,                        |
  |  Alice                           |
  +----------------------------------+
```

#### Email Architecture and Flow

```
  SENDER (Alice)                                        RECEIVER (Bob)

  +---------+   SMTP    +----------+  SMTP   +----------+  POP3/   +---------+
  |  MUA    |---------->|  MTA     |-------->|  MTA     |  IMAP   |  MUA    |
  | (Write  | (Port 587)| (Sender's| (Port 25|(Receiver's|-------->| (Read   |
  |  email) |           |  server) |         |  server) |(110/143)| email)  |
  +---------+           +----------+         +----+-----+         +---------+
                                                  |
                                              +---+---+
                                              |  MDA  |
                                              |(Store |
                                              | in    |
                                              |mailbox|
                                              +-------+
```

#### How Email Works -- Step by Step

1. **Composing:** Alice opens her MUA (e.g., Outlook) and composes an email to `bob@receiver.com`.

2. **Sending (SMTP):** The MUA connects to Alice's outgoing mail server (MTA) using **SMTP (port 587)** and submits the email with authentication.

3. **DNS MX Lookup:** Alice's MTA looks up the **MX record** for `receiver.com` to find which mail server handles emails for Bob's domain.
   ```
   receiver.com.  IN  MX  10  smtp.receiver.com.
   ```

4. **Server-to-Server Transfer (SMTP):** Alice's MTA establishes an SMTP connection (port 25) with `smtp.receiver.com` and transfers the email using the SMTP handshake (EHLO, MAIL FROM, RCPT TO, DATA, QUIT).

5. **Delivery (MDA):** The receiver's MTA passes the email to the MDA, which stores it in Bob's mailbox on the server.

6. **Retrieval (POP3/IMAP):** When Bob opens his email client:
   - If using **POP3:** The email is downloaded to his device and typically deleted from the server.
   - If using **IMAP:** The email remains on the server, and Bob can view, organize, and sync it across multiple devices.

7. **Reading:** Bob reads the email in his MUA.

#### MIME (Multipurpose Internet Mail Extensions)

Since SMTP was originally designed for **ASCII text only**, MIME extends email to support:
- **Attachments** (files, documents, images)
- **Non-ASCII text** (Unicode, international characters)
- **Multiple parts** (text + HTML + attachments in one email)
- **Rich content types** (audio, video, applications)

MIME headers added to the email:
```
  MIME-Version: 1.0
  Content-Type: multipart/mixed; boundary="----=_Part_123"

  ------=_Part_123
  Content-Type: text/plain

  Hello, please see the attached file.

  ------=_Part_123
  Content-Type: application/pdf; name="report.pdf"
  Content-Transfer-Encoding: base64

  JVBERi0xLjQKJ... (base64 encoded data)
  ------=_Part_123--
```

---

## Quick Reference: Port Numbers

| Protocol | Port | Transport | Function |
|----------|------|-----------|----------|
| DNS | 53 | UDP/TCP | Domain Name Resolution |
| DHCP Server | 67 | UDP | Dynamic IP Assignment |
| DHCP Client | 68 | UDP | Dynamic IP Assignment |
| HTTP | 80 | TCP | Web Browsing (unencrypted) |
| HTTPS | 443 | TCP | Web Browsing (encrypted) |
| FTP Control | 21 | TCP | File Transfer Commands |
| FTP Data | 20 | TCP | File Transfer Data (active mode) |
| SMTP | 25 | TCP | Email Sending (server-to-server) |
| SMTP Submission | 587 | TCP | Email Sending (client-to-server) |
| POP3 | 110 | TCP | Email Retrieval (download) |
| POP3S | 995 | TCP | Email Retrieval (encrypted) |
| IMAP | 143 | TCP | Email Access (server-based) |
| IMAPS | 993 | TCP | Email Access (encrypted) |

---

*End of Chapter 6 Solutions*
