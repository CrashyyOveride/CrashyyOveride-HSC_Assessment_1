<!-- This is my final all-in-one document where I will combine all the sections from my other files so I can export it as a Word doc or PDF for Google Classroom. -->
<!-- This is my final all-in-one document where I will combine all the sections from my other files so I can export it as a Word doc or PDF for Google Classroom. -->

# NSW Cyclone SafeWatch: Master Project Report

**Student Name:** Tynan Kocet  
**School:** All Saints Catholic College  
**Course:** Year 12 Enterprise Computing (HSC Assessment Task 1)  
**Submission Date:** 1 December 2026  

---

## Section 1: Identifying, Defining & Data Governance

### 1.1 Project Overview
**NSW Cyclone SafeWatch** is an end-to-end weather analytics platform that transforms 62 years of raw Australian Bureau of Meteorology (BOM) cyclone records (350 named storms from 1964 to 2026) into an automated Google Sheets pipeline, a normalised Third Normal Form (3NF) SQLite database, and a live 6-chart interactive web dashboard (**Australian Cyclone Intensity Explorer**). By converting marine knots into kilometres per hour, classifying storms into BOM Categories 1 to 5, and mapping regional landfall patterns, the system lets emergency planners, insurance analysts, and coastal communities filter wind thresholds, explore seasonal risk windows, and simulate climate warming scenarios in seconds.

### 1.2 Problem Statement & Stakeholder Needs
When I looked into how severe weather is tracked across Australia, I realised that although the Bureau of Meteorology has over 60 years of cyclone records from 1964 to 2026, the raw files contain tens of thousands of unformatted 6-hourly rows measured in marine knots and UTC timestamps that are almost impossible for everyday people, analysts, or emergency planners to read quickly. Because of that, it is hard to clearly separate extreme Category 4 and 5 wind landfalls in Western Australia and Queensland from the decaying East Coast Lows that actually impact New South Wales.

I designed **NSW Cyclone SafeWatch** to meet the needs of four core stakeholder groups:
* **NSW SES Emergency Planners:** Need fast regional and seasonal filtering to prioritise flood and storm-surge preparation rather than extreme Category 5 wind-code upgrades.
* **Local Coastal Councils:** Need historical landfall benchmarking across jurisdictions to guide coastal infrastructure and drainage planning.
* **Insurance Companies & Underwriters:** Need accurate regional wind intensity distributions and `+10%` warming-scenario models to price coastal property risk accurately.
* **Coastal Residents & Educators:** Need a clear, interactive visual dashboard with plain-English BOM Category 1 to 5 explanations instead of raw meteorological spreadsheets.

### 1.3 Functional & Non-Functional Requirements
* **Unit Standardisation:** Accurately convert raw sustained wind speeds from marine knots to kilometres per hour (`knots * 1.852`).
* **Automated Classification:** Assign every cyclone to official Australian Bureau of Meteorology Categories 1 to 5 based on peak sustained wind speed.
* **Normalised Relational Storage:** Store 350 named cyclones in a 3NF SQLite database (`NSW_Cyclones.db`) across four linked tables with zero duplicate category or region text.
* **Interactive Telemetry Dashboard:** Provide real-time filtering via a wind threshold slider (`100 to 260 km/h`), BOM Category pills, regional scenarios, card expand toggles, and **Spotlight** focus mode.
* **Data Integrity & Security:** Protect source files with cloud access controls, maintain full GitHub version history, and ensure zero Personal Identifiable Information (PII) is stored.

### 1.4 Data Acquisition & Cleaning (The Knots vs. m/s Fix)
To build **NSW Cyclone SafeWatch**, I sourced the official Australian Bureau of Meteorology (BOM) Best Track historical dataset covering tropical cyclones from 1964 to 2026. When I started cleaning the raw dataset in Google Sheets, I caught a major unit issue where wind speeds were recorded in marine knots (and mixed with metres per second in early documentation) instead of kilometres per hour, which meant my initial Category 1 to 5 classifications were off until I standardised everything using `=B2*1.852`. Alongside fixing the wind speed conversion, I filtered out `UNNAMED` disturbances, removed blank early-1960s rows missing barometric pressure or wind readings, and formatted timestamps consistently so every storm in my final 350-cyclone dataset was clean and accurate. *(Note: For larger automated pipelines, this ETL stage could also be scripted using Python `pandas` or Excel Power Query.)*

### 1.5 Data Dictionary

## Table 1: `tbl_Categories` (Australian BOM Cyclone Severity Lookup Table)

