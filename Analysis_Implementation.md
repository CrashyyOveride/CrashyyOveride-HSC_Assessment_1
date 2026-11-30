# Producing & Implementing: Turning 60 Years of Cyclone Logs into Business Intelligence

## 1. The Story Behind the Data

When I first downloaded the raw Australian Bureau of Meteorology (BOM) Best Track dataset, it was just tens of thousands of messy, 6-hourly weather logs stretching from 1964 to 2026. If you are an insurance underwriter pricing coastal property risk in Port Hedland, a logistics manager routing iron ore ships out of Dampier, or an emergency coordinator at NSW SES or DFES WA, a raw CSV full of knot readings and UTC timestamps is impossible to use on the fly.

Instead of just storing old weather records, I built an end-to-end data pipeline (Spreadsheet -> 3NF Relational Database -> Interactive Cloud Dashboard) designed to answer three practical questions for a real-world enterprise:
* Where is severe cyclone damage actually concentrated?
* How is peak wind intensity tracking into the modern era?
* How can emergency planners and insurers stress-test coastal infrastructure before the next season hits?

### What the Data Actually Shows (1964 to 2026)

After cleaning the raw logs, converting sustained wind speeds from knots into kilometres per hour (`knots * 1.852`), and grouping the 6-hourly rows into 350 named cyclones, three clear trends stood out:

#### 1. Two High-Risk Corridors vs. the NSW Reality
Plotting all 350 storms on my Datawrapper Symbol Map shows that severe Category 4 and 5 cyclones (winds of 160 km/h or higher) do not hit the Australian coastline evenly. Almost all of them cluster into two specific hotspots:
* **The Pilbara and Kimberley Coast (WA):** Cyclones here frequently undergo rapid intensification over warm Indian Ocean waters. Standout examples include Cyclone Orson in 1988-89 (240.8 km/h) and Cyclone Marcus in 2017-18 (250.2 km/h).
* **The Coral Sea and Far North Queensland:** High-energy systems regularly track west toward populated coastal hubs, such as Cyclone Monica in 2005-06 (250.2 km/h) and Cyclone Yasi in 2010-11 (203.8 km/h).
* **The NSW Contrast:** Direct Category 4 or 5 landfalls almost never happen in New South Wales. Instead, NSW deals with decaying ex-tropical cyclones that transition into heavy rain-bearing East Coast Lows. For an emergency agency like NSW SES, this proves that local funding should prioritise flood and storm-surge preparation rather than extreme Category 5 wind-load building codes.

#### 2. ENSO Cycles vs. Modern Peak Intensity
Comparing older records (1960s to 1990s) against recent seasons (2015 to 2026) shows that overall cyclone numbers rise and fall with El Nino and La Nina cycles. Total storm counts spike during warmer La Nina summers in the Coral Sea and drop during El Nino years. However, looking at the 200 km/h Category 5 threshold line on my Scatter Plot proves that peak storm strength has not slowed down. Historic benchmarks like Tracy (1974-75) and Monica (2005-06) are matched by recent severe systems like Marcus (2017-18 at 250.2 km/h), Ilsa (2022-23 at 231.5 km/h), Darian (2022-23 at 231.5 km/h), and Zelia (2024-25 at 213.1 km/h).

#### 3. Central Pressure as a Backup Reliability Check
Querying central atmospheric pressure (`CENTRAL_PRES` in hPa) alongside wind speed in SQL confirms a strict inverse relationship. Whenever a storm's eye drops below 940 hPa, sustained winds reliably cross the 200 km/h Category 5 threshold. For an enterprise risk team, barometric pressure acts as a trustworthy backup metric whenever surface wind sensors fail during extreme landfalls.

---

## 2. Qualitative & Quantitative Analysis + "What-If" Stress Tests

To make this database useful for commercial analysts and government planners, I combined **quantitative telemetry** (`WIND_SPEED_KMH`, `CENTRAL_PRES`, `LAT`, `LON`) with **qualitative operational fields** (`Category_Label`, `Damage_Description`, `SURFACE_CODE` separating `SEA` vs `LAND` tracks, and `Lead_Emergency_Agency`).

I also built three "What-If" scenarios to show how a company or government agency can query this system to test real-world decisions:

| Scenario | What We Test | What the Data Shows | Why It Matters to a Client |
| :--- | :--- | :--- | :--- |
| **1. Climate Warming (+10% Wind Speed)** | Multiply historical `WIND_SPEED_KMH` by `1.10` using a SQL `CASE WHEN` query. | High-end Category 4 storms sitting at 185 to 194.4 km/h (like Ului, Sharon, Olivia, and Tracy) cross 200 km/h into Category 5. | Proves to insurers and engineers that buildings rated only for legacy Category 4 winds face major structural failure risk if sea temperatures keep rising. |
| **2. Coastal Landfall Filter** | Filter strictly for `Category >= 4` storms within 300 km of the mainland (`LAT` -23 to -11, `LON` 113 to 154). | Cuts 350 storms down to the highest-risk core subset around Port Hedland, Karratha, Cairns, and Townsville. | Stops disaster agencies from spreading budgets too thin by pinpointing exact towns that need cyclone shelters and reinforced power grids. |
| **3. ETL Unit Mismatch (Knots vs km/h)** | Load raw BOM wind speeds in knots (135 kts for Monica) without multiplying by `1.852`. | Every Category 5 cyclone (250.2 km/h) gets misclassified as a Category 3 storm (118 to 159 km/h), wiping out 100% of extreme storms. | Proves why automated data cleaning and unit validation are mandatory before executives make financial decisions off a dashboard. |

