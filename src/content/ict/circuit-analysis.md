# Circuit Analysis

## 1. Technical Foundation & Architecture

Circuit Analysis is the study of finding the voltages across, and the currents through, every component in an electrical network. It forms the mathematical foundation of all electrical and electronic engineering disciplines.

### Fundamental Laws
*   **Ohm's Law**: Relates voltage (V), current (I), and resistance (R):
    ```
    V = I * R
    ```
*   **Kirchhoff's Current Law (KCL)**: The algebraic sum of currents entering a node is zero:
    ```
    ∑ I_in = ∑ I_out
    ```
*   **Kirchhoff's Voltage Law (KVL)**: The algebraic sum of electrical potential differences around any closed loop is zero:
    ```
    ∑ V_drop = 0
    ```

### Network Theorems
For complex circuits, analysis is simplified using structured theorems:
*   **Nodal & Mesh Analysis**: Matrix methods utilizing KCL and KVL to solve large systems of linear circuit equations.
*   **Thevenin's Theorem**: States that any linear electrical network containing voltage sources and resistances can be simplified to an equivalent circuit with a single voltage source (V_th) in series with a single resistor (R_th).
*   **Norton's Theorem**: Simplifies a circuit to a single current source (I_no) in parallel with a single resistor (R_no).

### AC Analysis & Transient Response
*   **Impedance (Z)**: Extends resistance to AC circuits by incorporating phase shifts from capacitors (C) and inductors (L):
    ```
    Z = R + jX
    ```
    where j is the imaginary unit and X is reactance.
*   **Transient Analysis**: Solving differential equations (or utilizing Laplace transforms) to find the behavior of circuits containing L and C when switching states (e.g., charge and discharge cycles).

---

## 2. Scenario in Nepal

In Nepal, Circuit Analysis is a foundational engineering course across all engineering colleges affiliated with Tribhuvan University (IOE), Kathmandu University (KU), and Pokhara University.

### Local Application Contexts
*   **Power Transmission Design**: The Nepal Electricity Authority (NEA) utilizes circuit analysis models to calculate voltage drops across high-voltage distribution links routing electricity from remote mountain hydro plants to city consumption centers.
*   **Alternative Energy Systems**: Designing solar inverter systems and micro-hydro control panels requires detailed analysis of battery charging networks, filter impedances, and load requirements.
*   **Academic Labs**: Students perform experiments using DC power supplies, oscilloscopes, and function generators to verify KVL, KCL, and Thevenin equivalent values in laboratory classes.

---

## 3. Real-Life Examples & Case Studies

*   **Case Study 1: Solar Array Charger Circuit Design**: A local engineering firm was building off-grid solar kits for rural schools. They modeled the battery charger circuit. Using mesh analysis, they calculated the currents through the blocking diode and charging regulator under varying solar panel voltage states to prevent battery overcharging.
*   **Case Study 2: Harmonic Filtering in Micro-Hydro Generators**: A micro-hydro project suffered from high-frequency noise that damaged sensitive home electronics. Engineers modeled the generator output using AC circuit analysis. They designed a passive low-pass LC filter network with impedance values calculated to pass the 50 Hz fundamental power frequency while shorting high-frequency harmonics to ground.

---

## 4. Engineering Scope & Research Pathways

Mastering circuit analysis enables students to model and design systems in power, electronics, and control systems.

### Lab Skills to Build
*   **Simulation Software**: Simulating circuits in LTspice, Proteus, NI Multisim, or MATLAB Simulink to verify theoretical calculations.
*   **Hardware Diagnostics**: Measuring node voltages, branch currents, and phase angles using digital multimeters and oscilloscopes.
*   **Filter Calibration**: Building and testing active and passive filtering networks.

### Recommended Thesis & Research Topics
*   **Modeling Transmission Grid Loss in Nepal**: Using node analysis matrices to model the voltage drop and power loss across Nepal's national grid lines under peak load times.
*   **Designing an Active Power Filter for Industrial Grids**: Modeling and building a closed-loop active filter circuit to mitigate current harmonics in local factories.
*   **Optimizing Battery Equivalent Circuit Models for Electric Vehicles**: Modeling the transient resistance-capacitance (RC) discharge curves of lithium-ion batteries under temperature fluctuations typical of Nepali highways.
