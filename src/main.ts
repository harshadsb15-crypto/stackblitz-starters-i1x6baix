import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  template: `
  <router-outlet></router-outlet>
  `,
  imports: [RouterOutlet],
  standalone: true,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App, {
  providers: [provideRouter(routes), provideHttpClient()],
});
