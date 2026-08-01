# Chapter 13: Enterprise Systems, Digital Architecture, and Supply Chain Management

## 13.1 The Engineering of Information  -  Why ERP in a Paint Company

A paint manufacturing plant is, at its core, a chemical engineering operation.

![Figure 13.1: Oracle OPM MRP Generation Architecture](./assets/fig_13_1_oracle.png)
## 13.2 The ERP Backbone  -  Oracle at Berger Paints

### 13.2.1 Oracle Cloud Infrastructure (OCI) Migration

Berger Paints' core enterprise resource planning (ERP) and database platform runs on **Oracle technology**.

**Why Oracle Exadata and not SAP HANA or another ERP?**
- **In-memory columnar processing** for analytical queries (demand forecasting, production planning) that would be prohibitively slow on conventional database hardware
![Figure 13.2: Network Lead Time Optimisation (o9 Solutions)](./assets/fig_13_2_leadtime.png)
- **Smart scan technology** that offloads query processing to storage cells, reducing data transfer between storage and CPU
- **Intelligent storage software** that integrates compression, encryption, and backup without performance penalty
**Modules in use at Berger/Oracle:**
| Module | Full Name | Use at Rishra |
|---|---|---|
| OPM | Oracle Process Manufacturing | Batch recipe management, production scheduling, material consumption tracking |
| WMS | Warehouse Management System | Inventory tracking (raw materials, WIP, finished goods), RF scanning |
| QM | Quality Management | Specification management, incoming inspection results, COA upload |
| FICO | Financial Consolidation | Cost of production, variance analysis, budget tracking |
| CRM | Customer Relationship Management | Dealer order management, credit control |
| SCM | Supply Chain Management | Purchase orders, supplier management, contract management |
### 13.2.2 How Oracle OPM Works at the Plant Level

When a production order is raised for a batch of, say, 5,000 litres of Berger Silk Emulsion (White), the Oracle OPM module:.

1. **Retrieves the Bill of Materials (BOM):** The approved formulation for Berger Silk Emulsion (White) in 5,000L batch size, specifying exact quantities of every component (TiO₂ grade X: 650 kg, CaCO₃: 820 kg, Styrene-acrylic latex: 2,100 kg, etc.)
2. **Generates a Material Requirement Planning (MRP) check:** Confirms that the required quantities of all components are available in the Rishra warehouse. If any component is short, a purchase requisition is automatically generated to the procurement team.
## 13.3 o9 Solutions  -  The AI-Powered Supply Chain Brain

### 13.3.1 What o9 Solutions Does

In 2022, Berger Paints India Limited implemented **o9 Solutions**, a Silicon Valley-based integrated business planning (IBP) platform, to replace its legacy demand forecasting and supply planning systems.

**The problem o9 solved at Berger:**
1. **Temporal lag:** Excel-based forecasting typically looked at the past 3–6 months of sales history. It missed seasonal patterns, regional trends, and the effect of promotional campaigns on demand.
2. **Silo planning:** Each function (Sales, Manufacturing, Procurement) created its own plan independently, which were often inconsistent. The sales team might forecast 10,000 litres of an exterior paint for a region in June (monsoon season), while the production team planned to manufacture 6,000 litres and the procurement team had only ordered enough TiO₂ for 7,500 litres.
3. **Responsiveness:** When a large construction project created unexpected demand in a region, the Excel-based system couldn't respond faster than the next weekly planning cycle.
### 13.3.2 o9 Results  -  Quantified Performance

The o9 implementation at Berger Paints produced the following documented improvements (based on Berger Paints investor communications and o9 case study data, 2022–2024):.

