import { Service } from '@angular/core';
import Swal from 'sweetalert2';

@Service()
export class AlertService {
  async confirmarBorrado(): Promise<boolean> {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d33',
    });
    return result.isConfirmed;
  }

  async confirmarGuardado(): Promise<boolean> {
    const result = await Swal.fire({
      title: '¿Estás listo?',
      text: 'Una vez guardado, se actualizarán los datos.',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#126917',
    });
    return result.isConfirmed;
  }

  exito(titulo: string, mensaje: string) {
    Swal.fire(titulo, mensaje, 'success');
  }

  error(mensaje: string, err: any) {
    const mensajes: Record<number, string> = {
      0: 'No se puede conectar con el servidor. Comprueba que esté encendido.',
      400: 'Los datos enviados no son válidos. Revisa el formulario.',
      404: 'No se ha encontrado el usuario. Puede que ya se haya eliminado.',
      409: 'Ya existe un usuario con esos datos. Asegurate que datos como el nombre de usuario sean únicos.',
      500: 'Ha ocurrido un error en el servidor. Inténtalo más tarde.',
    };

    Swal.fire(
      'Error',
      mensaje + ' (' + err.status + ') Detalles: ' + (mensajes[err.status] || ''),
      'error',
    );
  }

  cargando() {
    if (Swal.isVisible()) {
      return;
    }

    Swal.fire({
      title: 'Cargando...',
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => Swal.showLoading(),
    });
  }

  cerrarCargando() {
    if (Swal.isLoading()) {
      Swal.close();
    }
  }
}