| Field Name | Data Type | Format | Field Size | Constraints | Description | Example |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Category_Level` | `integer` | `N` | 1 | **PK**, `NOT NULL`, Unique, Range: `1`–`5` | Official Australian Bureau of Meteorology (BOM) cyclone severity level | `5` |
| `Category_Label` | `text` | `Title Case` | 25 | `NOT NULL`, Unique | Descriptive classification label for the cyclone category | `Category 5 (Severe)` |
| `Min_Wind_kmh` | `integer` | `NNN` | 3 | `NOT NULL`, `>= 63` | Minimum 10-minute sustained wind speed threshold (km/h) | `200` |
| `Max_Wind_kmh` | `integer` | `NNN` | 3 | `NOT NULL`, `> Min_Wind_kmh` | Maximum 10-minute sustained wind speed threshold (km/h) | `350` |
| `Damage_Description` | `text` | `Sentence` | 150 | `NOT NULL` | Summary of expected structural, environmental, and infrastructure impact | `Extremely dangerous with widespread destruction` |

---

## Table 2: `tbl_Regions` (Australian Monitoring Basin & Emergency Response Lookup Table)

| Field Name | Data Type | Format | Field Size | Constraints | Description | Example |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Region_ID` | `text` | `XXX-NN` | 10 | **PK**, `NOT NULL`, Unique | Unique text identifier for each Australian coastal/oceanic monitoring region | `REG-01` |
| `State_or_Zone` | `text` | `Title Case` | 40 | `NOT NULL` | Name of the Australian state, territory, or coastal monitoring zone | `Western Australia (Pilbara)` |
| `Coastal_Exposure` | `text` | `Title Case` | 20 | `NOT NULL` | Qualitative risk rating of cyclone landfall exposure for the region | `Very High` |
| `Major_Population_Centres` | `text` | `Comma-Separated` | 100 | `NOT NULL` | Key coastal cities and towns located within the monitoring region | `Port Hedland, Karratha, Broome` |
| `Lead_Emergency_Agency` | `text` | `Title Case` | 60 | `NOT NULL` | Primary state or territory emergency response agency responsible for the region | `DFES Western Australia` |

---

## Table 3: `tbl_Cyclones` (Storm-Level Header & Regional Link Table)

| Field Name | Data Type | Format | Field Size | Constraints | Description | Example |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `DISTURBANCE_ID` | `text` | `AUYYYYYY_NNU` | 15 | **PK**, `NOT NULL`, Unique | Official BOM unique identifier representing a single tropical cyclone event | `AU200506_22U` |
| `Region_ID` | `text` | `XXX-NN` | 10 | **FK** → `tbl_Regions(Region_ID)`, `NOT NULL` | Foreign key linking the cyclone event to its primary Australian monitoring region | `REG-02` |

---

## Table 4: `tbl_Observations` (Core 6-Hourly Cyclone Tracking & Meteorological Records)

