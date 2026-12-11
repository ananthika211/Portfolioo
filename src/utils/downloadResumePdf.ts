import bundledResumePdf from '../assets/Ananthika_VR_Resume.pdf?inline';

async function isValidPdfBlob(blob: Blob): Promise<boolean> {
  if (!blob || blob.size < 4) return false;
  try {
    const header = await blob.slice(0, 4).text();
    return header === '%PDF';
  } catch {
    return false;
  }
}

function dataUrlToPdfBlob(dataUrl: string): Blob | null {
  const commaIndex = dataUrl.indexOf(',');
  if (commaIndex < 0) return null;
  const meta = dataUrl.slice(0, commaIndex);
  const payload = dataUrl.slice(commaIndex + 1);
  if (!meta.includes(';base64')) return null;

  const binary = window.atob(payload);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 15000);
}

export async function downloadResumePdf(
  preferredUrl: string,
  filename = 'Ananthika_VR_Resume.pdf'
): Promise<boolean> {
  // 1. Try preferred URL first (supports custom uploaded PDFs and updated public PDFs)
  try {
    const response = await fetch(preferredUrl, { cache: 'no-cache' });
    if (response.ok) {
      const blob = await response.blob();
      if (await isValidPdfBlob(blob)) {
        triggerBlobDownload(blob, filename);
        return true;
      }
    }
  } catch {
    // Fall through to bundled PDF fallback
  }

  // 2. Fallback to bundled PDF (works on GitHub Pages subpaths, offline, and strict hosts)
  try {
    if (bundledResumePdf.startsWith('data:')) {
      const fallbackBlob = dataUrlToPdfBlob(bundledResumePdf);
      if (fallbackBlob && (await isValidPdfBlob(fallbackBlob))) {
        triggerBlobDownload(fallbackBlob, filename);
        return true;
      }
    } else {
      const fallbackRes = await fetch(bundledResumePdf);
      if (fallbackRes.ok) {
        const fallbackBlob = await fallbackRes.blob();
        if (await isValidPdfBlob(fallbackBlob)) {
          triggerBlobDownload(fallbackBlob, filename);
          return true;
        }
      }
    }
  } catch {
    // Ignore and fall back to direct navigation
  }

  return false;
}
