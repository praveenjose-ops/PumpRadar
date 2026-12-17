export type Cell = string | number | null;

function xml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function toCsv(headers: string[], rows: Cell[][]): string {
  const line = (cells: Cell[]) => cells.map((cell) => {
    const text = cell == null ? "" : String(cell);
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }).join(",");
  return `\uFEFF${[line(headers), ...rows.map(line)].join("\r\n")}`;
}

export function toExcel(sheetName: string, headers: string[], rows: Cell[][]): string {
  const rowXml = (cells: Cell[]) => `<Row>${cells.map((cell) => {
    if (typeof cell === "number" && Number.isFinite(cell)) {
      return `<Cell><Data ss:Type="Number">${cell}</Data></Cell>`;
    }
    return `<Cell><Data ss:Type="String">${xml(cell == null ? "" : String(cell))}</Data></Cell>`;
  }).join("")}</Row>`;
  const name = xml(sheetName.slice(0, 31));
  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="${name}"><Table>
${rowXml(headers)}
${rows.map(rowXml).join("\n")}
</Table></Worksheet>
</Workbook>`;
}
