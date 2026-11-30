import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import fontUrl from '../assets/fonts/DejaVuSans.ttf?url';

export async function exportDirectory(title: string, filename: string, headings: string[], rows: (string | number)[][]) {
  const pdf = new jsPDF({ putOnlyUsedFonts: true });
  const response = await fetch(fontUrl);
  if (!response.ok) throw new Error('Không tải được phông chữ.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const binary = Array.from(bytes, byte => String.fromCharCode(byte)).join('');
  pdf.addFileToVFS('DejaVuSans.ttf', btoa(binary));
  pdf.addFont('DejaVuSans.ttf', 'DejaVu', 'normal');
  pdf.setFont('DejaVu', 'normal');
  pdf.text(title, 14, 18);
  autoTable(pdf, {
    startY: 24, head: [headings], body: rows,
    styles: { font: 'DejaVu', fontStyle: 'normal' },
    headStyles: { fontStyle: 'normal', fillColor: [8, 121, 110] }
  });
  pdf.save(filename);
}
