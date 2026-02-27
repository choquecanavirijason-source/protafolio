import { Component, HostListener, ViewChild, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { gsap } from 'gsap';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})

export class MainPageComponent implements OnInit, OnDestroy {
  currentSection = 'hello';
  isModalOpen = false; 
  isClosing = false;
  isRootRoute = true;
  showNav = false;
  private destroy$ = new Subject<void>();

  @ViewChild('menu') menu!: ElementRef;

  // Cierra el modal si se hace clic fuera de él
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const modal = document.querySelector('.modal-open');
    const button = document.querySelector('.menu-activador');
    const input = document.querySelector('#lanzador');

    if (this.isModalOpen && !modal?.contains(event.target as Node) && !button?.contains(event.target as Node) && event.target !== input) {
      this.toggleModal();
    }
  }

  scrollToSection(section: string, event?: Event) {
    document.querySelector('#' + section)?.scrollIntoView({ behavior: 'smooth' });
    const buttons = document.querySelectorAll('.nav-bullet');
    buttons.forEach(button => button.classList.remove('active'));

    if (event) {
      const clickedButton = event.currentTarget as HTMLElement;
      clickedButton.classList.add('active');
      return;
    }

    const sections = ['hello', 'aboutme', 'skill', 'otherskill', 'stady', 'contact'];
    const index = sections.indexOf(section);
    if (index >= 0 && buttons[index]) {
      buttons[index].classList.add('active');
    }
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(_event: Event) {
    const sections = ['hello', 'aboutme', 'skill', 'otherskill', 'stady', 'contact'];
    const scrollPosition = window.pageYOffset;

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const element = document.querySelector('#' + section) as HTMLElement;
       if (element && scrollPosition >= element.offsetTop - element.clientHeight / 3) {
          this.currentSection = section;
          const buttons = document.querySelectorAll('.nav-bullet');
          buttons.forEach(btn => btn.classList.remove('active'));
          if (buttons[i]) {
            buttons[i].classList.add('active');
          }
          break;
       }
    }
  }

  ngAfterViewInit() {
    if (this.menu) {
      gsap.set(this.menu.nativeElement, { x: '100%' });
    }
    // Mostrar el nav después de 2 segundos
    setTimeout(() => {
      this.showNav = true;
    }, 2000);
  }

  toggleMenu() {
    if (this.menu) {
      const isMenuOpen = gsap.getProperty(this.menu.nativeElement, 'x') === '0%';
      gsap.to(this.menu.nativeElement, { x: isMenuOpen ? '100%' : '0%', duration: 0.5 });
    }
  }

  toggleModal(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    if (this.isModalOpen) {
      this.isClosing = true;
      setTimeout(() => {
        this.isModalOpen = false;
        this.isClosing = false;
      }, 300);
    } else {
      this.isModalOpen = true;
    }
  }

  ngOnInit() {
    console.log('MainPageComponent ngOnInit() ejecutado');
    // Verificar ruta inicial
    this.checkRoute();

    // Suscribirse a cambios de ruta
    this.router.events
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.checkRoute();
      });

    // Detectar queryParams para scroll automático
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        if (params['scrollTo']) {
          setTimeout(() => {
            this.scrollToSection(params['scrollTo']);
          }, 300);
        }
      });
  }

  private checkRoute() {
    this.isRootRoute = this.router.url === '/';
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  constructor(private router: Router, private route: ActivatedRoute) {}
}
