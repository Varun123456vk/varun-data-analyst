import { jsPDF } from "jspdf";

export function generateResumePDF(preview = false) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // ---------- Header ----------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(0, 0, 0);
  doc.text("VARUN KUMAR H G", margin, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text("Data Analyst  ·  Ballari, Karnataka", margin, y);
  y += 13;
  doc.text(
    "+91 63622 48382  ·  varunvaruvk@gmail.com",
    margin,
    y
  );
  y += 13;
  doc.setTextColor(30, 30, 30);
  doc.text(
    "linkedin.com/in/varunkumar-data-analyst   ·   github.com/Varun123456vk",
    margin,
    y
  );
  y += 18;

  // divider
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  // ---------- helper ----------
  const section = (title: string) => {
    if (y > 760) {
      doc.addPage();
      y = margin;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), margin, y);
    y += 6;
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.8);
    doc.line(margin, y, margin + 40, y);
    y += 14;
  };

  const paragraph = (text: string, opts: { bold?: boolean; size?: number; color?: [number, number, number]; lh?: number } = {}) => {
    const { bold = false, size = 10, color = [55, 55, 55] as [number, number, number], lh = 13 } = opts;
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth);
    lines.forEach((line: string) => {
      if (y > 800) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += lh;
    });
  };

  const bullet = (text: string) => {
    const lh = 13;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(55, 55, 55);
    const lines = doc.splitTextToSize(text, contentWidth - 14);
    lines.forEach((line: string, i: number) => {
      if (y > 800) {
        doc.addPage();
        y = margin;
      }
      if (i === 0) doc.text("•", margin, y);
      doc.text(line, margin + 12, y);
      y += lh;
    });
  };

  const gap = (n = 8) => (y += n);

  // ---------- SUMMARY ----------
  section("Summary");
  paragraph(
    "Aspiring Data Analyst with hands-on internship experience building Power BI / Tableau dashboards and automating SQL workflows. Skilled in Python and SQL, with 3+ end-to-end analytics projects spanning 90K+ records. Delivered 20% faster reporting cycles and 30% reduction in manual effort at Carvita Technologies. Seeking full-time Data Analyst roles to drive data-driven decision-making."
  );
  gap(10);

  // ---------- EXPERIENCE ----------
  section("Experience");
  paragraph("Data Analyst Intern  ·  Carvita Technologies Pvt Ltd, Bengaluru", { bold: true, color: [0, 0, 0] });
  paragraph("Jul 2025 — Oct 2025", { color: [110, 110, 110] });
  gap(4);
  bullet("Designed Power BI and Tableau dashboards that reduced reporting turnaround time by 20%.");
  bullet("Partnered with senior analysts to streamline workflows, improving data accuracy in weekly reports.");
  bullet("Automated SQL queries for KPI generation, cutting manual effort by 30%.");
  bullet("Collaborated with senior analysts to improve reporting workflows and performance metrics.");
  gap(10);

  // ---------- EDUCATION ----------
  section("Education");
  paragraph("Master's in Computer Application  ·  Ballari Institute of Technology (BITM)", { bold: true, color: [0, 0, 0] });
  paragraph("Nov 2025 — Oct 2027  ·  CGPA: 8.7  ·  Ballari, Karnataka", { color: [110, 110, 110] });
  gap(6);
  paragraph("Bachelor's in Computer Application  ·  Govt Technology Management College (SGRCM)", { bold: true, color: [0, 0, 0] });
  paragraph("Jul 2021 — Oct 2024  ·  CGPA: 8.3  ·  Ballari, Karnataka", { color: [110, 110, 110] });
  gap(10);

  // ---------- SKILLS ----------
  section("Skills");
  const skills: [string, string][] = [
    ["Programming", "Python, SQL (MySQL)"],
    ["Data Analytics", "Pandas, NumPy, Data Cleaning, EDA, Statistical Analysis, Data Validation"],
    ["Visualization", "Power BI (DAX, Data Modeling), Tableau, Matplotlib, Seaborn"],
    ["Tools", "Advanced Excel (Pivot Tables, VLOOKUP, Charts), Google Sheets, Git / GitHub"],
    ["Cloud (Pursuing)", "AWS S3, Redshift, Athena, Glue, Snowflake"],
    ["Soft Skills", "Analytical Thinking, Teamwork, Time Management, Data Presentation, Report Writing"],
  ];
  skills.forEach(([k, v]) => {
    if (y > 800) {
      doc.addPage();
      y = margin;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(k + ":", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(55, 55, 55);
    const lines = doc.splitTextToSize(v, contentWidth - 110);
    lines.forEach((line: string, i: number) => {
      doc.text(line, margin + 110, y + i * 13);
    });
    y += Math.max(13, lines.length * 13) + 2;
  });
  gap(10);

  // ---------- PROJECTS ----------
  section("Projects");

  paragraph("Bank Loan Analysis  ·  SQL, Tableau", { bold: true, color: [0, 0, 0] });
  paragraph("github.com/Varun123456vk/Bank-Loan-Dashboard", { color: [80, 80, 180] });
  gap(2);
  bullet("Built interactive dashboards analysing 90,000+ loan applications.");
  bullet("Identified trends in borrower demographics, loan purpose and loan quality.");
  bullet("Improved reporting efficiency by 15%.");
  gap(6);

  paragraph("IPL Performance 2008 — 2024  ·  Power BI (DAX), Excel, Statistics", { bold: true, color: [0, 0, 0] });
  gap(2);
  bullet("Developed multi-season dashboard analyzing 17 seasons and 950+ matches.");
  bullet("Used Power Query for data cleaning, transformation and modelling.");
  bullet("Visualized KPIs: season winners, venue trends, top run-scorers, match outcomes.");
  bullet("Toss-winning teams had a 52% win rate, with venue as a key deciding factor.");
  gap(6);

  paragraph("Mobile Sales Analysis  ·  Pandas, Power BI (DAX)", { bold: true, color: [0, 0, 0] });
  paragraph("github.com/Varun123456vk/Mobile-Sales-Dashboard", { color: [80, 80, 180] });
  gap(2);
  bullet("Analyzed 3,800+ e-commerce transactions across brands and regions.");
  bullet("Identified marketing-driven trends across brand, model and year.");
  bullet("Dynamic filters enabled 15.7% faster insight delivery.");
  gap(10);

  // ---------- CERTIFICATIONS ----------
  section("Certifications");
  bullet("Data Analytics — Fortune Cloud Technologies, Bengaluru");
  bullet("Data Analytics Job Simulation — Deloitte Australia (Forage)");
  bullet("Power BI — Microsoft (SimpliLearn)");
  bullet("Data Visualization with Python — IBM (Cognitive Class)");

  // ---------- Footer ----------
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Varun Kumar H G  ·  Data Analyst  ·  Page ${i} / ${pageCount}`,
      margin,
      doc.internal.pageSize.getHeight() - 20
    );
  }

  if (preview) {
    const url = doc.output("bloburl");
    window.open(url, "_blank");
  } else {
    doc.save("Varun_Kumar_HG_Resume.pdf");
  }
}
