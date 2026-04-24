// Importación de funciones core de Angular para manejar componentes y reactividad
import { Component, signal, computed } from '@angular/core';
// Importación de directivas comunes (como ngClass) y manejo de formularios
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Importación de módulos de Angular Material para la interfaz de usuario
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

// Definición de la estructura de datos (Interface) para una Actividad
export interface Actividad {
  id: number;
  nombre: string;
  materia: string;
  fecha: string;
  prioridad: 'Baja' | 'Media' | 'Alta';
  completada: boolean;
}

@Component({
  selector: 'app-root', // Nombre de la etiqueta HTML para usar este componente
  standalone: true,     // Indica que el componente es independiente (no requiere AppModule)
  imports: [            // Lista de dependencias necesarias para que el componente funcione
    CommonModule, FormsModule, MatToolbarModule, MatCardModule, 
    MatFormFieldModule, MatInputModule, MatSelectModule, 
    MatButtonModule, MatCheckboxModule, MatIconModule, MatButtonToggleModule
  ],
  templateUrl: './app.html', // Ruta al archivo de estructura HTML
  styleUrls: ['./app.scss']  // Ruta al archivo de estilos SCSS
})
export class App {
  // --- SIGNALS DE ESTADO ---
  // Signal que almacena el arreglo de actividades (fuente de verdad)
  actividades = signal<Actividad[]>([]);
  // Signal para controlar qué filtro está activo en la interfaz
  filtroActual = signal<string>('todas');

  // --- MODELO DEL FORMULARIO ---
  // Objeto vinculado mediante [(ngModel)] a los campos de texto del HTML
  nuevaActividad = {
    nombre: '',
    materia: '',
    fecha: '',
    prioridad: ''
  };

  // --- COMPUTED SIGNALS (Valores calculados automáticamente) ---
  // Calcula el número total de actividades registradas
  totalActividades = computed(() => this.actividades().length);
  // Filtra y cuenta cuántas actividades tienen 'completada' en falso
  pendientes = computed(() => this.actividades().filter(a => !a.completada).length);
  // Filtra y cuenta cuántas actividades tienen 'completada' en verdadero
  completadas = computed(() => this.actividades().filter(a => a.completada).length);

  // Genera una nueva lista basada en el filtro seleccionado (Todas, Pendientes o Completadas)
  actividadesFiltradas = computed(() => {
    const filtro = this.filtroActual(); // Lee el valor actual del filtro
    const lista = this.actividades();    // Lee la lista actual de actividades
    
    // Retorna la lista filtrada según la opción elegida
    if (filtro === 'pendientes') return lista.filter(a => !a.completada);
    if (filtro === 'completadas') return lista.filter(a => a.completada);
    return lista; // Por defecto retorna 'todas'
  });

  // --- MÉTODOS DE ACCIÓN ---
  
  // Función para crear y guardar una nueva actividad
  agregarActividad() {
    // Validación: Verifica que todos los campos del formulario tengan contenido
    if (this.nuevaActividad.nombre && this.nuevaActividad.materia && this.nuevaActividad.fecha && this.nuevaActividad.prioridad) {
      const nueva: Actividad = {
        id: Date.now(), // Genera un ID único basado en el tiempo actual
        nombre: this.nuevaActividad.nombre,
        materia: this.nuevaActividad.materia,
        fecha: this.nuevaActividad.fecha,
        prioridad: this.nuevaActividad.prioridad as any,
        completada: false // Por defecto, toda actividad nueva inicia como pendiente
      };

      // Actualiza el Signal agregando la nueva actividad al inicio del arreglo
      this.actividades.update(list => [nueva, ...list]);
      
      // Reinicia los campos del formulario para permitir una nueva captura
      this.nuevaActividad = { nombre: '', materia: '', fecha: '', prioridad: '' };
    }
  }

  // Función para remover una actividad de la lista usando su ID
  eliminarActividad(id: number) {
    // Filtra el arreglo para mantener solo las que NO coincidan con el ID recibido
    this.actividades.update(list => list.filter(a => a.id !== id));
  }

  // Función para cambiar el estado (Pendiente/Completada) de una actividad
  toggleCompletada(id: number) {
    // Mapea el arreglo y cambia el valor booleano 'completada' solo del objeto con el ID correcto
    this.actividades.update(list => 
      list.map(a => a.id === id ? { ...a, completada: !a.completada } : a)
    );
  }

  // Función para actualizar el valor del filtro desde los botones de la interfaz
  cambiarFiltro(nuevoFiltro: string) {
    this.filtroActual.set(nuevoFiltro);
  }
}