import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { SkillComponent } from './components/skill/skill.component';
import { ContactComponent } from './components/contact/contact.component';
import { StadyComponent } from './components/stady/stady.component';
import { AboutMeComponent } from './components/about-me/about-me.component';
import { OthersSkilsComponent } from './components/others-skils/others-skils.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavegationBarComponent } from './components/navegation-bar/navegation-bar.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { OnboardingComponent } from './components/onboarding/onboarding.component';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { AppRoutingModule } from './app-routing.module';
import { MainPageComponent } from './components/main-page/main-page.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SkillComponent,
    ContactComponent,
    StadyComponent,
    AboutMeComponent,
    OthersSkilsComponent,
    FooterComponent,
    NavegationBarComponent,
    ProjectsComponent,
    MainPageComponent,
    OnboardingComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    SlickCarouselModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
