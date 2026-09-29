import html2pdf from "html2pdf.js";

interface ExportOptions {
  filename?: string;
  emailAfterExport?: boolean;
  petName?: string;
}

/**
 * EVURO INC — Technical Export Pipeline
 * Handles high-fidelity PDF generation and optional local mail client handover.
 */
export async function exportAndShareReport(options: ExportOptions = {}) {
  const { 
    filename = 'ScooperInsight_Report.pdf', 
    emailAfterExport = false, 
    petName = 'my pet'
  } = options;

  const element = document.getElementById("report-root");
  if (!element) {
    console.error("ScooperInsight: Target '#report-root' not found for export.");
    return;
  }

  // Temporarily hide UI elements marked for exclusion
  const excludedElements = document.querySelectorAll('.no-pdf');
  excludedElements.forEach(el => (el as HTMLElement).style.visibility = 'hidden');

  const opt = {
    margin: 0.2,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2, 
      useCORS: true,
      logging: false,
      letterRendering: true,
      scrollY: 0,
      windowWidth: element.scrollWidth
    },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  try {
    // 1. Generate and trigger download
    await html2pdf().from(element).set(opt).save();

    // 2. Handover to local mail client if requested
    if (emailAfterExport) {
      const subject = `ScooperInsight Health Report: ${petName.toUpperCase()}`;
      const body = `Hello,\n\nPlease find the ScooperInsight Health Report for ${petName} attached to this email.\n\nGenerated via ScooperInsight® Technical Gateway.\nscooperleash.com`;
      
      const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Short delay to allow download to initialize before window location changes
      setTimeout(() => {
        window.location.href = mailto;
      }, 500);
    }
  } catch (error) {
    console.error("ScooperInsight: PDF Export pipeline failed:", error);
  } finally {
    // Restore UI visibility
    excludedElements.forEach(el => (el as HTMLElement).style.visibility = 'visible');
  }
}

export function exportPDF() {
  return exportAndShareReport({ filename: 'ScooperLeash_Report.pdf' });
}
