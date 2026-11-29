function Macro01_FormatSummaryHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A1:D1").setFontWeight("bold").setBackground("#1B365D").setFontColor("#FFFFFF");
}

function Macro02_HighlightCat5Rows() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("R6:S6").setBackground("#FFCDD2").setFontWeight("bold");
}

function Macro03_AutoFitColumns() {
  var sheet = SpreadsheetApp.getActiveSheet();
  sheet.autoResizeColumns(1, sheet.getLastColumn());
}

function Macro04_FreezeMainHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.setFrozenRows(5);
}

function Macro05_SortSummaryMetrics() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A2:D12").sort(1);
}

function Macro06_ApplySummaryBorders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A1:D12").setBorder(true, true, true, true, true, true);
}

function Macro07_FormatWindDecimals() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("R6:R").setNumberFormat("0.0");
}

function Macro08_FormatGPSDecimals() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("H6:I").setNumberFormat("0.00");
}

function Macro09_GoToSummary() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro10_GoToCategoryLookup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro11_GoToMainData() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro12_FormatLookupHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("B1:F1").setFontWeight("bold").setBackground("#0D47A1").setFontColor("#FFFFFF");
}

function Macro13_CenterCategoryColumn() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("S6:S").setHorizontalAlignment("center");
}

function Macro14_WrapDamageText() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("F2:F7").setWrap(true);
}

function Macro15_StampAuditTimestamp() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) {
    sheet.getRange("A14").setValue("Last Macro Audit:");
    sheet.getRange("B14").setValue(new Date()).setNumberFormat("yyyy-mm-dd hh:mm");
  }
}

function Macro01_FormatSummaryHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A1:D1").setFontWeight("bold").setBackground("#1B365D").setFontColor("#FFFFFF");
}

function Macro02_HighlightCat5Rows() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("R6:S6").setBackground("#FFCDD2").setFontWeight("bold");
}

function Macro03_AutoFitColumns() {
  var sheet = SpreadsheetApp.getActiveSheet();
  sheet.autoResizeColumns(1, sheet.getLastColumn());
}

function Macro04_FreezeMainHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.setFrozenRows(5);
}

function Macro05_SortSummaryMetrics() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A2:D12").sort(1);
}

function Macro06_ApplySummaryBorders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A1:D12").setBorder(true, true, true, true, true, true);
}

function Macro07_FormatWindDecimals() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("R6:R").setNumberFormat("0.0");
}

function Macro08_FormatGPSDecimals() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("H6:I").setNumberFormat("0.00");
}

function Macro09_GoToSummary() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro10_GoToCategoryLookup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro11_GoToMainData() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro12_FormatLookupHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("B1:F1").setFontWeight("bold").setBackground("#0D47A1").setFontColor("#FFFFFF");
}

function Macro13_CenterCategoryColumn() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("S6:S").setHorizontalAlignment("center");
}

function Macro14_WrapDamageText() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("F2:F7").setWrap(true);
}

function Macro15_StampAuditTimestamp() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) {
    sheet.getRange("A14").setValue("Last Macro Audit:");
    sheet.getRange("B14").setValue(new Date()).setNumberFormat("yyyy-mm-dd hh:mm");
  }
}

function Macro16_GoToPivot1() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[1];
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro17_GoToPivot2() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[2];
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro18_GoToWhatIf() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("What-if scenarios");
  if (sheet) SpreadsheetApp.setActiveSheet(sheet);
}

function Macro19_FormatPressureInteger() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("J6:J").setNumberFormat("0");
}

function Macro20_BoldMainHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("A5:T5").setFontWeight("bold");
}

function Macro21_ShadeMainHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("A5:T5").setBackground("#1B365D").setFontColor("#FFFFFF");
}

function Macro22_CenterDisturbanceID() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("B6:B").setHorizontalAlignment("center");
}

function Macro23_FormatTimestamps() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("C6:C").setNumberFormat("yyyy-mm-dd hh:mm");
}

function Macro24_CenterDataSource() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("E6:E").setHorizontalAlignment("center");
}

function Macro25_CenterCycType() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("G6:G").setHorizontalAlignment("center");
}

function Macro26_RightAlignWindSpeed() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("R6:R").setHorizontalAlignment("right");
}

function Macro27_WrapMainDamageCol() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("T6:T").setWrap(true);
}

function Macro28_BoldSummaryMetrics() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A2:A12").setFontWeight("bold");
}

function Macro29_CenterSummaryResults() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("C2:C12").setHorizontalAlignment("center").setFontWeight("bold");
}

function Macro30_HighlightThreatStatus() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("C12").setBackground("#FFF3CD").setFontColor("#856404");
}

function Macro31_AutoFitSummary() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.autoResizeColumns(1, 4);
}

function Macro32_AutoFitLookup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.autoResizeColumns(2, 6);
}

function Macro33_BorderCategoryLookup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("B1:F7").setBorder(true, true, true, true, true, true);
}

function Macro34_CenterLookupThresholds() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("D2:E7").setHorizontalAlignment("center");
}

function Macro35_FormatLookupIntegers() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("D2:E7").setNumberFormat("0");
}

function Macro36_FreezeSummaryHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.setFrozenRows(1);
}

function Macro37_FreezeLookupHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.setFrozenRows(1);
}

function Macro38_ShowSummaryGridlines() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.setHiddenGridlines(false);
}

function Macro39_HideSummaryGridlines() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.setHiddenGridlines(true);
}

function Macro40_FormatUniqueRegionHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("W5:X5").setFontWeight("bold").setBackground("#263238").setFontColor("#FFFFFF");
}

function Macro41_CenterUniqueNames() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("BOM_Cyclones_1964_2026");
  if (sheet) sheet.getRange("X6:X").setHorizontalAlignment("center");
}

function Macro42_FormatWhatIfHeader() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("What-if scenarios");
  if (sheet) sheet.getRange("A1:E1").setFontWeight("bold").setBackground("#1B365D").setFontColor("#FFFFFF");
}

function Macro43_AutoFitWhatIf() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("What-if scenarios");
  if (sheet) sheet.autoResizeColumns(1, 5);
}

function Macro44_SetSummaryFont() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A1:D15").setFontFamily("Arial").setFontSize(10);
}

function Macro45_SetLookupFont() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Category_Lookup");
  if (sheet) sheet.getRange("B1:F7").setFontFamily("Arial").setFontSize(10);
}

function Macro46_HighlightPeakWindRow() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A5:D5").setBackground("#E8F5E9");
}

function Macro47_HighlightCat45Row() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A7:D7").setBackground("#FFEBEE");
}

function Macro48_HighlightByronDistance() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Statistical_Summary");
  if (sheet) sheet.getRange("A10:D10").setBackground("#E3F2FD");
}

function Macro49_FormatEntireSummary() {
  Macro01_FormatSummaryHeader();
  Macro06_ApplySummaryBorders();
  Macro28_BoldSummaryMetrics();
  Macro29_CenterSummaryResults();
  Macro31_AutoFitSummary();
}

function Macro50_FullWorkbookAudit() {
  Macro04_FreezeMainHeaders();
  Macro07_FormatWindDecimals();
  Macro08_FormatGPSDecimals();
  Macro49_FormatEntireSummary();
  Macro15_StampAuditTimestamp();
}


