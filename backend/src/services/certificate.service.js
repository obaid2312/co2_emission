const PDFDocument = require('pdfkit');

const BRAND_GREEN = '#6FCF97';
const BRAND_DARK = '#2F855A';
const BRAND_SAGE = '#A8E0BD';
const TEXT_DARK = '#1F2937';
const TEXT_MUTED = '#6B7280';

function formatDate(d) {
  const date = new Date(d);
  return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
}

function streamCertificate(res, { type, record }) {
  const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 40 });
  const filename = `CO2-Certificate-${record._id}.pdf`;

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  doc.pipe(res);

  const W = doc.page.width;
  const H = doc.page.height;

  // --- Background: white base + two soft radial gradients to mirror the website body ---
  doc.save();
  doc.rect(0, 0, W, H).fill('#FFFFFF');
  doc.restore();

  // Bloom A — top-left, brand green @ 18% alpha
  doc.save();
  const gradA = doc.radialGradient(-W * 0.1, -H * 0.1, 0, -W * 0.1, -H * 0.1, 620);
  gradA.stop(0, BRAND_GREEN, 0.18);
  gradA.stop(1, BRAND_GREEN, 0);
  doc.rect(0, 0, W, H).fill(gradA);
  doc.restore();

  // Bloom B — top-right, sage @ 22% alpha
  doc.save();
  const gradB = doc.radialGradient(W * 1.1, H * 0.1, 0, W * 1.1, H * 0.1, 540);
  gradB.stop(0, BRAND_SAGE, 0.22);
  gradB.stop(1, BRAND_SAGE, 0);
  doc.rect(0, 0, W, H).fill(gradB);
  doc.restore();

  // Subtle inner accent line
  doc.save();
  doc.lineWidth(0.75).strokeColor(BRAND_SAGE).rect(30, 30, W - 60, H - 60).stroke();
  doc.restore();

  // --- Header (centred) ---
  doc.fillColor(BRAND_DARK)
    .font('Helvetica-Bold')
    .fontSize(13)
    .text('Rajasthan State Pollution Control Board', 0, 65, { align: 'center', width: W });

  doc.fillColor(TEXT_MUTED)
    .font('Helvetica')
    .fontSize(10)
    .text('CarbonWise Sustainability Initiative', 0, 85, { align: 'center', width: W });

  // --- Title ---
  doc.fillColor(TEXT_DARK)
    .font('Helvetica-Bold')
    .fontSize(40)
    .text('CO₂ Emission Report', 0, 120, { align: 'center', width: W });

  // Title underline
  const underlineY = 175;
  doc.save();
  doc.strokeColor(BRAND_GREEN).lineWidth(2.5)
    .moveTo(W / 2 - 60, underlineY).lineTo(W / 2 + 60, underlineY).stroke();
  doc.restore();

  // --- Issued to block ---
  doc.fillColor(TEXT_MUTED).font('Helvetica').fontSize(12)
    .text('Issued to', 0, 200, { align: 'center', width: W });

  doc.fillColor(BRAND_DARK).font('Helvetica-Bold').fontSize(30)
    .text(record.username, 0, 222, { align: 'center', width: W });

  let cursorY = 262;
  if (record.factoryName) {
    doc.fillColor(TEXT_MUTED).font('Helvetica-Oblique').fontSize(12)
      .text(record.factoryName, 0, cursorY, { align: 'center', width: W });
    cursorY += 22;
  }

  // --- Lead line + hero number ---
  const sourceLabel = type === 'electricity' ? 'electricity conservation' : 'transportation efficiency';
  doc.fillColor(TEXT_DARK).font('Helvetica').fontSize(12)
    .text(
      `In recognition of CO₂ emissions prevented through ${sourceLabel}:`,
      0, cursorY + 8, { align: 'center', width: W }
    );

  doc.fillColor(BRAND_DARK).font('Helvetica-Bold').fontSize(48)
    .text(`${record.co2Saved.toFixed(3)} kg of CO₂`, 0, cursorY + 32, { align: 'center', width: W });

  // --- Equivalency + closing line ---
  const treesEquivalent = (record.co2Saved / 22).toFixed(2);
  const equivalencyY = cursorY + 95;

  doc.fillColor(TEXT_MUTED).font('Helvetica-Oblique').fontSize(11)
    .text(
      `Roughly equivalent to ${treesEquivalent} mature trees absorbing CO₂ for one full year.`,
      0, equivalencyY, { align: 'center', width: W }
    );

  doc.fillColor(TEXT_DARK).font('Helvetica').fontSize(11)
    .text(
      "This contribution is recorded on Rajasthan's public climate ledger and counts toward a measurably cleaner state.",
      80, equivalencyY + 18, { align: 'center', width: W - 160 }
    );

  // --- Footer row ---
  const sigY = H - 90;
  doc.save();
  doc.strokeColor(BRAND_SAGE).lineWidth(0.8);
  doc.moveTo(110, sigY).lineTo(270, sigY).stroke();
  doc.moveTo(W - 270, sigY).lineTo(W - 110, sigY).stroke();
  doc.restore();

  doc.fillColor(TEXT_MUTED).font('Helvetica').fontSize(10)
    .text('Date of Issue', 110, sigY + 6, { width: 160, align: 'center' });
  doc.fillColor(TEXT_DARK).font('Helvetica-Bold').fontSize(10)
    .text(formatDate(record.createdAt), 110, sigY + 20, { width: 160, align: 'center' });

  doc.fillColor(TEXT_MUTED).font('Helvetica').fontSize(10)
    .text('Authorised by', W - 270, sigY + 6, { width: 160, align: 'center' });
  doc.fillColor(TEXT_DARK).font('Helvetica-Bold').fontSize(10)
    .text('RSPCB · CarbonWise', W - 270, sigY + 20, { width: 160, align: 'center' });

  doc.fillColor(TEXT_MUTED).font('Helvetica').fontSize(8)
    .text(`Report ID: ${record._id}`, 0, H - 50, { align: 'center', width: W });

  doc.end();
}

module.exports = { streamCertificate };
