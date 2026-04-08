from fastapi import FastAPI, HTTPException
from backend.services.repo_service import clone_repo
from backend.agents.scout import scout_scan
from backend.agents.researcher import analyze
from backend.agents.scorer import calculate_score
from backend.agents.patcher import generate_patches
from backend.agents.exploit import generate_exploits
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from backend.report import generate_report

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for now)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Aegis-X running"}

@app.post("/scan")
def scan(repo_url: str):
    if not repo_url.startswith("http"):
        raise HTTPException(status_code=400, detail="Invalid repo URL")

    repo_path = clone_repo(repo_url)
    scan_results = scout_scan(repo_path)
    analysis = analyze(scan_results)
    score_data = calculate_score(scan_results)
    patches = generate_patches(scan_results)
    exploits = generate_exploits(score_data)


    return {
        "repo_path": repo_path,
        "analysis": analysis,
        "security": score_data,
        "patches": patches,
        "exploits": exploits
    }

@app.post("/report")
def generate_pdf_report(data: dict):
    file_path = generate_report(data)
    return FileResponse(
        file_path,
        media_type="application/pdf",
        filename="aegisx_report.pdf"
    )
