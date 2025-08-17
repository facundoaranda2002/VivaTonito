import { NgClass, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-grabaciones',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './grabaciones.component.html',
  styleUrl: './grabaciones.component.css'
})
export class GrabacionesComponent {
  
}