| Field Name | Data Type | Format | Field Size | Constraints | Description | Example |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Obs_ID` | `integer` | `NNNNNN` | 6 | **PK**, `NOT NULL`, Auto-Increment | Unique auto-incrementing primary key for each 6-hourly storm observation | `10452` |
| `DISTURBANCE_ID` | `text` | `AUYYYYYY_NNU` | 15 | **FK** → `tbl_Cyclones(DISTURBANCE_ID)`, `NOT NULL` | Foreign key grouping individual 6-hourly observations under one cyclone event | `AU200506_22U` |
| `TM` | `text` | `YYYY-MM-DD HH:MM` | 16 | `NOT NULL` | UTC timestamp recording the exact date and time of the meteorological observation | `2006-04-24 06:00` |
| `TYPE` | `text` | `CODE` | 10 | `NOT NULL` | Classification code indicating storm system stage (e.g., Tropical Cyclone, Low) | `TC` |
| `DATA_SRC` | `text` | `CODE` | 15 | `NOT NULL` | Source agency or satellite/radar network that recorded the observation | `BOM` |
| `SURFACE_CODE` | `text` | `CODE` | 10 | `NOT NULL` | Indicator specifying whether the cyclone centre was over ocean or land | `SEA` |
| `CYC_TYPE` | `text` | `NN` | 5 | `NOT NULL` | Numeric/text storm intensity classification code recorded in raw BOM logs | `40` |
| `LAT` | `real` | `-NN.NN` | 6 | Range: `-45.0` to `0.0` | Latitude coordinate of the cyclone eye in decimal degrees (Southern Hemisphere) | `-12.88` |
| `LON` | `real` | `NNN.NN` | 6 | Range: `75.0` to `170.0` | Longitude coordinate of the cyclone eye in decimal degrees (Eastern Hemisphere) | `139.04` |
| `CENTRAL_PRES` | `real` | `NNNN.N` | 6 | Range: `880.0` to `1020.0` | Minimum central atmospheric pressure measured in hectopascals (hPa) | `916.0` |
| `MAX_WIND_SPD_MS` | `real` | `NN.N` | 4 | Range: `0.0` to `100.0` | Maximum 10-minute sustained wind speed in metres per second (m/s) | `69.5` |
| `WIND_SPEED_KMH` | `real` | `NNN.N` | 5 | `NOT NULL`, Range: `0.1` to `350.0` | Standardized maximum sustained wind speed in kilometres per hour (`m/s × 3.6`) | `250.2` |
| `CATEGORY_LEVEL` | `integer` | `N` | 1 | **FK** → `tbl_Categories(Category_Level)`, Range: `1`–`5` | Foreign key linking the observation wind speed to its official BOM severity category | `5` |


### 1.6 Cloud Storage, Security & Ethics
* **Cloud Access & Encryption:** To keep the data safe and well managed, I stored the raw >25 MB CSV on **Google Drive** using Role-Based Access Control (RBAC) and TLS encryption so only authorised editors can modify the original source files.
* **Version Control & Backups:** All cleaned datasets, SQL schemas, Apps Script macros, and dashboard code are hosted on **GitHub** (`README.md`, `NSW_Cyclones.sql`, `index.html`) with full commit history to prevent accidental data loss.
* **Privacy & Ethics:** From an ethical and privacy standpoint, the dataset only tracks public meteorological coordinates, wind speeds, and barometric pressure readings with zero Personal Identifiable Information (PII), meaning there are no privacy risks to individuals while giving full attribution to the Australian Bureau of Meteorology.

---

## Section 2: Analysis, Implementation, Testing & Evaluation

### 2.1 Spreadsheet Modelling & Automation (`Spreadsheet_Macros.gs`)
In Google Sheets, I built an automated analytical workbook to process the 350 historical storms:
* **Formulas & Lookups:** Used `=B2*1.852` to convert knots to km/h and nested `IF` and `VLOOKUP` functions to classify storms into BOM Categories 1 to 5 (`63 to 250.2 km/h`).
* **Conditional Formatting & Pivot Tables:** Applied Conditional Formatting rules to highlight severe Category 4 and 5 wind spikes (`>= 160 km/h`) in red, and built Pivot Tables summarising storm frequency across decades, months, and BOM severity categories.
* **Google Apps Script Macro:** Created `Spreadsheet_Macros.gs` to automate sorting storms by peak wind speed, styling headers, and applying category validation rules across new records.

### 2.2 3NF Relational Database (`NSW_Cyclones.db` & `NSW_Cyclones.sql`)
After cleaning my dataset in Google Sheets, I migrated all 350 cyclones into a **Third Normal Form (3NF) SQLite relational database (`NSW_Cyclones.db`)** so the data would be fast to query and completely free of duplicate text. Instead of keeping everything in one flat table, I split the schema into four linked tables connected by primary and foreign keys:
1. **`tbl_Categories`**: Stores BOM Category IDs (`1` to `5`), wind speed thresholds (`km/h`), and structural damage descriptions.
2. **`tbl_Regions`**: Stores Australian coastal basins (`WA`, `QLD`, `NT`, `NSW`) and geographic descriptions.
3. **`tbl_Cyclones`**: Stores unique storm records (`Disturbance_ID`, `Cyclone_Name`, `Season_Year`, `Season_Month`, `Region_ID`).
4. **`tbl_Observations`**: Stores peak meteorological readings (`Observation_ID`, `Disturbance_ID`, `Category_ID`, `Max_Wind_Kmh`, `Min_Pressure_hPa`, `Latitude`, `Longitude`).

Using DB Browser for SQLite, I executed 10 SQL queries (`NSW_Cyclones.sql`) using multi-table `JOIN`s, `GROUP BY` aggregations, logical operators (`AND`, `OR`, `NOT`, `LIKE`), and `ORDER BY` sorting to isolate extreme Category 4 and 5 landfalls, alongside user-friendly Forms and Reports.

### 2.3 Interactive Dashboard & Key Statistical Findings
When I built the **Australian Cyclone Intensity Explorer** (`index.html`) deployed on GitHub Pages, I combined a dark-mode interactive control toolbar at the top with six embedded Datawrapper visualisations below. Users can adjust the wind threshold slider (`100 to 260 km/h`), filter by BOM Category (`Cat 3+`, `Cat 4/5`, `Cat 5`), switch regional scenarios, expand any card full-width, or toggle **Spotlight** mode to dim unrelated charts and highlight matching risks.

* **Peak Wind Speed Timeline (1964 to 2025):** Most Australian cyclones sit between `90 km/h` and `160 km/h`, but extreme Category 5 outliers (`>= 200 km/h`) appear across every decade, peaking at **250.2 km/h** during Cyclones Monica (2005) and Marcus (2017) with central pressures below **940 hPa**.
* **Spatial Landfall & Basin Map:** Severe Category 4 and 5 storms cluster tightly along Western Australia's Pilbara and Kimberley coasts and Far North Queensland, whereas systems travelling south toward New South Wales weaken into decaying East Coast Lows.
* **Decadal Storm Frequency (1964 to 2026):** Recorded storm counts peaked in the **1970s (114 storms)** and **1980s (98 storms)** before moderating to **58 storms in the 2010s** and **42 so far in the 2020s**.
* **BOM Severity Breakdown (Categories 1 to 5):** Category 1 and 2 storms make up **54.6%** of all recorded cyclones, while Category 4 (**13.4%**) and Category 5 (**8.0%, 28 storms**) represent the most destructive tail.
* **Regional Coastal Exposure:** Western Australia recorded **148 total cyclones and 42 severe Category 4 and 5 storms**, and Queensland recorded **118 total and 24 severe**, whereas New South Wales recorded **22 tropical systems and 0 direct Category 4 or 5 wind landfalls**. This proves NSW emergency planners and insurance underwriters should prioritise flood and storm-surge defence over extreme Category 5 wind codes.
* **Monthly Peak Risk Window (November to April):** Coastal risk peaks sharply between **January (92 storms)**, **February (96 storms, 24 severe)**, and **March (68 storms)**.
* **Climate Warming Simulation (`+10%` Wind Shift):** Modelling a `+10%` wind-speed increase demonstrates how borderline Category 4 cyclones (`185 to 194.4 km/h`) cross the `200 km/h` threshold into Category 5.

### 2.4 System Test Log

| Test ID | Component | Test Case & Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **T-01** | **Google Sheets ETL** | Wind conversion formula `=B2*1.852` and BOM Category logic tested on Cyclone Monica (`135 knots`). | Converts to `250.2 km/h` and auto-tags as **Category 5** (`>= 200 km/h`). | Returned `250.2 km/h`, flagged as **Cat 5**, and highlighted red via Conditional Formatting. | **PASS** |
| **T-02** | **3NF SQLite Database (`NSW_Cyclones.db`)** | Multi-table `JOIN` and `WHERE` query filtering Category 5 storms with central eye pressure `< 940 hPa` ordered by peak wind speed. | Returns only extreme Cat 5 systems (such as Monica, Marcus, Orson, and Ilsa) with zero duplicate rows. | Returned exact 28 Category 5 storms in milliseconds with clean 3NF foreign-key joins. | **PASS** |
| **T-03** | **Web Dashboard UI & Spotlight** | Set Wind Threshold slider to `200 km/h`, selected **Cat 5** pill filter, and enabled **Spotlight** mode. | Live KPI strip updates to `28 Matching Cyclones` (`250.2 km/h` peak) and Spotlight highlights severe-risk charts. | KPI counters animated smoothly to `28`, Spotlight highlighted matching cards, and chart expand/scrollbars worked cleanly. | **PASS** |
| **T-04** | **Data Validation Edge Case** | Tested uncleaned `UNNAMED` and missing wind rows from early 1960s BOM logs before ETL cleanup. | Blank or unverified rows are excluded from averages so Category thresholds are not skewed. | Filtering out null and unnamed entries prevented `0 km/h` outliers from distorting decade averages. | **PASS** |

### 2.5 Personal Reflection, Peer Feedback & Recommendations
* **System Integration Reflection:** Building **NSW Cyclone SafeWatch** across Google Sheets, SQLite, and a custom HTML/Datawrapper web app showed me why real enterprise systems separate data cleaning, relational storage, and interactive presentation. Cleaning the data first in Google Sheets made unit errors easy to spot, moving into a 3NF SQLite database eliminated duplication, and connecting the insights to a live web app made 60 years of data easy for anyone to explore.
* **Peer Testing & Improvements:** I asked a classmate to test my live dashboard without giving them any instructions first. They liked the dark-mode visual hierarchy, animated KPI counters, Spotlight mode, and Datawrapper hover tooltips, and pointed out that my top two chart card headers (*Spatial Landfall & Basin Map* and *Peak Wind Speed Timeline*) were accidentally swapped. Based on their feedback, I swapped those headers back and renamed all six chart cards clearly.
* **Dataset Limitations & Future Recommendations:** Pre-satellite records (1964 to 1978) rely on sparser offshore ship logs, and averaged central coordinates simplify full curved landfall paths. For future updates, I recommend connecting the database directly to live Bureau of Meteorology XML feeds for real-time storm tracking, automating CSV-to-SQLite ingestion with a Python `pandas` script, and adding detailed rainfall and flood-gauge layers to support NSW SES, local councils, and insurance underwriters.
