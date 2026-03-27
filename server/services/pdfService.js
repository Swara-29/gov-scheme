import PDFDocument from "pdfkit";

export function generatePDF(res, user, schemes) {
  const doc = new PDFDocument();

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=eligibility-report.pdf");

  doc.pipe(res);

  doc.fontSize(18).text("Government Scheme Eligibility Report", { align: "center" });
  doc.moveDown();

  doc.fontSize(12).text(`Name: ${user.name}`);
  doc.text(`Age: ${user.age}`);
  doc.text(`Income: ₹${user.income}`);
  doc.moveDown();

  schemes.forEach(s => {
    doc.text(`Scheme: ${s.name}`);
    doc.text(`Eligibility: ${s.percentage}%`);
    doc.text(`Official Site: ${s.officialLink}`);
    doc.moveDown();
  });

  doc.end();
}
