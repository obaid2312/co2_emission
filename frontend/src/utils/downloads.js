import apiClient from '../api/client';

async function downloadBlob(url, filename) {
  const response = await apiClient.get(url, { responseType: 'blob' });
  const blob = new Blob([response.data], { type: 'application/pdf' });
  const objectUrl = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => window.URL.revokeObjectURL(objectUrl), 250);
}

export function downloadReport(id, type) {
  return downloadBlob(`/reports/pdf/${id}?type=${type}`, `CO2-Report-${type}-${id}.pdf`);
}

export function downloadCertificate(id, type) {
  return downloadBlob(`/certificates/${id}?type=${type}`, `CO2-Certificate-${id}.pdf`);
}
