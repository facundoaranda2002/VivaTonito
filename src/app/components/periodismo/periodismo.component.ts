import { Component } from '@angular/core';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';

@Component({
  selector: 'app-periodismo',
  standalone: true,
  imports: [SafeUrlPipe],
  templateUrl: './periodismo.component.html',
  styleUrl: './periodismo.component.css'
})

export class PeriodismoComponent {

}
