from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware
from app.routes.contactos_routes import router as contactos_router


app = FastAPI(
    title="API de Agenda de Contactos",
    description="Servicio web de ejemplo para publicar y administrar contactos",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def inicio():
    
    return {
        "mensaje": "Backend FastAPI de agenda de contactos funcionando correctamente"
    }


app.include_router(contactos_router)