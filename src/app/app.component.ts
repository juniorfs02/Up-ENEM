import { Component } from '@angular/core';
import { DemoService } from './demo/demo.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(public demo: DemoService) {}
}
