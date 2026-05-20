# LIS & HIS (Healthcare Information Systems)

## 1. Technical Foundation & Architecture

Healthcare Information Systems manage the acquisition, storage, transmission, and presentation of clinical and administrative data. They are divided into two main categories:
*   **Hospital Information System (HIS)**: Manages patient registration, billing, appointments, and Electronic Health Records (EHR).
*   **Laboratory Information System (LIS)**: Manages laboratory workflows, orders, and results from clinical analyzers.

### Standards for Health Data Exchange
Interoperability is a major challenge in health informatics. Healthcare systems utilize standardized data formats to ensure different applications can exchange patient information securely:

*   **HL7 (Health Level Seven)**: A legacy message standard that uses delimited text strings to transmit clinical data (e.g., ADT messages for patient registration, ORU messages for lab results).
*   **FHIR (Fast Healthcare Interoperability Resources)**: A modern, REST-based API standard. It represents clinical concepts as structured JSON/XML documents called **Resources** (e.g., Patient, Observation, DiagnosticReport):
    ```json
    {
      "resourceType": "Observation",
      "status": "final",
      "category": [ { "coding": [ { "system": "http://terminology.hl7.org/CodeSystem/observation-category", "code": "laboratory" } ] } ],
      "code": { "coding": [ { "system": "http://loinc.org", "code": "29463-7", "display": "Body Weight" } ] },
      "subject": { "reference": "Patient/example" },
      "valueQuantity": { "value": 72.5, "unit": "kg", "system": "http://unitsofmeasure.org", "code": "kg" }
    }
    ```
*   **DICOM (Digital Imaging and Communications in Medicine)**: The standard protocol for transmitting, storing, and viewing medical images (X-rays, MRIs, CT scans) across PACS (Picture Archiving and Communication Systems) networks.

---

## 2. Scenario in Nepal

The digitization of medical records in Nepal is expanding, with major hospitals adopting electronic systems to manage operations.

### Market Landscape & Systems Adoption
*   **Local Software Vendors**: Software companies like **Cogent Health**, **Midas Technologies**, and **Danphe Health** provide HIS/EHR systems for private and public hospitals.
*   **Hospital Implementations**: Major hospitals like **Patan Hospital**, **Grande International Hospital**, and **Dhulikhel Hospital** have digitized patient registration, billing, and lab ordering systems.
*   **National E-Health Strategy**: The Ministry of Health and Population is developing national EHR standards, prioritizing interoperability to enable patient record sharing across different hospitals.

### Local Bottlenecks & Integration Issues
*   **Siloed Implementations**: A patient's records at one hospital (e.g., Bir Hospital) are not accessible at another (e.g., Teaching Hospital), requiring patients to carry printed paper reports.
*   **Lack of Analyzer Interfacing**: Many smaller laboratories still use manual entry. Lab technicians manually copy values from hematology or biochemistry analyzer screens into the HIS system, introducing transcription errors.
*   **Data Hosting & Security**: Many hospitals run local on-premise servers with varying backup procedures, leaving them vulnerable to data loss from server failures or ransomware attacks.

---

## 3. Real-Life Examples & Case Studies

*   **Case Study 1: Interfacing a Hematology Analyzer with LIS**: A busy laboratory had backlogs and transcription errors. Engineers configured an RS232-to-Ethernet serial server connection between a Sysmex Hematology Analyzer and the LIS database. The LIS now reads the analyzer's raw output stream, parses the results, and automatically uploads them to the patient's EHR profile.
*   **Case Study 2: Implementing a DICOM PACS Network**: A hospital radiology department was printing physical X-ray films, which was expensive and slow. Engineers deployed an open-source PACS server (Orthanc DICOM server). X-ray machines now automatically send DICOM images over the local network to the PACS server, allowing doctors to view digital images on their clinic screens.

---

## 4. Engineering Scope & Research Pathways

For Software, IT, and Computer Engineering students, healthcare informatics offers research pathways in database integration, interoperability standards, and system design.

### Lab Skills to Build
*   **Data Standards**: Parsing HL7 v2 messages and constructing FHIR JSON payloads.
*   **Database Design**: Configuring SQL databases with indexing and relationships to handle patient records.
*   **Network Integration**: Interfacing serial (RS232/USB) and TCP/IP devices with software backends.

### Recommended Thesis & Research Topics
*   **Developing a Open-Source FHIR Gateway for Local Hospitals**: Designing a middle-tier API gateway that converts legacy relational database records into FHIR-compliant JSON resources.
*   **Designing an Interoperable Referral Portal**: Creating a secure web platform that allows doctors to share patient records between different hospitals using encrypted DICOM/HL7 messages.
*   **Automated Lab Result Anomaly Detection**: Designing a machine learning algorithm that scans LIS database entries and flags potential anomalies or critical values for immediate verification.
