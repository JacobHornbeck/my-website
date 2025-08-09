import { Routes } from '@angular/router';
import { ResumeComponent } from './pages/resume/resume.component';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { ResumeV2Component } from './pages/resume-v2/resume-v2.component';
import { AllResumesComponent } from './pages/all-resumes/all-resumes.component';

export const routes: Routes = [
    { path: 'resumes', component: AllResumesComponent, children: [
        { path: 'v1', component: ResumeComponent },
        { path: 'v2', component: ResumeV2Component }
    ]},
    { path: '', component: HomepageComponent },
    { path: '*', redirectTo: '', pathMatch: 'full' }
];
