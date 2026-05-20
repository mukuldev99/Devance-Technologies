# Computer Networks

## 1. Technical Foundation & Architecture

Computer Networks form the architectural foundation for global data communication, linking devices through standardized hardware interfaces and layered protocol suites. Networking operations are organized under the **OSI Model** (7 layers) and the **TCP/IP Model** (4 layers).

### Routing Protocols & Algorithms
Routing operates on the Network Layer (L3), determining the path packets take from source to destination.
*   **OSPF (Open Shortest Path First)**: A link-state routing protocol for intra-domain routing (IGP). It builds a complete topology map using the Dijkstra Shortest Path First algorithm to calculate loop-free paths:
    ```
    d(v) = min [d(u) + c(u, v)]
    ```
    where c(u, v) is the link cost between nodes u and v, and d(u) is the shortest distance to node u.
*   **BGP (Border Gateway Protocol)**: The path-vector routing protocol that connects the Internet (EGP). It manages routing decisions between Autonomous Systems (AS) based on network policies, path attributes (e.g., AS-Path), and rule sets rather than raw technical metrics.

### Transport Layer & Congestion Control
Governs end-to-end reliability, flow control, and congestion mitigation.
*   **TCP Congestion Control**: Traditionally loss-based (e.g., TCP Reno), detecting congestion when packets are dropped. Modern algorithms like **Google BBR (Bottleneck Bandwidth and Round-trip propagation time)** model the physical bottleneck network path rather than relying on packet loss, improving throughput on high-latency links.

### IPv6 Transition
IPv6 uses 128-bit addresses to resolve IPv4 address depletion. It simplifies packet routing headers (40-byte fixed length), removes checksums at the IP level, and supports stateless address autoconfiguration (SLAAC).

### Software-Defined Networking (SDN)
Decouples the control plane (routing logic) from the data plane (packet forwarding). A centralized software controller manages routing decisions globally, allowing networks to adapt programmatically.

---

## 2. Scenario in Nepal

The computer networking infrastructure in Nepal has grown rapidly, driven by competition among internet service providers (ISPs).

### ISP Ecosystem & CDN Deployment
*   **Local Players**: Major ISPs (Worldlink, Vianet, Classictech, DishHome) manage large fiber-to-the-home (FTTH) networks.
*   **Nepal Internet Exchange (NIXP)**: Located in Kathmandu, NIXP allows local ISPs to peer and exchange domestic traffic directly. This prevents local traffic (e.g., a user sending an email to another user in Nepal) from routing through international links, saving international bandwidth and reducing latency.
*   **Content Delivery Networks (CDNs)**: To reduce reliance on expensive international upstream providers (routing through India to submarine cables), local ISPs host CDN edge caches from Google, Netflix, Facebook, and Akamai. This allows up to 70-80% of local traffic requests to be served from servers physically located in Kathmandu.

### IPv6 Migration in Nepal
While major ISPs have deployed dual-stack IPv4/IPv6 networks, complete migration remains a work in progress. Enterprise networks, government portals, and smaller local operations still run on legacy IPv4 configurations, relying on Carrier-Grade NAT (CGNAT) to multiplex multiple customers onto single public IPv4 addresses.

---

## 3. Real-Life Examples & Case Studies

*   **Case Study 1: Resolving Latency Issues for Remote Branches of a Bank**: A Nepalese commercial bank with 150 branches across rural districts experienced high latency (over 300ms) on its core banking application. Network engineers replaced the legacy hub-and-spoke WAN with an SD-WAN overlay. The SD-WAN controller dynamically routes critical banking traffic over reliable fiber connections, while routing non-critical traffic over cellular backhaul, reducing latency to under 50ms.
*   **Case Study 2: Configuring Peering at NIXP**: During a failure on a transit link to India, internet traffic between two local ISPs slowed down. By configuring BGP peering at NIXP, local traffic was redirected through the exchange point in Kathmandu, maintaining internal connectivity during the outage.

---

## 4. Engineering Scope & Research Pathways

For Computer, IT, and Electronics engineers, networking offers career paths in network engineering, systems administration, and security.

### Lab Skills to Build
*   **Network Emulation & Lab Configuration**: Mastery of Cisco Packet Tracer, GNS3, or Eve-NG.
*   **Protocol Analysis**: Capturing and decoding packets using Wireshark to debug TCP handshakes, DNS resolutions, and routing updates.
*   **Unix Network Administration**: Deploying DNS, DHCP, and SSH services on Linux platforms.

### Recommended Thesis & Research Topics
*   **Evaluation of TCP BBR vs. Cubic over Wireless Backhaul in Nepal**: Simulating high-packet-loss microwave links in rural areas to evaluate throughput improvements using BBR.
*   **Feasibility and Performance of IPv6 Transition Mechanisms**: Simulating NAT64/DNS64 translation techniques for local corporate networks transitioning to IPv6-only internal hosts.
*   **Optimizing Edge Cache Placement in Rural Mesh Networks**: Developing an algorithm to place caching servers in community-run networks to minimize bandwidth use on remote backhaul links.
