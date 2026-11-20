<!-- This is the front page of my project with my name, Mr McFarlane, and the assessment title at the top. I will introduce my dataset, explain who my target client is, drop in the live link to my data dashboard, and link all my other documentation files. -->

<img width="553" height="148" alt="Screenshot 2026-11-20 at 6 53 12 pm" src="https://github.com/user-attachments/assets/df260210-0917-4a4e-8eb0-a8eb22be6e61" />

# Data Origin, Reliability, and Validity

### Official Source and Collection Methods
The primary dataset used in this project is the Australian Tropical Cyclone Database (`IDCKMSTM0S.csv`), published by the Australian Bureau of Meteorology (BOM). The BOM compiles these records using meteorological satellites, coastal weather radar networks, automated weather stations, ocean buoys, and ship or aircraft reconnaissance reports, which are logged under the `DATA_SRC` attribute.

### Reliability and Validity
Because the BOM is an official Australian Government scientific agency, its data adheres to strict World Meteorological Organization (WMO) standards and undergoes ongoing quality checks
. The file also provides dedicated uncertainty columns (`CENTRAL_PRES_UNCERTAINTY` and `MAX_WIND_SPD_UNCERTAINTY`) to indicate measurement confidence across different decades. The dataset is directly valid and relevant to my research question because it provides continuous GPS coordinates (`LAT` and `LON`), sustained wind speeds (`MAX_WIND_SPD`), and central air pressure readings (`CENTRAL_PRES`) from 1964 to 2026, allowing an accurate analysis of whether severe cyclones are tracking further south toward NSW.
