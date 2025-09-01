import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { AdDashboardComponent } from './components/ad-dashboard/ad-dashboard.component';
import { AdLoginComponent } from './components/ad-login/ad-login.component';
import { ComputerComponent } from './components/computer/computer.component';
import { UsersComponent } from './components/users/users.component';
import { GroupsComponent } from './components/groups/groups.component';
import { OusComponent } from './components/ous/ous.component';
import { GposComponent } from './components/gpos/gpos.component';
import { AdHealthComponent } from './components/ad-health/ad-health.component';
export const routes: Routes = [
    {
        path: '',
        component: AdLoginComponent
    },
    {
        path:'dashboard',
        component: AdDashboardComponent
    },
    {
        path:'computers',
        component: ComputerComponent
    },
    {
        path:'users',
        component: UsersComponent
    },
    {
        path:'groups',
        component: GroupsComponent
    },
    {
        path:'ous',
        component: OusComponent
    },
    {
        path:'gpos',
        component: GposComponent
    },
    {
        path:'health',
        component: AdHealthComponent
    }
];
