import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-notas',
  standalone: true,
  imports: [],
  templateUrl: './notas.component.html',
  styleUrl: './notas.component.css'
})
export class NotasComponent {
  video: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    const videoId = "WHbWt5j19L0?si=eTeEgNDBwz4uWcpE"; // ID del video que quieres mostrar
    this.video = this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
  }

}
