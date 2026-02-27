import { Component, AfterViewInit, ElementRef, Input, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-others-skils',
  templateUrl: './others-skils.component.html',
  styleUrls: ['./others-skils.component.css']
})
export class OthersSkilsComponent implements AfterViewInit, OnInit, OnDestroy {
 
  @Input()  currentSection: string = 'otherskill';
  @ViewChild('carusel', { static: true }) carusel!: ElementRef;
  
  images: string[] = [
    '/assets/proyects/aythem/aythem-index.png',
    '/assets/proyects/gu/gu-plataforma-inicio.png',
    '/assets/proyects/tcbolentin/tcboletin-home.png',
    '/assets/proyects/villabonita/villabonita-home.png',
    '/assets/proyects/fenixstore/fenix-dasboard.png',
    '/assets/proyects/oafoods/claim.png',
    '/assets/proyects/yaaps/yaaps-home.png',
    '/assets/proyects/comercial/comercial-home.png'
  ];

  titles: string[] = [
    'Aythem',
    'GuD',
    'TCBoletin',
    'VillaBonita',
    'FenixStore-Inventario',
    'OA-FOODS',
    'YAAPS',
    'COMERCIAL'
  ]

  imageTitles: string[] = [
    'Developed with React and Node.js, this project is a collaborative platform designed to optimize file and document management in Spain. The system enables seamless teamwork among multiple users and leverages Artificial Intelligence for automated data extraction..',
    'Built with React and Laravel, this on-demand service marketplace connects homeowners with skilled tradespeople—such as gardeners and plumbers—within specific local areas. Focused on the U.S. market, the platform streamlines the process of finding and hiring local professionals through a seamless, collaborative interface',
    'TC BOLETIN is a specialized currency tracking platform built with Laravel and React. It allows users to monitor real-time dollar exchange rates within specific geographic zones. By integrating an interactive map, the platform provides a visual overview of where to find the best exchange rates nearby.',
    'Developed with React JS and Laravel, this platform serves as an editable landing page for Villa Bonita. It features a dynamic management system to list and publish houses and buildings for sale. The architecture ensures a seamless user experience for buyers and an intuitive dashboard for the company. It combines a fast, responsive frontend with a robust and secure backend.',
    'This project was developed for several companies using PHP and JavaScript to create a comprehensive management platform. It functions as a robust POS (Point of Sale) system and a complete Inventory Management solution for real-time tracking. The platform streamlines Order Sales, Warehouse operations, and overall sales workflows. Its integrated architecture ensures seamless data flow between stock levels and customer transactions.',
    'This project was developed for OA Foods using Angular and Spring Boot, featuring deep integration with Outlook, Microsoft APIs, and Business Central. It is designed as a specialized system to manage and resolve claims across different warehouses. The platform streamlines communication and data synchronization between logistics operations and Microsoft’s enterprise ecosystem.',
    'This is a robust SaaS (Software as a Service) platform designed for the taxi industry, built using a modern stack of Flutter, React, and Firebase. The system provides a centralized solution for fleet management and real-time vehicle tracking, ensuring efficient urban mobility.',
    'This platform is a versatile management and listing system designed for both real-time property tracking and professional recruitment. It allows users to publish and browse properties for sale while simultaneously serving as a specialized job board to find qualified employees in specific sectors, such as mechanics and healthcare professionals.',
  ];

  imageDates: string[] = [
    '2025-2026',
    '2025',
    '2023',
    '2025',
    '2024',
    '2024',
    '2024',
    '2025',
  ];




  imageLinks: string[] = [
    'https://aythen.com/',
    'https://gud.zion-soft.com/',
    'https://prosic2.buygreenfit.com/',
    'https://www.villa-bonita.com/',
    'https://inventario.coderblend.com/',
    'https://prosic.buygreenfit.com/',
    'https://play.google.com/store/apps/details?id=com.kokotaxi.conductor&pcampaignid=web_share',
    'https://play.google.com/store/apps/details?id=com.chaski.comercial&pcampaignid=web_share'
  ];

  githubLinks: string[] = [
    'https://github.com/aythen3/facturagpt',
    'https://github.com/chaskydev2/plantilla',
    'https://github.com/coderblend2025/tcBoletin',
    'https://github.com/coderblend2025/villaBonita',
    'https://github.com/coderblend2025/fenixstorev1',
    'https://github.com/coderblend2025/villaBonita',
    'https://github.com/',
    'https://github.com/'
  ];

  projectIds: (string | number)[] = [1, 2, 3, 4, 5, 6, 7, 8];

  currentIndex: number = 0;
  loading: boolean = true;
  private destroy$ = new Subject<void>();
  isDisabled = true;
  constructor(private route: ActivatedRoute) {}


  ngOnInit() {
    this.preloadImages();

    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const targetId = params['carouselId'];
        if (targetId !== undefined && targetId !== null) {
          const index = this.projectIds.indexOf(Number(targetId));
          if (index >= 0 && index !== this.currentIndex) {
            this.currentIndex = index;
            this.loading = true;
            this.preloadImages();
          }
        }
      });
  }

  prevImage(): void {
    this.currentIndex = (this.currentIndex === 0) ? this.images.length - 1 : this.currentIndex - 1;
  }

  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  ngAfterViewInit() {
    // Lógica adicional si es necesario
    gsap.fromTo(this.carusel.nativeElement, 
      { opacity: 0, y: -200, scale: 0.8 },  // Comienza desde arriba y más pequeño
      { 
        opacity: 1, 
        y: 0,   // Se mueve a su posición original
        scale: 1,
        duration: 1.7, 
        ease: "power3.out",  // Hace la animación más natural
        scrollTrigger: {
          trigger: this.carusel.nativeElement,
          start: 'top 40%',  // Aparece más abajo para mejor visibilidad
          end: 'top 20%',
          scrub: true  // Transición más suave
        }
      }
    );
  }

  preloadImages() {
    this.images.forEach((image, index) => {
      const img = new Image();
      img.src = image;
      img.onload = () => {
        if (index === this.currentIndex) {
          this.loading = false;
        }
      };
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}