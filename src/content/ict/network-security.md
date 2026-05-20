# Network Security

## 1. Technical Foundation & Architecture

Network Security encompasses the policies, processes, and technologies designed to protect the integrity, confidentiality, and accessibility of software and hardware networks. It operates on the core principle of **Defense in Depth**, deploying multiple layers of security controls across the network.

### Cryptographic Backbones
*   **Symmetric Encryption (AES-256)**: Relies on a single shared secret key for encryption and decryption. Mathematically structured around substitution-permutation networks, operating on 128-bit blocks with 14 rounds of processing for 256-bit keys.
*   **Asymmetric Encryption (RSA & ECC)**: Uses public-private key pairs. RSA relies on the mathematical difficulty of factoring large prime numbers (N = p * q). Elliptic Curve Cryptography (ECC) achieves equivalent security with much smaller key sizes by leveraging the algebraic structure of elliptic curves over finite fields:
    ```
    y² = x³ + ax + b
    ```
*   **Diffie-Hellman Key Exchange**: A mathematical method for securely exchanging cryptographic keys over a public channel using modular exponentiation:
    ```
    K = (gᵃ mod p)ᵇ mod p = (gᵇ mod p)ᵃ mod p
    ```

### Modern Architectural Frameworks
*   **Zero Trust Architecture (ZTA)**: Shifts defenses from static, network-based perimeters to focusing on users, assets, and resources. Governed by the maxim: *"Never trust, always verify."* It mandates continuous authentication, micro-segmentation, and strict Least Privilege Access Control.
*   **IPsec Protocol Suite**: Secures IP communications by authenticating and encrypting each IP packet. Utilizes Authentication Header (AH) for integrity and Encapsulating Security Payload (ESP) for confidentiality.
*   **IDS/IPS Signature & Anomaly Detection**: Intrusion Detection and Prevention Systems analyze packet headers and payloads. They match signatures against database rules or run statistical anomaly models to flag deviations from network baselines.

---

## 2. Scenario in Nepal

Cybersecurity has become a critical national interest in Nepal as the country rapidly digitizes its financial and public administrative services.

### The Local Threat Landscape
*   **Financial Sector Vulnerabilities**: Nepalese commercial banks have faced cyber threats, including SWIFT system hacks and unauthorized ATM cash-outs. These incidents highlighted deficiencies in endpoint protection and network monitoring.
*   **Infrastructure & Telecoms**: Large networks managed by **Nepal Telecom (NTC)**, **Ncell**, and internet service providers (ISPs like Worldlink, Vianet) face continuous DDoS attacks, DNS hijacking attempts, and port scanning.
*   **Government Portals**: Public websites frequently face defacement and SQL injection attacks due to outdated operating systems, unpatched content management systems, and a lack of secure coding standards during development.

### Regulatory and Operational Frameworks
*   **Nepal Cert (Information Technology Emergency Response Team)**: Formed under the Department of Information Technology to serve as the national hub for reporting and mitigating cyber incidents.
*   **Nepal Police Cyber Bureau**: Focuses on investigating cybercrimes, online fraud, and social engineering cases under the Electronic Transactions Act (ETA 2063).
*   **Compliance Pressures**: The Nepal Rastra Bank (NRB) IT Guidelines mandate commercial banks to conduct regular IT audits, vulnerability assessments, and penetration testing (VAPT) twice a year, boosting the demand for local cybersecurity professionals.

---

## 3. Real-Life Examples & Case Studies

*   **Case Study 1: Mitigating DDoS Attacks on Local Payment Gateways**: During major festival seasons, payment gateways like eSewa and F1Soft experience traffic surges. To distinguish authentic transactions from malicious botnets launching Distributed Denial of Service (DDoS) attacks, local networks deploy Cloudflare magic transit or localized Web Application Firewalls (WAF) configured with rate-limiting rules.
*   **Case Study 2: Securing Bank API Integrations**: A local commercial bank integrated its core banking database with a third-party wallet. Without proper authentication, an attacker could manipulate API parameters to execute horizontal privilege escalation. The integration was secured by implementing OAuth 2.0 mutual TLS (mTLS), strict token validation, and API rate-limiting.

---

## 4. Engineering Scope & Research Pathways

For Electronics, Computer, and IT Engineering students, network security is a rapidly growing field with high job security.

### Lab Skills to Build
*   **Vulnerability Assessment**: Mastery of tools like Kali Linux, Nmap, Wireshark, Metasploit, Nessus, and Burp Suite.
*   **Network Defense**: Configuring Cisco/Juniper firewall rules, setting up Snort IDS/IPS, and deploying OpenVPN/WireGuard servers.
*   **Security Auditing**: Analyzing system log files (SIEM tools like Splunk, Elastic Stack).

### Recommended Thesis & Research Topics
*   **IDS Using Machine Learning**: Developing an anomaly-based intrusion detection system using lightweight Random Forest or CNN architectures to detect network intrusion signatures in local ISP networks.
*   **Secure IoT Gateway Architecture**: Designing a secure hardware gateway using ESP32 with hardware-accelerated encryption to prevent man-in-the-middle (MitM) attacks on smart home networks in Nepal.
*   **Performance of Post-Quantum Cryptography in Embedded Devices**: Researching the overhead of post-quantum encryption algorithms on low-power microcontrollers used in local remote terminal units (RTUs).
