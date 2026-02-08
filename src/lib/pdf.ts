
import html2pdf from "html2pdf.js";

export function exportPDF() {
  const element = document.getElementById("report-root");
  if (!element) {
    console.error("Element with id 'report-root' not found.");
    return;
  }
  const opt = {
    margin: 0.5,
    filename: 'ScooperLeash_Report.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().from(element).set(opt).save();
}
