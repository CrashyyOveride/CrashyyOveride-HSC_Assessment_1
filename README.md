# NSW Cyclone SafeWatch

**Student Name:** Tynan Kocet  
**Course:** Year 12 Enterprise Computing (HSC Assessment Task 1)  
**School:** All Saints Catholic College  
**Due Date:** 1 December 2026, 14:50  

---
<br>
<br>
<br>
<br>

# README Sir,
This is a **README.md** which means this will give you a rundown of where to go and what to do (Just wanted to make it easier). To advise, please open my live **GitHub Pages** website link first (hosted from `index.html`) or check `Master_Report.md` so you can see how the whole **NSW Cyclone SafeWatch** system works together.

---

## Core Project Reports

### `Master_Report.md`
This is the main consolidated report that brings all four phases of my assessment together in one place. It covers the project purpose, data cleaning, 3NF database design, interactive dashboard insights, and my final evaluation so you can read everything cleanly from start to finish.

### `Identifying_Defining.md`
This breaks down the core problem I was tasked with solving for NSW emergency planners and coastal communities, along with my project scope, stakeholder needs, and functional requirements before I started building the spreadsheet, database, and website.

### `Data_Acquisition_and_Structuring.md`
This gives you a full breakdown of where I sourced the Australian Bureau of Meteorology (BOM) Best Track dataset (350 named cyclones from 1964 to 2026), how I cleaned and structured the variables in my Data Dictionary, and how I managed cloud storage security (Google Drive RBAC and GitHub) with zero personal data.

### `Analysis_Implementation.md`
This explains how I actually built the technical side of the project, including my Google Sheets ETL formulas (converting knots to km/h and classifying BOM Categories 1 to 5), my Third Normal Form (3NF) database design decisions, and the key findings and What-If warming simulations from my 6 interactive Datawrapper charts.

### `Testing_Evaluating.md`
This shows that my system actually works by logging test results for my spreadsheet formulas, SQL queries, and dashboard filters in a clean testing table. It also includes my personal reflection on how well the spreadsheet, database, and dashboard worked together, plus feedback from a classmate who tested my website.

---

## Database & Automation Files

### `NSW_Cyclones.db`, `NSW_Cyclones.sql`, and `Relational-database/`
* **`NSW_Cyclones.db`**: My normalised SQLite relational database structured in Third Normal Form (3NF) across four linked tables (`tbl_Categories`, `tbl_Regions`, `tbl_Cyclones`, and `tbl_Observations`).
* **`NSW_Cyclones.sql`**: Contains all my `CREATE TABLE` schemas and 10 SQL queries (using `JOIN`, `GROUP BY`, `WHERE`, and `ORDER BY`).
* **`Relational-database/`**: Folder holding my Entity-Relationship Diagram (ERD), database forms, and query outputs.

### `Spreadsheet_Macros.gs`
This contains the Google Apps Script macro code I used in Google Sheets to automate data cleaning, unit conversions, BOM category tagging, and conditional formatting for severe Category 4 and 5 storms.

### `LICENSE.md`
This covers the open-source licensing for my code and gives proper attribution to the Australian Bureau of Meteorology (BOM) for the public historical cyclone dataset.

---

## Website & Dashboard Files
* **`index.html`**: Live 6-chart interactive **NSW Cyclone SafeWatch** web dashboard deployed via GitHub Pages.
