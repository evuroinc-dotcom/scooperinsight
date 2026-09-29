import html2pdf from "html2pdf.js";

interface ExportOptions {
  filename?: string;
  emailAfterExport?: boolean;
  petName?: string;
}

/**
 * EVURO INC — Technical Export Pipeline
 * Handles high-fidelity PDF generation and optional local mail client handover.
 * Optimized for standard A4 format to match professional veterinary documentation.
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
    margin: 0,
    filename,
    image: { type: 'jpeg', quality: 1.0 },
    html2canvas: { 
      scale: 3, // Increased scale for high-fidelity clinical text
      useCORS: true,
      logging: false,
      letterRendering: true,
      scrollY: 0,
      windowWidth: element.scrollWidth,
      backgroundColor: '#ffffff'
    },
    jsPDF: { 
      unit: 'mm', 
      format: 'a4', // Locked to A4 standard
      orientation: 'portrait',
      compress: true
    }
  };

  try {
    // 1. Generate and trigger download
    await html2pdf().from(element).set(opt).save();

    // 2. Handover to local mail client if requested
    if (emailAfterExport) {
      const subject = `ScooperInsight Daily Wellness Report: ${petName.toUpperCase()}`;
      const body = `Hello,\n\nPlease find the ScooperInsight Daily Wellness Report for ${petName} attached to this email.\n\nGenerated via ScooperInsight® Technical Gateway.\nhttps://www.scooperleash.com`;
      
      const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Short delay to allow download to initialize before window location changes
      setTimeout(() => {
        window.location.href = mailto;
      }, 800);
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
