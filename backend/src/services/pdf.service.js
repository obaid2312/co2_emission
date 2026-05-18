const PDFDocument = require('pdfkit');

const BRAND_GREEN = '#6FCF97';
const BRAND_DARK = '#2F855A';
const TEXT_DARK = '#1F2937';
const TEXT_MUTED = '#6B7280';

function formatDate(d) {
  const date = new Date(d);
  return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
}

function streamReport(res, { type, record, recommendations }) {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  const filename = `CO2-Report-${type}-${record._id}.pdf`;

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  doc.pipe(res);

  // Header band
  doc.save();
  doc.rect(0, 0, doc.page.width, 110).fill(BRAND_GREEN);
  doc.fillColor('#FFFFFF')
    .fontSize(22)
    .font('Helvetica-Bold')
    .text('Rajasthan State Pollution Control Board', 50, 38, { width: doc.page.width - 100 });
  doc.fontSize(12).font('Helvetica').text('CarbonWise — CO₂ Savings Report', 50, 72);
  doc.restore();

  // Body offset
  doc.y = 140;
  doc.fillColor(TEXT_DARK).font('Helvetica-Bold').fontSize(16).text('Submission Details');
  doc.moveDown(0.5);
  doc.strokeColor(BRAND_GREEN).lineWidth(1).moveTo(50, doc.y).lineTo(doc.page.width - 50, doc.y).stroke();
  doc.moveDown(0.8);

  const detailRow = (label, value) => {
    const y = doc.y;
    doc.fillColor(TEXT_MUTED).font('Helvetica').fontSize(11).text(label, 50, y, { width: 200 });
    doc.fillColor(TEXT_DARK).font('Helvetica-Bold').fontSize(11).text(String(value), 250, y, { width: 300 });
    doc.moveDown(0.6);
  };

  detailRow('Report ID', record._id);
  detailRow('Username', record.username);
  detailRow('Factory Name', record.factoryName || '—');
  detailRow('Category', type === 'electricity' ? 'Electricity' : 'Vehicle');

  if (type === 'electricity') {
    detailRow('Units Consumed', `${record.unitsConsumed} kWh`);
    detailRow('Hours Without Electricity', `${record.hoursWithoutElectricity} h`);
  } else {
    detailRow('Distance Travelled', `${record.kilometersTravelled} km`);
    detailRow('Vehicle Type', record.vehicleType);
    detailRow('Fuel Type', record.fuelType);
  }
  detailRow('Submitted On', formatDate(record.createdAt));

  // Hero CO2 number
  doc.moveDown(1.2);
  const heroY = doc.y;
  doc.save();
  doc.roundedRect(50, heroY, doc.page.width - 100, 110, 12).fill('#E8F8EF');
  doc.fillColor(BRAND_DARK).font('Helvetica').fontSize(12).text('Total CO₂ Saved', 70, heroY + 18);
  doc.fillColor(BRAND_DARK).font('Helvetica-Bold').fontSize(40).text(`${record.co2Saved.toFixed(3)} kg`, 70, heroY + 38);
  doc.fillColor(TEXT_MUTED).font('Helvetica-Oblique').fontSize(10)
    .text('Equivalent to a meaningful contribution to a cleaner Rajasthan.', 70, heroY + 88);
  doc.restore();
  doc.y = heroY + 130;

  // Recommendations
  doc.fillColor(TEXT_DARK).font('Helvetica-Bold').fontSize(16).text('Sustainability Recommendations');
  doc.moveDown(0.4);
  doc.strokeColor(BRAND_GREEN).lineWidth(1).moveTo(50, doc.y).lineTo(doc.page.width - 50, doc.y).stroke();
  doc.moveDown(0.6);

  (recommendations || []).forEach((rec, i) => {
    if (doc.y > doc.page.height - 120) doc.addPage();
    doc.fillColor(BRAND_DARK).font('Helvetica-Bold').fontSize(12).text(`${i + 1}. ${rec.title}`);
    doc.fillColor(TEXT_DARK).font('Helvetica').fontSize(11).text(rec.body, { align: 'left' });
    doc.moveDown(0.6);
  });

  // Footer
  const footerY = doc.page.height - 60;
  doc.fillColor(TEXT_MUTED).fontSize(9).font('Helvetica')
    .text(`Generated on ${formatDate(new Date())}  •  Document ID: ${record._id}`, 50, footerY, {
      align: 'center',
      width: doc.page.width - 100,
    });
  doc.fillColor(BRAND_DARK).fontSize(9).text('CarbonWise · Rajasthan State Pollution Control Board', 50, footerY + 14, {
    align: 'center',
    width: doc.page.width - 100,
  });

  doc.end();
}

module.exports = { streamReport };
