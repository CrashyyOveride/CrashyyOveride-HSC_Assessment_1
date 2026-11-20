<!-- In this file, I will introduce the dataset I chose, the historical-to-current years it covers, and confirm that Mr McFarlane approved it. I will also define my target audience and explain the exact problem or decision my data helps them solve. -->

# Problem Statement
*QUESTION:*
<br>
Are Australian tropical cyclones intensifying into severe Category 4–5 systems and tracking further south toward populated coastlines between 1964 and 2026, and how should these trends inform risk and response strategies for Australian insurance companies and emergency services?

# Target Audience & Enterprise Companies 
The resulting spreadsheet, relational database, and interactive dashboard are designed to create actionable insights for two specific NSW enterprise sectors:

* **NSW Insurance Companies:** **Insurance Australia Group (NRMA Insurance)** and **Suncorp Group (AAMI)** — These organisations need an integrated spreadsheet, relational database, and live dashboard to help them take faster, more effective action to protect and insure Australians affected by cyclones. By researching decades of old data, we can spot recurring trends and patterns that might reappear in the future, such as cyclones tracking further south toward major coastal cities.

* **NSW Emergency Services:** **NSW State Emergency Service (NSW SES)** and **Fire and Rescue NSW (FRNSW)** — NSW emergency services, such as the NSW State Emergency Service (NSW SES) and Fire and Rescue NSW, also need an integrated spreadsheet, relational database, and live dashboard to plan faster and safer disaster responses. By studying decades of historical cyclone data, emergency planners can identify recurring patterns and see if severe storms are tracking further south toward populated NSW coastal cities, helping them prepare evacuation zones and rescue crews before a cyclone hits.

## 3. Dataset Identification and Acknowledgement
* **Dataset Title:** Australian Tropical Cyclone Database (`IDCKMSTM0S.csv`)
* **Official Source:** Australian Bureau of Meteorology (BOM), Australian Government
* **Temporal Coverage:** 1964 to 2026 (62 years of historical and current observations)
* **Core Attributes Included in Dataset:**
  * **Identification and Classification:** `DISTURBANCE_ID` (unique cyclone ID), `NAME` (cyclone name), `TYPE` (system type), `CYC_TYPE` (cyclone classification), and `DATA_SRC` (observation source).
  * **Location and Time:** `TM` (observation timestamp), `LAT` (latitude), and `LON` (longitude).
  * **Intensity and Wind Measurements:** `MAX_WIND_SPD` (maximum sustained wind speed), `MAX_WIND_SPD_UNCERTAINTY`, `MAX_WIND_GUST` (peak wind gust), `MN_RADIUS_GF_WIND` (mean radius of gale-force winds), and `MN_EYE_RAD` (mean eye radius).
  * **Pressure and Ocean Conditions:** `CENTRAL_PRES` (minimum central air pressure), `CENTRAL_PRES_UNCERTAINTY`, and `MAX_REP_WAV_HT` (maximum reported wave height).


## 4. Teacher Approval
* **Approved By:** Mr. McFarlane (Stage 6 Enterprise Computing Teacher)
