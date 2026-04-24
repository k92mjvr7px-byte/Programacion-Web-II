

from app.models.contacto_model import Contacto



contactos_db: list[Contacto] = [
    Contacto(
        id=1,
        nombre="Casandra Moreno",
        telefono="9511234567",
        correo="CassMor@correo.com",
        categoria="personal"
    ),
    Contacto(
        id=2,
        nombre="Cristina López",
        telefono="9517654321",
        correo="CrisLop@correo.com",
        categoria="trabajo"
    ),
    Contacto(
        id=3,
        nombre="Rosa Ruiz",
        telefono="9519998888",
        correo="RosaRui@correo.com",
        categoria="familia"
    )
]