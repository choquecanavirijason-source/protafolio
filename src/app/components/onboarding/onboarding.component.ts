import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.css']
})

export class OnboardingComponent implements OnInit {
  @Output() onboardingComplete = new EventEmitter<void>();

  showLoader: boolean = true;
  loadingProgress: number = 0;
  loadingText: string = 'Loading';
  dots: string = '';

  private loadingTexts: string[] = [
    'Initializing',
    'Loading Assets',
    'Building Interface',
    'Almost Ready'
  ];

  constructor() {}

  ngOnInit(): void {
    this.startLoading();
  }

  private startLoading(): void {
    // Simular carga progresiva
    const duration = 3000; // 3 segundos
    const steps = 100;
    const interval = duration / steps;

    let currentStep = 0;
    const progressInterval = setInterval(() => {
      currentStep++;
      this.loadingProgress = currentStep;

      // Cambiar texto cada 25%
      const textProgress = Math.floor(currentStep / 25);
      if (textProgress < this.loadingTexts.length) {
        this.loadingText = this.loadingTexts[textProgress];
      }

      if (currentStep >= steps) {
        clearInterval(progressInterval);
        setTimeout(() => {
          this.showLoader = false;
          this.onboardingComplete.emit();
        }, 300);
      }
    }, interval);

    // Animar los puntos
    this.animateDots();
  }

  private animateDots(): void {
    setInterval(() => {
      if (this.dots.length >= 3) {
        this.dots = '';
      } else {
        this.dots += '.';
      }
    }, 400);
  }
}
