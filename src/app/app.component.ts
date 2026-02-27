import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'portafolio';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Escuchar query parameters para hacer scroll a sección
    this.route.queryParams.subscribe(params => {
      if (params['scrollTo']) {
        // Esperar a que el contenido se renderice
        setTimeout(() => {
          this.scrollToSection(params['scrollTo']);
        }, 500);
      }
    });
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  onOnboardingComplete(): void {
    console.log('Preloader completado');
  }
}