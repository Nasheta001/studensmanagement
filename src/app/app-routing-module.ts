import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainMenu } from './main-menu/main-menu';
import { StudentRegistration } from './student-registration/student-registration';
import { LecturerRegistration } from './lecturer-registration/lecturer-registration';
import { UnitRegistration } from './unit-registration/unit-registration';

const routes: Routes = [
  { path: "", component: MainMenu },
  { path: "studentregistration", component: StudentRegistration },
  { path: "unitregistration", component: UnitRegistration },
  { path: "lecturerregistration", component: LecturerRegistration }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
