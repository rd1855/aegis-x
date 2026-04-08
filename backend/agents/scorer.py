import json


def calculate_score(scan_results):
    bandit = scan_results.get("bandit", {})
    trufflehog = scan_results.get("trufflehog", [])

    issues = []
    score = 100

    # 🔍 Bandit issues
    if "results" in bandit:
        for item in bandit["results"]:
            severity = item.get("issue_severity", "LOW")

            if severity == "HIGH":
                score -= 15
            elif severity == "MEDIUM":
                score -= 10
            else:
                score -= 5

            issues.append({
                "type": "code",
                "severity": severity,
                "issue": item.get("issue_text"),
                "file": item.get("filename")
            })

    # 🔑 TruffleHog issues (secrets = very critical)
    for secret in trufflehog:
        score -= 20
        issues.append({
            "type": "secret",
            "severity": "CRITICAL",
            "issue": "Hardcoded secret detected",
        })

    # Clamp score
    score = max(score, 0)

    # Risk level
    if score > 80:
        risk = "LOW"
    elif score > 50:
        risk = "MEDIUM"
    else:
        risk = "HIGH"

    return {
        "security_score": score,
        "risk_level": risk,
        "issues": issues
    }