import { NgClass, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-florazul',
  standalone: true,
  imports: [NgFor],
  templateUrl: './florazul.component.html',
  styleUrl: './florazul.component.css'
})
export class FlorazulComponent {
  videos: SafeResourceUrl[] = [];
  
    constructor(private sanitizer: DomSanitizer) {
      const videoIds = [
        "CCpR2Jrosi0?si=N-6lak7MFIEBf7BX",
        "n7fzELpmESY?si=ZeHM8_5W37yV_yXl", // Video 2
        "NfsGjoJOB3Y?si=yk-FARPtfWrSYF9X"  // Video 3
      ];
      
      this.videos = videoIds.map(id =>
        this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${id}`)
      );
    }
}
