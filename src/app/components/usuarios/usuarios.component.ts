import { Component } from '@angular/core';
import { UsuarioResponse } from '../../models/Usuario.model';
import { DescripcionRoles, Roles } from '../../constants/Roles';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent {

  usuarios: UsuarioResponse[] = [
    {username: 'paquita', roles: [Roles.ADMIN]},
    {username: 'chente', roles: [Roles.USER]},
    {username: 'chester', roles: [Roles.ADMIN, Roles.USER]}
  ];

  trasformarRole(rol: string): string {
    return DescripcionRoles[rol as Roles] || 'Desconocido';
  }

  eliminarUsuario(username: string): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `El usuario ${username} será eliminado permanentemente.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(resultado => {
      if (resultado.isConfirmed) {
        this.usuarios = this.usuarios.filter(u => u.username !== username);
        Swal.fire('¡Eliminado!', `El usuario ${username} eliminado correctamente`, 'success');
      }
    });
  }
}
