import { Component, OnInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  selectedCategory: string = 'all';
  filteredProjects: any[] = [];

  projects = [
    {
      id: 1,
      title: 'Labgro',
      description: 'This project was developed for the UMSS university, with tecnologies like Angular, Laravel and JWT for the authentication. The project is a platform for the management of the Wherehouse and Produccion.',
      image: '/assets/labgroLogin.GIF',
      technologies: ['Angular', 'Laravel', 'JWT'],
      link: 'https://labgro-umss.netlify.app/#/',
      github: 'https://github.com/franklinjunior23/labgro',
      year: '2021',
      category: 'web'
    },
    {
      id: 2,
      title: 'Prosic',
      description: 'This project was developed for the company OA FOODS, using technologies like Business Central integration, OneDrive integration, and other tools. The project is a discount system designed to streamline and automate discount management within the company.',
      image: '/assets/prosic.GIF',
      technologies: ['Angular', 'Laravel', 'Business Central'],
      link: 'https://prosic1.buygreenfit.com/#/',
      github: 'https://github.com/franklinjunior23/prosic',
      year: '2024',
      category: 'enterprise'
    },
    {
      id: 3,
      title: 'Vinesense',
      description: 'Vinesense is a platform developed with Laravel and JavaScript, designed to analyze and optimize the distribution of vineyard-produced wines. The system helps track wine production, distribution, and consumption.',
      image: '/assets/vinesense.GIF',
      technologies: ['Laravel', 'JavaScript', 'MySQL'],
      link: 'https://vinesence.com/',
      github: 'https://github.com/franklinjunior23/vinesense',
      year: '2022',
      category: 'web'
    },
    {
      id: 4,
      title: 'Mariolin',
      description: 'Marionil is an e-commerce platform built with Laravel and JavaScript, designed to facilitate online sales and manage stock efficiently. It includes features for inventory control, order processing, and customer management.',
      image: '/assets/mariolin.GIF',
      technologies: ['Laravel', 'JavaScript', 'E-commerce'],
      link: 'https://mariolin.net/',
      github: 'https://github.com/franklinjunior23/mariolin',
      year: '2023',
      category: 'web'
    },
    {
      id: 5,
      title: 'PuntoVenta',
      description: 'This project was developed for several companies, with tecnologies like Php, Javascript. The project is a platform for the management of the Orders Sales, Wherehouse and sales.',
      image: '/assets/logistica.GIF',
      technologies: ['PHP', 'JavaScript', 'MySQL'],
      link: 'https://inventario.coderblend.com/',
      github: 'https://github.com/franklinjunior23/sistema-ventas',
      year: '2023',
      category: 'enterprise'
    },
    {
      id: 6,
      title: 'Appgemglo',
      description: 'An ERP application developed using Flutter for the frontend and Laravel for the backend. The system manages payments, cash flow, sales, and electronic invoicing, providing a comprehensive solution for business administration.',
      image: '/assets/appgemglo.png',
      technologies: ['Flutter', 'Laravel', 'ERP'],
      link: 'https://drive.google.com/file/d/13EX3DKy4kegx3QO_2HBTFUokHNvardGz/view',
      github: 'https://github.com/franklinjunior23/appgemglo',
      year: '2022',
      category: 'mobile'
    },
    {
      id: 7,
      title: 'SoccerClub',
      description: 'An application developed in Flutter to manage a soccer school, allowing the administration of student registrations and payment control.',
      image: '/assets/socerclub.png',
      technologies: ['Flutter', 'Firebase', 'Mobile'],
      link: 'https://drive.google.com/file/d/13EX3DKy4kegx3QO_2HBTFUokHNvardGz/view',
      github: 'https://github.com/franklinjunior23/soccerclub',
      year: '2023',
      category: 'mobile'
    },
    {
      id: 8,
      title: 'Correspondencia',
      description: 'A web platform for document and procedure management, developed using Java Spring Boot and Angular.',
      image: '/assets/driver.GIF',
      technologies: ['Angular', 'Spring Boot', 'Java'],
      link: 'http://correspondencia.gobernaciondecochabamba.bo',
      github: 'https://github.com/franklinjunior23/correspondencia',
      year: '2024',
      category: 'enterprise'
    }
  ];

  ngOnInit() {
    this.filteredProjects = this.projects;
    this.animateCards();
  }

  filterProjects(category: string) {
    this.selectedCategory = category;
    if (category === 'all') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(p => p.category === category);
    }
    // Re-animar las tarjetas después del filtro
    setTimeout(() => this.animateCards(), 100);
  }

  animateCards() {
    gsap.from('.project-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }
}
