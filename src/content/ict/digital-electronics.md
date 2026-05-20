# Digital Electronics

## 1. Technical Foundation & Architecture

Digital Electronics deals with the processing of signals representing discrete states, typically binary (0 and 1). Circuits are analyzed using Boolean algebra and structured into combinational and sequential logic.

### Boolean Algebra & Minimization
*   **De Morgan's Laws**: Convert logical operations into equivalent forms:
    ```
    (A * B)' = A' + B'
    (A + B)' = A' * B'
    ```
*   **Karnaugh Maps (K-Maps)**: Used to simplify Boolean equations visually. By grouping adjacent 1s in a grid representing minterms, designers identify and eliminate redundant variables to optimize gate counts.

### Sequential Logic & Timing
Unlike combinational logic (whose outputs depend only on current inputs), sequential logic maintains state using memory elements.
*   **Flip-Flops (D, JK, T)**: Basic memory elements triggered by clock edges.
*   **Finite State Machines (FSM)**:
    *   *Mealy Machine*: Outputs depend on both the current state and current inputs.
    *   *Moore Machine*: Outputs depend solely on the current state.
*   **Timing Constraints**: Crucial in high-speed circuits:
    *   *Setup Time (t_setup)*: Minimum time inputs must be stable before the clock edge.
    *   *Hold Time (t_hold)*: Minimum time inputs must remain stable after the clock edge.
    Violation of these leads to **metastability** (unpredictable logic states).

---

## 2. Scenario in Nepal

In Nepal, Digital Electronics is a core subject in Electrical, Electronics, Computer, and Biomedical Engineering curricula.

### Educational & Prototyping Context
*   **Lab Work**: Students design and test circuits using breadboards and IC trainer kits. Common components include legacy 7400 series Transistor-Transistor Logic (TTL) chips (e.g., 7408 AND, 7432 OR).
*   **Hardware Prototyping**: Sourcing development boards like Arduino (based on ATmega328P) and ESP32 from local retail outlets in Kathmandu (Mahabouddha, Putalisadak) is common.
*   **Fabrication Constraints**: Nepal has no facilities for semiconductor fabrication or VLSI production. Designs remain as software simulations (in Verilog/VHDL) or are programmed onto imported Field Programmable Gate Arrays (FPGAs).

---

## 3. Real-Life Examples & Case Studies

*   **Case Study 1: Traffic Light Controller FSM**: In an engineering lab, students built a digital traffic controller for a busy Kathmandu intersection (like Baneshwor). They designed a Moore FSM with states representing Green-Yellow-Red sequences. Using JK flip-flops and combinational logic gates, they constructed a hardware controller that cycles states based on a 1 Hz clock generator circuit.
*   **Case Study 2: Digital Clock using Cascade Counters**: A student project constructed a digital clock. They cascaded 7490 decade counters configured to reset at modulo-10 and modulo-6 to count seconds, minutes, and hours, driving seven-segment displays via 7447 decoder chips.

---

## 4. Engineering Scope & Research Pathways

For Electronics and Computer engineering students, digital logic design is a gateway to hardware architecture and embedded systems design.

### Lab Skills to Build
*   **HDL Development**: Writing and simulating code in Verilog or VHDL.
*   **FPGA Programming**: Compiling designs using Xilinx Vivado or Intel Quartus and flashing them to development boards (e.g., Basys 3).
*   **Simulation Tools**: Simulating gate delays and timing parameters in ModelSim or Proteus.

### Recommended Thesis & Research Topics
*   **FPGA Implementation of Devanagari OCR Acceleration**: Designing custom hardware accelerators on an FPGA to process Devanagari character templates in parallel.
*   **RISC-V Soft Core Processor Customization**: Building a minimal 32-bit RISC-V processor core on an FPGA and benchmarking its power usage against standard microcontrollers.
*   **Optimizing FSM Logic for Water Pump Controllers**: Designing a low-power digital controller to automate reservoir switching based on water level sensor inputs.
