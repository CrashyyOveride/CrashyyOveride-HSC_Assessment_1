# Relational Database Data Dictionary (`NSW_Cyclones.db`)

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
