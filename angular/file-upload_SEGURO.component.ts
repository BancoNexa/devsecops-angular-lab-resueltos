// file-upload_SEGURO.component.ts
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-file-upload-seguro',
  template: `
    <h3>Cargar documento</h3>
    <input type='file' (change)='onFileSelected($event)' />
    <p *ngIf='error' style='color:red'>{{ error }}</p>
  `
})
export class FileUploadSeguroComponent {
  error = '';
  private allowedTypes = ['image/png', 'image/jpeg', 'application/pdf'];
  private maxSize = 5 * 1024 * 1024; // 5 MB

  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    // ✅ Validación de tipo
    if (!this.allowedTypes.includes(file.type)) {
      this.error = 'Tipo de archivo no permitido.';
      return;
    }
    // ✅ Validación de tamaño
    if (file.size > this.maxSize) {
      this.error = 'El archivo excede el tamaño máximo permitido (5MB).';
      return;
    }
    const formData = new FormData();
    formData.append('file', file);

    this.http.post('/api/uploads', formData).subscribe({
      next: () => this.error = '',
      error: () => this.error = 'Error al cargar el archivo.'
    });
  }
}