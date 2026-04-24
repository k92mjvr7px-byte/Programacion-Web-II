from pydantic import BaseModel, EmailStr, field_validator

class ContactoBase(BaseModel):
    """
    Modelo base de un contacto.
    Este modelo contiene los campos que comparten tanto
    el contacto de entrada como el contacto de salida.
    """
    nombre: str
    telefono: str
    correo: EmailStr
    categoria: str = "personal"

    @field_validator('categoria')
    @classmethod
    def validar_categoria(cls, v: str) -> str:
        """
        Valida que la categoría sea una de las permitidas.
        """
        categorias_validas = ['personal', 'trabajo', 'familia']
        if v not in categorias_validas:
            raise ValueError(f'La categoría debe ser una de: {", ".join(categorias_validas)}')
        return v

class ContactoCreate(ContactoBase):
    """
    Modelo para crear un contacto.
    Hereda de ContactoBase, no incluye id
    porque lo genera el backend.
    """
    pass

class Contacto(ContactoBase):
    """
    Modelo completo de contacto, incluye el id.
    """
    id: int