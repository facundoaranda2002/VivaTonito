import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-vinoacontar',
  standalone: true,
  imports: [],
  templateUrl: './vinoacontar.component.html',
  styleUrl: './vinoacontar.component.css'
})
export class VinoacontarComponent {

   video: SafeResourceUrl;
  
  constructor(private sanitizer: DomSanitizer) {
    const videoId = "WsQvVMh9w_0?si=pcpqrWw-pNljHR-j"; // ID del video que quieres mostrar
    this.video = this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
  }
}
