def generate_patches(scan_results):
    bandit = scan_results.get("bandit", {})
    trufflehog = scan_results.get("trufflehog", [])

    patches = []

    # 🔐 Secret fixes (TruffleHog)
    for _ in trufflehog:
        patches.append({
            "issue": "Hardcoded secret detected",
            "fix": "Move secrets to environment variables",
            "example_fix": {
                "before": 'API_KEY = "your_secret_key"',
                "after": 'import os\nAPI_KEY = os.getenv("API_KEY")'
            }
        })

    # 🔍 Code issues (Bandit)
    if "results" in bandit:
        for item in bandit["results"]:
            issue_text = item.get("issue_text", "")
            severity = item.get("issue_severity", "LOW")

            fix = "Review code manually"

            # Basic intelligent fixes
            if "subprocess" in issue_text.lower():
                fix = "Avoid shell=True, use safe subprocess calls"

            elif "pickle" in issue_text.lower():
                fix = "Avoid pickle, use json instead"

            elif "hashlib" in issue_text.lower():
                fix = "Use secure hashing like bcrypt or argon2"

            patches.append({
                "issue": issue_text,
                "severity": severity,
                "fix": fix
            })

    return patches