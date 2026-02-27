import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { gsap } from 'gsap';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css']
})
export class ProjectDetailComponent implements OnInit {
  project: any;
  relatedProjects: any[] = [];

  projects = [
    {
      id: 1,
      title: 'Labgro',
      description: 'This project was developed for the UMSS university, with tecnologies like Angular, Laravel and JWT for the authentication. The project is a platform for the management of the Wherehouse and Produccion.',
      fullDescription: 'Labgro is a comprehensive warehouse and production management system designed for UMSS university. It features authentication with JWT tokens, real-time inventory tracking, production monitoring, and user role management. Built with Angular for the frontend and Laravel for the backend.',
      image: '/assets/labgroLogin.GIF',
      technologies: ['Angular', 'Laravel', 'JWT', 'MySQL'],
      link: 'https://labgro-umss.netlify.app/#/',
      github: 'https://github.com/franklinjunior23/labgro',
      year: '2021',
      category: 'web',
      team: 'UMSS Development Team',
      duration: '6 months',
      images: ['/assets/labgroLogin.GIF', '/assets/labgroLogin.GIF']
    },
    {
      id: 2,
      title: 'Prosic',
      description: 'This project was developed for the company OA FOODS, using technologies like Business Central integration, OneDrive integration, and other tools. The project is a discount system designed to streamline and automate discount management within the company.',
      fullDescription: 'Prosic is an advanced discount management system for OA FOODS that integrates with Microsoft Business Central and OneDrive. It automates discount application, manages pricing tiers, and provides real-time reporting. The system streamlines the entire discount workflow for enterprise-level operations.',
      image: '/assets/prosic.GIF',
      technologies: ['Angular', 'Laravel', 'Business Central', 'OneDrive', 'MySQL'],
      link: 'https://prosic1.buygreenfit.com/#/',
      github: 'https://github.com/franklinjunior23/prosic',
      year: '2024',
      category: 'enterprise',
      team: 'OA FOODS Development Team',
      duration: '8 months',
      images: ['/assets/prosic.GIF', '/assets/prosic.GIF']
    },
    {
      id: 3,
      title: 'Vinesense',
      description: 'Vinesense is a platform developed with Laravel and JavaScript, designed to analyze and optimize the distribution of vineyard-produced wines. The system helps track wine production, distribution, and consumption.',
      fullDescription: 'Vinesense provides comprehensive wine distribution analytics and optimization. It tracks production batches, manages distribution channels, and analyzes consumption patterns to help wineries optimize their supply chain. Real-time dashboards provide insights into market trends and inventory levels.',
      image: '/assets/vinesense.GIF',
      technologies: ['Laravel', 'JavaScript', 'MySQL', 'Chart.js'],
      link: 'https://vinesence.com/',
      github: 'https://github.com/franklinjunior23/vinesense',
      year: '2022',
      category: 'web',
      team: 'Vinesense Development Team',
      duration: '5 months',
      images: ['/assets/vinesense.GIF', '/assets/vinesense.GIF']
    },
    {
      id: 4,
      title: 'Mariolin',
      description: 'Marionil is an e-commerce platform built with Laravel and JavaScript, designed to facilitate online sales and manage stock efficiently.',
      fullDescription: 'Mariolin is a full-featured e-commerce platform offering online sales capabilities, inventory management, order processing, and customer management. It includes shopping cart functionality, payment gateway integration, and customer communication tools.',
      image: '/assets/mariolin.GIF',
      technologies: ['Laravel', 'JavaScript', 'MySQL', 'Stripe'],
      link: 'https://mariolin.net/',
      github: 'https://github.com/franklinjunior23/mariolin',
      year: '2023',
      category: 'web',
      team: 'Mariolin Development Team',
      duration: '4 months',
      images: ['/assets/mariolin.GIF', '/assets/mariolin.GIF']
    },
    {
      id: 5,
      title: 'PuntoVenta',
      description: 'This project was developed for several companies, with tecnologies like Php, Javascript. The project is a platform for the management of the Orders Sales, Wherehouse and sales.',
      fullDescription: 'PuntoVenta is an integrated sales and warehouse management system designed for retail and wholesale operations. It handles point-of-sale transactions, inventory control, warehouse operations, and sales reporting across multiple locations.',
      image: '/assets/logistica.GIF',
      technologies: ['PHP', 'JavaScript', 'MySQL', 'Bootstrap'],
      link: 'https://inventario.coderblend.com/',
      github: 'https://github.com/franklinjunior23/sistema-ventas',
      year: '2023',
      category: 'enterprise',
      team: 'PuntoVenta Development Team',
      duration: '6 months',
      images: ['/assets/logistica.GIF', '/assets/logistica.GIF']
    },
    {
      id: 6,
      title: 'Appgemglo',
      description: 'An ERP application developed using Flutter for the frontend and Laravel for the backend. The system manages payments, cash flow, sales, and electronic invoicing.',
      fullDescription: 'Appgemglo is a comprehensive ERP system providing business management capabilities including payments, cash flow tracking, sales management, and electronic invoicing. The mobile-first approach using Flutter ensures accessibility from any device.',
      image: '/assets/appgemglo.png',
      technologies: ['Flutter', 'Laravel', 'Firebase', 'MySQL'],
      link: 'https://drive.google.com/file/d/13EX3DKy4kegx3QO_2HBTFUokHNvardGz/view',
      github: 'https://github.com/franklinjunior23/appgemglo',
      year: '2022',
      category: 'mobile',
      team: 'Appgemglo Development Team',
      duration: '7 months',
      images: ['/assets/appgemglo.png', '/assets/appgemglo.png']
    },
    {
      id: 7,
      title: 'SoccerClub',
      description: 'An application developed in Flutter to manage a soccer school, allowing the administration of student registrations and payment control.',
      fullDescription: 'SoccerClub is a mobile application for managing soccer schools and academies. It handles student registrations, payment tracking, class scheduling, and coach management. Perfect for sports facilities and training academies.',
      image: '/assets/socerclub.png',
      technologies: ['Flutter', 'Firebase', 'Dart'],
      link: 'https://drive.google.com/file/d/13EX3DKy4kegx3QO_2HBTFUokHNvardGz/view',
      github: 'https://github.com/franklinjunior23/soccerclub',
      year: '2023',
      category: 'mobile',
      team: 'SoccerClub Development Team',
      duration: '3 months',
      images: ['/assets/socerclub.png', '/assets/socerclub.png']
    },
    {
      id: 8,
      title: 'Correspondencia',
      description: 'A web platform for document and procedure management, developed using Java Spring Boot and Angular.',
      fullDescription: 'Correspondencia is a comprehensive document and procedure management system for government organizations. It streamlines document workflows, tracking, and archival. Built with Spring Boot and Angular for robust performance.',
      image: '/assets/driver.GIF',
      technologies: ['Angular', 'Spring Boot', 'Java', 'PostgreSQL'],
      link: 'http://correspondencia.gobernaciondecochabamba.bo',
      github: 'https://github.com/franklinjunior23/correspondencia',
      year: '2024',
      category: 'enterprise',
      team: 'Correspondencia Development Team',
      duration: '9 months',
      images: ['/assets/driver.GIF', '/assets/driver.GIF']
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const projectId = +params['id'];
      this.project = this.projects.find(p => p.id === projectId);
      if (!this.project) {
        this.router.navigate(['/projects']);
      } else {
        this.loadRelatedProjects();
        this.animateContent();
      }
    });
  }

  loadRelatedProjects() {
    if (this.project) {
      this.relatedProjects = this.projects
        .filter(p => p.category === this.project.category && p.id !== this.project.id)
        .slice(0, 3);
    }
  }

  animateContent() {
    gsap.from('.project-header', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out'
    });
    gsap.from('.project-content', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
      ease: 'power2.out'
    });
  }

  goBack() {
    this.router.navigate(['/'], { queryParams: { scrollTo: 'otherskill', carouselId: this.project?.id } });
  }
}