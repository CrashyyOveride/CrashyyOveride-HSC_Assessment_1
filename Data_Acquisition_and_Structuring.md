<!-- This is the front page of my project with my name, Mr McFarlane, and the assessment title at the top. I will introduce my dataset, explain who my target client is, drop in the live link to my data dashboard, and link all my other documentation files. -->

<img width="553" height="148" alt="Screenshot 2026-11-20 at 6 53 12 pm" src="https://github.com/user-attachments/assets/df260210-0917-4a4e-8eb0-a8eb22be6e61" />

# Data Origin, Reliability, and Validity

### Official Source and Collection Methods
The primary dataset that is being used in this project is the Australian Tropical Cyclone Database, which is referred to `IDCKMSTM0S.csv` Created by the Australian Bureau of Meteorology (BOM). The BOM complies these records using satellites that are made for the intention of strong cyclone tracking, coastal weather radar networks, weather stations, and ship or aircraft reports, which are logged under the attribute `DATA_SRC` 

### Reliability and Validity
Because the BOM is an official Australian Government scientific agency, its data adheres to strict World Meteorological Organization (WMO) standards and undergoes ongoing quality checks
. The file also provides dedicated uncertainty columns (`CENTRAL_PRES_UNCERTAINTY` and `MAX_WIND_SPD_UNCERTAINTY`) to indicate measurement confidence across different decades. The dataset is directly valid and relevant to my research question because it provides continuous GPS coordinates (`LAT` and `LON`), sustained wind speeds (`MAX_WIND_SPD`), and central air pressure readings (`CENTRAL_PRES`) from 1964 to 2026, allowing an accurate analysis of whether severe cyclones are tracking further south toward NSW.

# Correlating Reliable Data Sources

To back up the weather patterns I find in the BOM dataset with real-world impacts, I researched two other reliable sources that could correlate with my findings:

| Correlating Source | Organisation | How It Connects to My Cyclone Data |
| :--- | :--- | :--- |
| **Historical Catastrophe Database** | Insurance Council of Australia (ICA) | This database tracks verified insurance claims and dollar losses from declared cyclones and severe storms in NSW and Queensland. Matching ICA claim spikes against my BOM latitude tracks would confirm how storms moving south drive up costs for insurers like NRMA Insurance and AAMI. |
| **Flood and Storm Incident Logs** | NSW State Emergency Service (NSW SES) | Comparing NSW SES rescue callouts and flood warnings against my BOM coordinates would help prove when cyclones or ex-tropical lows directly cause severe damage in Northern NSW towns. |

# Cloud Storage and Data Security Evaluation

### How I Used Cloud Storage
I relied on cloud platforms to store, back up, and share my project safely. I used GitHub to keep version-controlled backups of all my Markdown documentation, raw and cleaned CSV files, and SQL queries so I would never lose my work if something went wrong on my computer. I also used Google Drive and Google Classroom to host my live interactive dashboard.

### How I Kept the Data Safe and My Evaluation
To protect my work and keep the dataset accurate, I kept my GitHub repository set to Private while I was building the project so nobody else could edit or delete my files. When sharing my live dashboard and Google Drive links, I set the permissions to View and Comment Only so teachers or classmates could review my work without accidentally changing the underlying data. I also protected my accounts with two-factor authentication and put a password on my relational database file. Overall, storing my system in the cloud made backups and live sharing super convenient, and locking down the edit permissions prevented any unauthorised changes to my data.

