import subprocess
import json


def run_bandit(repo_path: str):
    try:
        result = subprocess.run(
            ["bandit", "-r", repo_path, "-f", "json"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="ignore"
        )

        if result.stdout:
            return json.loads(result.stdout)
        else:
            return {"warning": "No output from bandit"}

    except Exception as e:
        return {"error": str(e)}


def run_trufflehog(repo_path: str):
    findings = []

    try:
        result = subprocess.run(
            ["trufflehog.exe", "filesystem", repo_path, "--json"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="ignore"
        )

        if not result.stdout:
            return {"warning": "No output from trufflehog"}

        for line in result.stdout.splitlines():
            try:
                findings.append(json.loads(line))
            except:
                continue

        return findings

    except Exception as e:
        return {"error": str(e)}


def scout_scan(repo_path: str):
    return {
        "bandit": run_bandit(repo_path),
        "trufflehog": run_trufflehog(repo_path)
    }