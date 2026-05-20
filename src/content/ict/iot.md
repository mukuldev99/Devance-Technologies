# Internet of Things (IoT)

## 1. Technical Foundation & Architecture

The Internet of Things (IoT) describes a network of physical objects embedded with sensors, software, and communication technologies that connect and exchange data with other devices and cloud systems.

### IoT System Architecture
IoT systems are divided into four main layers:
1.  **Perception Layer**: Hardware sensors (temperature, pressure, GPS) and actuators that gather data and interact with the environment.
2.  **Network Layer**: Transmission technologies that route sensor data (WiFi, Cellular 4G/5G, Zigbee, LoRaWAN, BLE).
3.  **Support Layer**: Middleware platforms that process, store, and run analytics on incoming telemetry streams.
4.  **Application Layer**: Customer-facing dashboards and control portals.

### Messaging & Connectivity Protocols
*   **MQTT (Message Queuing Telemetry Transport)**: A lightweight, publish-subscribe network protocol designed for resource-constrained devices with high latency or limited bandwidth.
*   **LoRaWAN (Long Range Wide Area Network)**: A low-power, long-range wireless protocol designed for battery-operated devices operating over kilometers. Uses Chirp Spread Spectrum (CSS) modulation.

---

## 2. Scenario in Nepal

IoT implementations in Nepal are expanding, driven by the need for remote monitoring in agriculture, disaster warnings, and utility automation.

### Key Deployment Sectors
*   **Smart Grid & Metering**: The Nepal Electricity Authority (NEA) is rolling out smart electricity meters in Kathmandu. These meters transmit usage metrics over GSM networks, eliminating manual billing collection.
*   **Early Landslide & Flood Warnings**: Remote sensing stations deployed along major river basins (e.g., Koshi, Bagmati) and landslide-prone mountain highways use ultrasonic depth sensors to monitor water levels. If levels rise rapidly, telemetry alerts are sent over cellular networks to disaster control centers.
*   **Precision Tea Farming**: Agritech companies install battery-powered soil moisture and temperature arrays in tea plantations (like in Ilam) to optimize watering cycles.

### Technical & Environmental Challenges
*   **Power Availability**: Solar panels and backup batteries are required for off-grid mountain nodes. Dust accumulation and monsoon clouds reduce charging efficiency.
*   **Cellular Coverage Gaps**: Rural valleys lack consistent GPRS/3G/4G coverage, requiring engineers to set up private, multi-hop LoRa mesh networks to relay data to internet-enabled ridge tops.

---

## 3. Real-Life Examples & Case Studies

*   **Case Study 1: River Monitoring Early Warning Station**: Engineers deployed an ESP32-based telemetry node on a suspension bridge over the Melamchi River. The node reads water levels using an ultrasonic sensor and transmits hourly data via MQTT to a central dashboard. When water levels crossed a critical safety threshold, the system automatically sent SMS warnings to downstream community leaders.
*   **Case Study 2: Remote Solar Micro-Hydro telemetry**: A micro-hydro power station in a remote district used IoT to transmit performance metrics. Current and voltage sensor values are parsed by a Raspberry Pi gateway and sent to a central database in Kathmandu, allowing offsite engineers to monitor grid stability and detect generator faults.

---

## 4. Engineering Scope & Research Pathways

For Software, IT, and Electronics engineering students, IoT offers interdisciplinary project opportunities combining hardware, networks, and databases.

### Lab Skills to Build
*   **Firmware Development**: Programming microcontrollers (ESP32, Arduino, STM32) using C++ or MicroPython.
*   **Network Protocols**: Configuring MQTT brokers (Mosquitto) and writing publish/subscribe client scripts.
*   **Data Dashboards**: Building frontends to visualize timeseries data (Grafana, Node-RED, InfluxDB).

### Recommended Thesis & Research Topics
*   **Low-Power Multi-Hop LoRa Mesh for Landslide Monitoring**: Designing a protocol to route soil movement data across remote hills without cellular coverage.
*   **Edge-Computing Anomaly Detection for Hydro Turbines**: Implementing lightweight ML algorithms directly on microcontrollers to flag abnormal motor vibrations.
*   **IoT Smart Agriculture Irrigation System**: Creating a closed-loop automated irrigation system that balances local soil sensors with API weather forecasts to conserve water.
