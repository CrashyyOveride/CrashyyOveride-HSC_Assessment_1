# NSW Cyclone SafeWatch: System Testing Log & Reflection

## 1. System Test Log (Formulas, SQL & Dashboard)

To verify that **NSW Cyclone SafeWatch** operates reliably from start to finish without calculation, query, or filtering bugs, I ran four targeted test cases across my spreadsheet, relational database, and live web dashboard:

| Test ID | Component | Test Case & Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **T-01** | **Google Sheets ETL** | Wind conversion formula `=B2*1.852` and BOM Category `IF`/`VLOOKUP` logic tested on Cyclone Monica (`135 knots`). | Converts to `250.2 km/h` and auto-tags as **Category 5** (`>= 200 km/h`). | Returned `250.2 km/h`, flagged as **Cat 5**, and highlighted red via Conditional Formatting. | **PASS** |
| **T-02** | **3NF SQLite Database (`NSW_Cyclones.db`)** | Multi-table `JOIN` and `WHERE` query filtering Category 5 storms with central eye pressure `< 940 hPa` ordered by peak wind speed. | Returns only extreme Cat 5 systems (such as Monica, Marcus, Orson, and Ilsa) with zero duplicate rows. | Returned exact 28 Category 5 storms in milliseconds with clean 3NF foreign-key joins. | **PASS** |
| **T-03** | **Web Dashboard Filters** | Set Wind Threshold slider to `200 km/h`, selected **Cat 5** pill filter, and switched region scenario to **WA Pilbara**. | Live KPI strip updates to `28 Matching Cyclones` (`250.2 km/h` peak) and Spotlight highlights severe-risk charts. | KPI counters animated smoothly to `28`, the takeaway banner updated, and chart expand/scrollbars worked cleanly. | **PASS** |
| **T-04** | **Data Validation Edge Case** | Tested uncleaned `UNNAMED` and missing wind rows from early 1960s BOM logs before ETL cleanup. | Blank or unverified rows are excluded from averages so Category thresholds are not skewed. | Filtering out null and unnamed entries prevented `0 km/h` outliers from distorting decade averages. | **PASS** |

---

## 2. Personal Reflection (System Integration)

Building **NSW Cyclone SafeWatch** across three separate tools (Google Sheets, SQLite, and a custom HTML/Datawrapper web app) showed me why real enterprise systems do not just rely on one giant spreadsheet. When I first opened the raw Bureau of Meteorology dataset, having tens of thousands of 6-hourly rows in knots and UTC timestamps was super overwhelming and slow to work with.

Doing the initial cleaning and unit conversions (`knots` to `km/h`) in Google Sheets first made it easy to spot anomalies and test my BOM Category formulas visually. From there, moving the cleaned data into a **Third Normal Form (3NF) SQLite database (`NSW_Cyclones.db`)** across four linked tables (`tbl_Categories`, `tbl_Regions`, `tbl_Cyclones`, and `tbl_Observations`) fixed all the duplication issues and let me run fast `JOIN` and `GROUP BY` queries without breaking anything. Finally, connecting those exact insights into my **6-chart interactive dashboard** on GitHub Pages brought the whole project to life, especially seeing how NSW mostly faces decaying East Coast Lows compared to WA and Queensland's severe Category 4 and 5 landfalls. If I did it again, I would automate the CSV-to-SQLite import earlier so I did not have to manually re-export whenever I tweaked a column.

---

## 3. Peer Feedback (Classmate Testing)

I asked a classmate to test my live **NSW Cyclone SafeWatch** dashboard on their laptop without giving them any instructions first:

* **What Worked Well:** They immediately clicked through the **Category pills (`Cat 3+`, `Cat 4/5`, `Cat 5`)** and the **Wind Threshold slider**, saying the dark-mode layout, animated KPI counters, and Datawrapper hover tooltips made it super obvious how rare Category 5 storms actually are compared to Category 1 and 2 systems. They also liked being able to click **Expand** on the Spatial Landfall Map to zoom into the Pilbara and Queensland coastlines.
* **What I Improved Based on Feedback:** At first, my top two chart card headers (*Spatial Landfall & Basin Map* and *Peak Wind Speed Timeline*) were accidentally swapped, and a couple of the bottom card titles sounded too generic. My classmate pointed out that the map title did not match the scatter plot underneath it, so I swapped those headers back and renamed all six cards clearly so every chart matches its title.
