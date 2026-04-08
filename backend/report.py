from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet

def generate_report(data, filename="report.pdf"):
    doc = SimpleDocTemplate(filename, pagesize=letter)
    styles = getSampleStyleSheet()

    content = []

    # TITLE
    content.append(Paragraph("AEGIS-X Security Report", styles["Title"]))
    content.append(Spacer(1, 12))

    security = data.get("security", {})

    # SUMMARY
    content.append(Paragraph(f"Security Score: {security.get('security_score')}", styles["Normal"]))
    content.append(Paragraph(f"Risk Level: {security.get('risk_level')}", styles["Normal"]))
    content.append(Spacer(1, 12))

    # ISSUES
    content.append(Paragraph("Detected Issues:", styles["Heading2"]))
    content.append(Spacer(1, 8))

    for issue in security.get("issues", []):
        content.append(Paragraph(f"- {issue.get('issue')} ({issue.get('severity')})", styles["Normal"]))
        content.append(Spacer(1, 6))

    doc.build(content)

    return filename