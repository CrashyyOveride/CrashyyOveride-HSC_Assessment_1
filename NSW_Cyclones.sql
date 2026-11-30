SELECT 
    o.DISTURBANCE_ID,
    c.Region_ID,
    o.TM AS Timestamp,
    o.WIND_SPEED_KMH,
    cat.Category_Label,
    cat.Damage_Description
FROM tbl_Observations o
JOIN tbl_Cyclones c ON o.DISTURBANCE_ID = c.DISTURBANCE_ID
JOIN tbl_Categories cat ON o.CATEGORY_LEVEL = cat.Category_Level
WHERE o.CATEGORY_LEVEL >= 4 AND o.WIND_SPEED_KMH IS NOT NULL
ORDER BY o.WIND_SPEED_KMH DESC, o.TM ASC
LIMIT 25;

SELECT 
    c.DISTURBANCE_ID,
    c.Region_ID,
    r.Lead_Emergency_Agency,
    MAX(o.WIND_SPEED_KMH) AS Peak_Wind_kmh,
    MIN(o.LAT) AS Southernmost_Lat
FROM tbl_Cyclones c
JOIN tbl_Regions r ON c.Region_ID = r.Region_ID
JOIN tbl_Observations o ON c.DISTURBANCE_ID = o.DISTURBANCE_ID
WHERE c.Region_ID LIKE 'NSW%' OR c.Region_ID LIKE 'Queensland%'
GROUP BY c.DISTURBANCE_ID, c.Region_ID, r.Lead_Emergency_Agency
ORDER BY Southernmost_Lat ASC, Peak_Wind_kmh DESC
LIMIT 25;

SELECT DISTINCT
    c.DISTURBANCE_ID,
    c.Region_ID,
    o.CATEGORY_LEVEL,
    o.WIND_SPEED_KMH
FROM tbl_Cyclones c
JOIN tbl_Observations o ON c.DISTURBANCE_ID = o.DISTURBANCE_ID
WHERE NOT o.CATEGORY_LEVEL < 3
  AND c.Region_ID NOT LIKE 'Offshore%'
ORDER BY o.WIND_SPEED_KMH DESC, c.DISTURBANCE_ID ASC
LIMIT 25;

SELECT 
    r.Region_ID,
    r.State_or_Zone,
    r.Coastal_Exposure,
    COUNT(DISTINCT c.DISTURBANCE_ID) AS Total_Cyclones,
    COUNT(o.Obs_ID) AS Total_Observations,
    ROUND(AVG(o.WIND_SPEED_KMH), 1) AS Avg_Wind_kmh,
    MAX(o.WIND_SPEED_KMH) AS Peak_Wind_kmh
FROM tbl_Regions r
LEFT JOIN tbl_Cyclones c ON r.Region_ID = c.Region_ID
LEFT JOIN tbl_Observations o ON c.DISTURBANCE_ID = o.DISTURBANCE_ID
GROUP BY r.Region_ID, r.State_or_Zone, r.Coastal_Exposure
ORDER BY Peak_Wind_kmh DESC, Total_Observations DESC;

SELECT 
    o.DISTURBANCE_ID,
    c.Region_ID,
    o.TM AS Timestamp,
    ROUND(o.LAT, 2) AS Latitude,
    ROUND(o.LON, 2) AS Longitude,
    o.WIND_SPEED_KMH,
    o.CATEGORY_LEVEL
FROM tbl_Observations o
JOIN tbl_Cyclones c ON o.DISTURBANCE_ID = c.DISTURBANCE_ID
WHERE o.LAT <= -27.5 AND o.LON BETWEEN 150.0 AND 156.0
ORDER BY o.LAT ASC, o.WIND_SPEED_KMH DESC
LIMIT 25;

SELECT 
    cat.Category_Level,
    cat.Category_Label,
    COUNT(o.Obs_ID) AS Observation_Count,
    ROUND(AVG(o.CENTRAL_PRES), 1) AS Avg_Central_Pressure_hPa,
    cat.Damage_Description
FROM tbl_Categories cat
JOIN tbl_Observations o ON cat.Category_Level = o.CATEGORY_LEVEL
GROUP BY cat.Category_Level, cat.Category_Label, cat.Damage_Description
HAVING COUNT(o.Obs_ID) > 0
ORDER BY cat.Category_Level ASC;

SELECT 
    o.DISTURBANCE_ID,
    c.Region_ID,
    o.TM AS Timestamp,
    o.CENTRAL_PRES AS Pressure_hPa,
    o.WIND_SPEED_KMH,
    cat.Category_Label
FROM tbl_Observations o
JOIN tbl_Cyclones c ON o.DISTURBANCE_ID = c.DISTURBANCE_ID
JOIN tbl_Categories cat ON o.CATEGORY_LEVEL = cat.Category_Level
WHERE o.CENTRAL_PRES IS NOT NULL 
  AND o.CENTRAL_PRES < 940
  AND NOT o.CENTRAL_PRES <= 0
ORDER BY o.CENTRAL_PRES ASC, o.WIND_SPEED_KMH DESC
LIMIT 25;

SELECT 
    o.DATA_SRC,
    COUNT(o.Obs_ID) AS Total_Records,
    COUNT(o.WIND_SPEED_KMH) AS Valid_Wind_Records,
    ROUND(AVG(o.WIND_SPEED_KMH), 1) AS Mean_Wind_kmh,
    MAX(o.WIND_SPEED_KMH) AS Max_Wind_kmh
FROM tbl_Observations o
WHERE o.DATA_SRC IS NOT NULL AND TRIM(o.DATA_SRC) <> ''
GROUP BY o.DATA_SRC
ORDER BY Total_Records DESC;

SELECT 
    o.DISTURBANCE_ID,
    c.Region_ID,
    o.TM AS Timestamp,
    o.WIND_SPEED_KMH AS Historical_Wind_kmh,
    ROUND(o.WIND_SPEED_KMH * 1.10, 1) AS Projected_Plus10Pct_kmh,
    CASE 
        WHEN (o.WIND_SPEED_KMH * 1.10) >= 200 THEN 5
        WHEN (o.WIND_SPEED_KMH * 1.10) >= 160 THEN 4
        ELSE o.CATEGORY_LEVEL
    END AS Projected_Category
FROM tbl_Observations o
JOIN tbl_Cyclones c ON o.DISTURBANCE_ID = c.DISTURBANCE_ID
WHERE o.CATEGORY_LEVEL = 3 
  AND (o.WIND_SPEED_KMH * 1.10) >= 160
ORDER BY Projected_Plus10Pct_kmh DESC, o.TM ASC
LIMIT 25;

SELECT 
    c.DISTURBANCE_ID,
    r.State_or_Zone,
    r.Major_Population_Centres,
    r.Lead_Emergency_Agency,
    MAX(o.CATEGORY_LEVEL) AS Peak_Category
FROM tbl_Cyclones c
JOIN tbl_Regions r ON c.Region_ID = r.Region_ID
JOIN tbl_Observations o ON c.DISTURBANCE_ID = o.DISTURBANCE_ID
WHERE r.State_or_Zone IN ('NSW', 'QLD') 
   OR r.Coastal_Exposure LIKE 'High%'
GROUP BY c.DISTURBANCE_ID, r.State_or_Zone, r.Major_Population_Centres, r.Lead_Emergency_Agency
HAVING MAX(o.CATEGORY_LEVEL) >= 4
ORDER BY r.State_or_Zone ASC, Peak_Category DESC
LIMIT 25;
