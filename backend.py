from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://127.0.0.1:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Endereco(BaseModel):
    rua: Optional[str] = None
    cidade: Optional[str] = None
    estado: Optional[str] = None

db_pessoas = {
    1: {
        "id": 1,
        "nome": "Gideão Souza",
        "email": "gideao@exemplo.com",
        "endereco": {"rua": "Rua Antiga, 10", "cidade": "Cuiabá", "estado": "MT"}
    }
}

@app.get("/pessoas")
@app.get("/pessoas/")
async def buscar_pessoas():
    return list(db_pessoas.values())

@app.patch("/pessoas/{pessoa_id}/endereco")
@app.patch("/pessoas/{pessoa_id}/endereco/")
async def atualizar_endereco(pessoa_id: int, endereco_update: Endereco):
    if pessoa_id not in db_pessoas:
        raise HTTPException(status_code=404, detail="Pessoa não encontrada")

    db_pessoas[pessoa_id]["endereco"].update(endereco_update.dict(exclude_unset=True))
    return {"message": "Sucesso", "dados": db_pessoas[pessoa_id]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)