import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { Router } from '@angular/router';
import { UsuariosService } from '../../services/usuarios-service';

@Component({
  selector: 'app-registro-screen',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  /* =========================
     Estado
     ========================= */
  public user: any = {};
  public errors: any = {};
  public isLoading = false;

  /* Password */
  public hide_1 = true;
  public inputType_1: 'password' | 'text' = 'password';
  public confirmPassword: string = '';

  /* Edades */
  public edades: Array<{ value: number }> = [];
  public gradosEstudio: string[] = [
  'Preparatoria',
  'Licenciatura',
  'Maestría',
  'Doctorado'
];

  constructor(
    private readonly router: Router,
    private usuariosService: UsuariosService
  ) {}

  ngOnInit(): void {
    // Initialization logic here
    //Vincular el esquema de usuario del servicio para inicializar el objeto user con las propiedades necesarias para el formulario de registro.
    // Esto asegura que el objeto user tenga la estructura correcta y facilita la validación posterior.
    this.user = this.usuariosService.esquemaUser();

    // Se inia el array de edades para el select del formulario de registro.
    this.llenarArrayEdades();
  }

  private llenarArrayEdades(): void {
    // Igual a su lógica original (18..80)
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  public terminosCondiciones(): void {
    // Aquí puede abrir modal / navegar / etc.
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public registrar(): void {
    // Lógica de registro aquí
    if (this.isLoading) return;

    // 1) Validación centralizada en UsuariosService
    this.errors = this.usuariosService.validarUsuario(this.user);

    //   Convertir a mayúsculas
  this.user.curp = this.user.curp?.toUpperCase();
  this.user.rfc = this.user.rfc?.toUpperCase();

  //    Validar CURP
  const curpRegex = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[A-Z0-9]{2}$/;
  if (!curpRegex.test(this.user.curp)) {
    this.errors.curp = 'CURP no válida';
  }

  //    Validar RFC
  const rfcRegex = /^[A-Z]{3,4}[0-9]{6}[A-Z0-9]{3}$/;
  if (!rfcRegex.test(this.user.rfc)) {
    this.errors.rfc = 'RFC no válido';

    // Confirmar contraseña
  if (this.user.password !== this.confirmPassword) {
    this.errors.password = 'Las contraseñas no coinciden';
  }

  // Grado de estudios
  if (!this.user.grado_estudios) {
    this.errors.grado_estudios = 'Selecciona un grado de estudios';
  }

  if (!this.user.estado) {
  this.errors.estado = 'Selecciona un estado';
}

  if (Object.keys(this.errors).length > 0) return;

  // Registro
  this.isLoading = true;


    // 2) Sin jQuery: si hay errores, se detiene
    if (Object.keys(this.errors).length > 0) return;

    // 3) Registro
    this.isLoading = true;

    //TODO: Aquí se llamaría al método de registro del servicio, pasando el objeto user.
    //TODO: Luego, se manejaría la respuesta (éxito o error) para mostrar mensajes al usuario o navegar a otra pantalla.

  }

  public goLogin(): void {
    this.router.navigate(['']); // ajuste según su app
  }

  public showPassword(): void {
    this.hide_1 = !this.hide_1;
    this.inputType_1 = this.hide_1 ? 'password' : 'text';
  }

}