| KPI | Before o9 | After o9 | Improvement |
|---|---|---|---|
| Demand Forecast Accuracy (FA) | ~76% | ~87% | +11 percentage points |
| Customer Service Level (CSL) | ~97% | ~99.5% | +2.5 percentage points |
| Stock-out Rate | Baseline | –60% reduction | Significant |
| Inventory Loss | Baseline | –53% reduction | Significant |
| Planning Process Automation | Manual (Excel) | 70–90% automated | Drastic reduction in manual effort |
| S&OP Cycle Time | Weekly (3–4 days) | Near real-time (hours) | Major |
**Forecast Accuracy improvement from 76% to 87%** means that in a given planning period, o9's forecast is wrong by less than 13% (in volume) versus Excel's 24% error. In a paint plant producing 24,000 MT/month, a 11-point accuracy improvement translates to approximately 2,640 MT per month of reduced inventory safety stock requirement  -  a significant working capital benefit.
### 13.3.3 The o9 Planning Engine  -  Technical Architecture

The o9 platform operates on a **tensor graph model**  -  a mathematical representation of the entire supply chain as a multi-dimensional network where every entity (product, plant, warehouse, customer, supplier, market) and every relationship between entities is a node or edge in the graph.

**Machine learning models in o9's demand forecasting:**
1. **ARIMA (AutoRegressive Integrated Moving Average):** Captures time-series patterns in historical sales data  -  useful for products with stable, predictable demand
2. **Prophet (Facebook/Meta's time-series model):** Handles seasonality (monsoon effect on exterior paints, Durga Puja effect on interior paints) and holidays explicitly
3. **XGBoost (Gradient Boosted Trees):** Incorporates external regressors  -  weather forecasts, construction activity indices, competitive pricing, raw material cost trends  -  that affect demand but are not visible in historical sales data alone
4. **Ensemble methods:** The final forecast is a weighted combination of all models, with weights dynamically updated based on recent forecast accuracy
**Why o9 and not building a custom Python ML model?**
- **Integration:** o9 has pre-built connectors to Oracle, SAP, Salesforce, and other enterprise systems. A custom model would require significant integration engineering.
- **User interface:** Business planners are not data scientists. o9 provides an Excel-like planning interface that planners can use without coding knowledge.
- **Governance:** o9 provides audit trails, version control, and scenario management that a custom model lacks.
- **Maintenance:** A custom ML model requires data scientists to maintain and retrain it. o9 is maintained by the vendor.
## 13.4 Manufacturing Execution System (MES)  -  Connecting the Factory Floor

### 13.4.1 The Gap Between ERP and the Shop Floor

ERP systems like Oracle OPM manage the **plan**  -  what should be produced, with what materials, at what cost.

- The ERP says "Batch 2024-001 should reach 230°C by time T1." The ERP does not directly read the reactor temperature sensor.
- The ERP says "Add 650 kg of TiO₂ at step 3." The ERP does not control the weighing system that dispenses the TiO₂.
- Receives production orders from ERP
- Sequences the production steps
- Instructs operators via electronic work instructions or touchscreens
- Collects real-time data from sensors, PLCs, and DCS
- Records the actual process as it happened (Electronic Batch Record, EBR)
- Reports actual production completion back to ERP
### 13.4.2 DCS and SCADA  -  Real-Time Process Control at Rishra

The lower level of the plant automation hierarchy is the **Distributed Control System (DCS)** and **SCADA (Supervisory Control and Data Acquisition)** system.

**DCS architecture at Rishra:**
1. **Field Instruments:** Temperature sensors (thermocouples, RTDs), pressure transmitters, flow meters, level sensors installed directly on equipment
2. **I/O Cards:** Convert analogue signals from instruments to digital values
3. **Controller nodes:** Execute the PID control algorithms (TIC, FIC, pHIC) every 0.1–1 second
4. **Operations console (HMI):** Colour graphic displays showing the P&ID-like mimic of the plant, current values of all key parameters, and trend displays
5. **Engineering workstation:** For configuration, control loop tuning, alarm management
**Why DCS and not standalone PLC panels?**
**SCADA vs DCS:**
## 13.5 Laboratory Information Management System (LIMS)

### 13.5.1 Why LIMS Is Necessary in a Paint QC Laboratory

The Rishra QC laboratory processes approximately 80–120 test samples per day across incoming materials, in-process samples, and finished goods.

- Paper-based results that can be lost, misread, or tampered with
- Inconsistent recording formats between different analysts
- No systematic link between the batch production record and the test results
- No automatic alerting when a result exceeds specification
- No trending capability to detect gradual process drift before it reaches OOS
1. **Electronic Sample Registration:** When a batch is completed, the production system automatically generates a QC inspection order in the LIMS. The analyst receives it on the LIMS terminal without any manual paperwork.
2. **Method-Driven Data Entry:** The LIMS presents the required tests for each sample type and provides structured data entry fields. The analyst cannot "forget" to run a test  -  it remains open in the LIMS until completed.
3. **Automatic Specification Checking:** Results are compared to the stored specification immediately on entry. OOS results are highlighted in red and an automatic notification is sent to the QC Manager.
4. **Certificate of Analysis (COA) Generation:** For approved batches, the LIMS automatically generates the COA document in the standard format for despatch documentation.
5. **Instrument Integration:** For spectrophotometers and Krebs-Stormer viscometers with digital outputs, the LIMS receives instrument readings directly via USB or network connection, eliminating transcription errors.
## 13.6 HPE Aruba EdgeConnect SD-WAN  -  Secure Multi-Site Connectivity

Berger Paints operates 25+ manufacturing and warehousing sites across India plus regional sales offices in 160+ locations.

**What SD-WAN does:**
- Oracle ERP traffic (mission-critical, low tolerance for latency) → MPLS priority path
- Video conferencing → Broadband with QoS prioritisation
- Backup file transfers → LTE or broadband background path
**Results from Berger's Aruba EdgeConnect deployment:**
- Secure connectivity for 160 branches
- Zero-trust network architecture (each location authenticates before receiving network access)
- 40–60% reduction in WAN cost compared to pure MPLS
- Built-in path redundancy: if the MPLS path fails, traffic automatically shifts to broadband in < 2 seconds
## 13.7 The Integrated Supply Chain  -  End to End

### 13.7.1 Demand-to-Deliver: The Complete Flow

The complete digital thread connecting a customer's colour choice to the production and delivery of paint:.

**Step 1: Demand Signal Generation**
A dealer in Agartala receives an order for 200 litres of Berger WeatherCoat Smooth in "Morning Dove" colour for a housing project. The order is entered into the dealer's Order Management System (OMS), which transmits it via the Berger dealer portal to the Oracle CRM system.

**Step 2: Demand Aggregation and Forecasting (o9)**
o9 ingests this order along with thousands of others across all dealers. The ML demand forecasting model, running on the current product-location demand history, weather forecast (relevant for exterior paints), and regional construction activity index, updates its 3-month demand forecast for WeatherCoat Smooth in Agartala region.

**Step 3: Production Planning (Oracle OPM)**
The updated production plan from o9 is transmitted to Oracle OPM, which schedules the batch production for Rishra (or the nearest appropriate plant). OPM runs MRP against current inventory and generates purchase requisitions for any shortfall in raw materials.

**Step 4: Procurement (Oracle SCM)**
The purchase requisition is converted to a Purchase Order by the procurement team, transmitted to the approved supplier via the Oracle Supplier Portal. The supplier confirms, and the material is delivered within the lead time.

**Step 5: Production (DCS, MES, Oracle OPM)**
The batch is manufactured per the Electronic Batch Record (EBR) in MES. All process parameters are logged.

**Step 6: Quality Release (LIMS + Oracle QM)**
All test results are completed in LIMS. Oracle QM releases the batch to finished goods inventory.

**Step 7: Despatch (Oracle WMS + LIMS COA)**
Oracle WMS directs the warehouse to pick the finished goods and load them onto the delivery truck. The LIMS generates the COA document for transport.

**Step 8: Tinting at Point-of-Sale**
The distributor delivers the White base paint to the dealer. The dealer's Berger Tinting Machine dispenses the "Morning Dove" recipe into the white base.

## 13.5 Process Diagrams

![Figure 13.3: Enterprise Digital Architecture](./assets/supply_chain_architecture_v2.png)