import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ProyectDetailsRoutingModule } from './proyect-details-routing.module';

@NgModule({
  declarations: [
    ProjectDetailComponent
  ],
  imports: [
    CommonModule,
    ProyectDetailsRoutingModule
  ]
})
export class ProyectDetailsModule { }
