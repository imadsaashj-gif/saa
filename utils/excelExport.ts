import writeXlsxFile from 'write-excel-file/browser';

export type ExportCellValue = string | number | boolean | Date | null | undefined;

/**
 * Exports row objects to an .xlsx download in the browser.
 * The keys of the first row become the header row, so Arabic header text is preserved exactly.
 */
export async function exportRowsToXlsx(
  rows: Record<string, ExportCellValue>[],
  fileName: string,
  sheetName = 'Sheet1'
): Promise<void> {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const data: ExportCellValue[][] = [
    headers,
    ...rows.map((row) => headers.map((header) => row[header] ?? '')),
  ];
  const columns = headers.map((header) => ({
    width: Math.min(42, Math.max(12, header.length + 6)),
  }));
  const workbook = writeXlsxFile(data, { columns, sheet: sheetName });
  await workbook.toFile(fileName);
}