---

## 3. Dataset Limitations and Flaws

Every reliable data system needs to be upfront about its blind spots:

* **Pre-Satellite Era Bias (1964 to 1978):** Before modern geostationary satellites and the Dvorak intensity estimation technique became standard in the late 1970s, storms far out at sea were only measured when they passed near ships, coastal weather stations, or reconnaissance flights. Early offshore peak wind speeds may be slightly underestimated compared to modern satellite-era storms.
* **Mean Coordinates vs Full Storm Paths:** To plot 350 cyclones cleanly on a symbol map without overlapping spaghetti lines, my summary query averages each storm's latitude and longitude (`AVG(LAT)`, `AVG(LON)`). While this clearly shows which ocean basin a cyclone operated in, it simplifies curved tracks and does not show the exact town where the eye crossed the coast.
* **Missing Values in Older Rows:** Some legacy 6-hourly rows had blank pressure or wind speed entries. During cleaning, I filtered out null wind records (`WHERE WIND_SPEED_KMH IS NOT NULL`) instead of filling them with `0`, which prevented artificial drops in regional averages.

---

## 4. How I Built the System

### A. Spreadsheet Modeling (`Enterprise-Computing-HSC-Assessment.xlsx`)
I started in the spreadsheet layer to clean the raw BOM extract, run statistical checks, and prototype category rules:
* **Formulas and Referencing:** Used relative and absolute referencing (`$B$2`) to convert knots to km/h, alongside `SUM`, `AVERAGE`, `MAX`, `MIN`, `COUNT`, `STDEV`, `IF`, and `VLOOKUP` functions to auto-classify BOM categories.
* **Pivot Tables and Conditional Formatting:** Built Pivot Tables summarising cyclone frequency by category and decade, paired with colour-graded Conditional Formatting to highlight extreme Category 4 and 5 wind speeds.
* **Macro Automation:** Recorded a macro routine to sort records by peak wind speed and apply standard table formatting in one click.

> <img width="1171" height="310" alt="Screenshot 2026-11-30 at 8 45 53 pm" src="https://github.com/user-attachments/assets/c6338a04-44bc-4098-8c01-aa56901f488a" />

> <img width="919" height="613" alt="Screenshot 2026-11-30 at 8 46 49 pm" src="https://github.com/user-attachments/assets/942313c1-b210-4c2f-b957-3f1d5a781b87" />


---

### B. 3NF Relational Database (`NSW_Cyclones.db`)
Spreadsheets slow down and duplicate data when handling tens of thousands of rows. To prevent update anomalies and keep the data structured cleanly, I normalised the database to **Third Normal Form (3NF)** across four linked tables:
* `tbl_Categories` (PK: `Category_Level`) stores official BOM wind thresholds and damage descriptions once.
* `tbl_Regions` (PK: `Region_ID`) stores coastal exposure ratings, major population centres, and lead emergency agencies.
* `tbl_Cyclones` (PK: `DISTURBANCE_ID`, FK: `Region_ID`) links each named cyclone to its primary monitoring region.
* `tbl_Observations` (PK: `Obs_ID`, FK: `DISTURBANCE_ID`, FK: `Category_Level`) holds the core 6-hourly tracking records (`TM`, `LAT`, `LON`, `CENTRAL_PRES`, `WIND_SPEED_KMH`).

Instead of storing static summary tables that go out of sync, I wrote **10 dynamic SQL queries** using multi-table `JOIN`s, `GROUP BY` aggregations, logical operators (`AND`, `OR`, `NOT`, `LIKE`, `BETWEEN`), and multi-field `ORDER BY` sorting. I also built database **Forms** for viewing individual storm records and **Reports** for summarising regional risk.

> <img width="537" height="449" alt="Screenshot 2026-11-30 at 8 48 30 pm" src="https://github.com/user-attachments/assets/f20522b3-149e-4dcc-93ad-0c4561a82985" />
> <img width="538" height="336" alt="Screenshot 2026-11-30 at 8 48 53 pm" src="https://github.com/user-attachments/assets/67640ace-9d1a-423e-835c-83aa375ddc40" />



---

### C. Interactive Cloud Dashboard (`Datawrapper`) OR Interactive Insights 
To let non-technical stakeholders explore the findings without needing to write SQL, I published two interactive visualisations backed by cloud storage (Google Drive and GitHub):
* **Interactive Symbol Map:** Plots all 350 cyclones across Australia, sized and colour-coded by BOM severity (Categories 2 to 5) with hover tooltips showing `Name`, `Season`, `Peak Wind (km/h)`, and `Category`.
  * **Live Map Link:** [https://datawrapper.dwcdn.net/0s4A8/1/](https://datawrapper.dwcdn.net/tvwBN/3/) 
  * **Live Scatter Plot Link:** [https://datawrapper.dwcdn.net/0s4A8/1/](https://datawrapper.dwcdn.net/0s4A8/1/)
  * **Live Column Graph Link:** [https://datawrapper.dwcdn.net/F6Kjv/1/](https://datawrapper.dwcdn.net/F6Kjv/1/)
  * **Live Donut Graph Link:** [https://datawrapper.dwcdn.net/MdCML/1/](https://datawrapper.dwcdn.net/MdCML/1/ ) 
  * **Live Double Compare Column Graph Link:** [https://datawrapper.dwcdn.net/xh5HP/1/](https://datawrapper.dwcdn.net/xh5HP/1/) 
  * **Live Area Graph Link:** [https://datawrapper.dwcdn.net/c19bB/2/](https://datawrapper.dwcdn.net/c19bB/2/)
