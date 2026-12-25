
import { Routes } from '@angular/router';

import { Home } from './home/home';
import { TrainingCenters } from './training-centers/training-centers';
import { Trainers } from './trainers/trainers';

import { Admin } from '../Admin Dashboard/admin/admin';
import { ManageTrainers } from '../Admin Dashboard/admin/manage-trainers/manage-trainers';
import { ManageCenters } from '../Admin Dashboard/manage-centers/manage-centers';

import { CenterDashboard } from '../center/center-dashboard/center-dashboard';
import { ManageStudents } from '../center/center-dashboard/manage-students/manage-students';
import { ManageCourses } from '../center/manage-courses/manage-courses';
import { AssociatedTrainers } from '../center/associated-trainers/associated-trainers';
import { CenterLayout } from '../center/center-layout/center-layout';
import {Trainer} from './trainer/trainer';
import { TrainerDashboard } from './trainer/pages/trainer-dashboard/trainer-dashboard';
import { MyCourses } from './trainer/pages/my-courses/my-courses';
import { MyStudents } from './trainer/pages/my-students/my-students';
import { MyCertificates } from './trainer/pages/my-certificates/my-certificates';
import { Certificates } from './center/certificates/certificates';
import { ManageCertificates } from './Admin Dashboard/admin/manage-certificates/manage-certificates';
import { PointsConfiguration } from '../Admin Dashboard/admin/points-configuration/points-configuration';
import { TrainerPointsRanking } from '../Admin Dashboard/admin/trainer-points-ranking/trainer-points-ranking';
import { Login } from './login/login';
import { Signup } from './singup/singup';
import { authGuard } from './services/auth.guard';
export const routes: Routes = [

  // Public Pages
  { path: '', component: Home },
  { path: 'training-centers', component: TrainingCenters },
  { path: 'trainers', component: Trainers },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },

  // Admin Pages
  
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/manage-trainers',
    component: ManageTrainers,
    canActivate: [authGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/manage-centers',
    component: ManageCenters,
    canActivate: [authGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/certificates',
    component: ManageCertificates,
    canActivate: [authGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/points',
    component: PointsConfiguration,
    canActivate: [authGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/trainer-points-ranking',
    component: TrainerPointsRanking,
    canActivate: [authGuard],
    data: { roles: ['Admin'] }
  },
  // Training Center Portal
  
   {
  path: 'center',
  component: CenterLayout,
  canActivate: [authGuard],
  data: { roles: ['TrainingCenter'] },
  children: [

      {
        path: '',
        component: CenterDashboard
      },

      {
        path: 'students',
        component: ManageStudents
      },

      {
        path: 'courses',
        component: ManageCourses
      },

      {
        path: 'trainers',
        component: AssociatedTrainers
      },
     {
  path: 'certificates',
  component: Certificates
}
    ]
  },
  
{
  path: 'trainer',
  component: Trainer,
  canActivate: [authGuard],
  data: { roles: ['Trainer'] },
  children: [
      {
        path: '',
        component: TrainerDashboard
      },
      {
        path: 'courses',
        component: MyCourses 
      },
      {
        path: 'students',
        component: MyStudents
      },
      {
        path: 'certificates',
        component: MyCertificates
      }
    ]
  }
];


