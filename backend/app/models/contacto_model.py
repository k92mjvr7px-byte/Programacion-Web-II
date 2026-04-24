from pydantic import BaseModel, EmailStr


class ContactoBase(BaseModel):
    
    nombre: str
    telefono: str
    correo: EmailStr
    categoria: str #


class ContactoCreate(ContactoBase):
    
    pass


class Contacto(ContactoBase):
    
    id: int


# Categorías válidas para contactos
CATEGORIAS_VALIDAS = ["personal", "trabajo", "familia"]