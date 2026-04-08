import os
import uuid

BASE_PATH = "C:\\temp\\aegisx"

def clone_repo(repo_url: str):
    os.makedirs(BASE_PATH, exist_ok=True)

    repo_path = os.path.join(BASE_PATH, str(uuid.uuid4()))

    from git import Repo
    Repo.clone_from(repo_url, repo_path)

    return repo_path