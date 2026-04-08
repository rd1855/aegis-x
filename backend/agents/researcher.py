import os
import json


# 🔑 create client ONLY when needed (fix for env issue)
def get_client():
    from openai import OpenAI
    return OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


SYSTEM_PROMPT = """
You are a cybersecurity expert.

Analyze scan results and return:
- summary
- critical issues
- exploit chains
- recommendations

Return JSON only.
"""


def analyze(scan_results):
    try:
        client = get_client()

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": json.dumps(scan_results)}
            ],
            temperature=0.2
        )

        return json.loads(response.choices[0].message.content)

    except Exception as e:
        return {
            "summary": "AI analysis unavailable (quota or API issue)",
            "critical_issues": [],
            "exploit_chains": [],
            "recommendations": [],
            "error": str(e)
        }