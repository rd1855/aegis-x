import streamlit as st
import requests

st.set_page_config(page_title="Aegis-X", layout="wide")

st.title("🛡️ Aegis-X Cyber Security AI")

repo_url = st.text_input("Enter GitHub Repo URL")

if st.button("Scan"):
    if repo_url:
        with st.spinner("Scanning repository..."):
            response = requests.post(
                "http://127.0.0.1:8000/scan",
                params={"repo_url": repo_url}
            )

            data = response.json()

            # 🔥 Security Score
            st.subheader("Security Score")
            score = data["security"]["security_score"]
            risk = data["security"]["risk_level"]

            col1, col2 = st.columns(2)
            col1.metric("Score", score)
            col2.metric("Risk Level", risk)

            # 🚨 Issues
            st.subheader("Detected Issues")
            for issue in data["security"]["issues"]:
                st.warning(f"{issue['severity']} - {issue['issue']}")

            # 🛠️ Patches
            st.subheader("Recommended Fixes")
            for patch in data["patches"]:
                st.info(patch["fix"])
                if "example_fix" in patch:
                    st.code(
                        f"Before:\n{patch['example_fix']['before']}\n\nAfter:\n{patch['example_fix']['after']}"
                    )

            # ⚔️ Exploits
            st.subheader("Attack Simulation")
            for exploit in data.get("exploits", []):
                st.error(exploit["name"])
                for step in exploit["steps"]:
                    st.write(f"→ {step}")
                st.write(f"Impact: {exploit['impact']}")