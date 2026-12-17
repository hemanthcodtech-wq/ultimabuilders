import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function exportToExcel(rows, filename = 'ultima-report.xlsx') {
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
  XLSX.writeFile(workbook, filename);
}

export function exportToPDF(title, columns, rows, filename = 'ultima-report.pdf') {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text(`ULTIMA BUILDERS — ${title}`, 14, 18);
  doc.autoTable({
    startY: 24,
    head: [columns],
    body: rows,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [18, 55, 42] },
  });
  doc.save(filename);
}
