import { Routes } from '@angular/router';
import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { adminGuard } from './guards/admin.guard';
import { agentGuard } from './guards/agent.guard';
import { CustomerDashboardComponent } from './customer/customer-dashboard/customer-dashboard.component';
import { authGuard } from './guards/auth.guard';
import { MypoliciesComponent } from './customer/mypolicies/mypolicies.component';
import { PaymentsComponent } from './customer/payments/payments.component';
import { CustomerClaimsComponent } from './customer/customer-claims/customer-claims.component';
import { CustomerPoliciesComponent } from './admin/customer-policies/customer-policies.component';
import { ClaimsComponent } from './admin/claims/claims.component';
import { AgentDashboardComponent } from './agent/agent-dashboard/agent-dashboard.component';
import { AgentcustomerclaimsComponent } from './agent/agentcustomerclaims/agentcustomerclaims.component';
import { AuditRecordsComponent } from './admin/audit-records/audit-records.component';
import { AllcustomerclaimsComponent } from './agent/allcustomerclaims/allcustomerclaims.component';
export const routes: Routes = [

    {path: 'signup', component: SignupComponent},    
    {path: 'login', component: LoginComponent},
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'about', component: AboutComponent},
    {path: 'contact', component: ContactComponent},
    {path: 'admin' , component:AdminDashboardComponent ,  canActivate: [adminGuard]},
    {path: 'agent' , component:AgentDashboardComponent ,  canActivate: [agentGuard]},
    {path: 'customer' , component:CustomerDashboardComponent ,  canActivate: [authGuard]},
    {path: 'mypolicies',component: MypoliciesComponent, canActivate: [authGuard]},
    {path: 'payments', component: PaymentsComponent, canActivate: [authGuard]},
    {path: 'myclaims', component: CustomerClaimsComponent, canActivate: [authGuard]},
    {path: 'allpurchasedpolicies' , component: CustomerPoliciesComponent, canActivate: [adminGuard]},
    {path: 'customer-claims', component: ClaimsComponent, canActivate: [adminGuard]},
    {path: 'agent-customer-claims' , component: AgentcustomerclaimsComponent, canActivate: [agentGuard]},
    {path: 'audit-records', component: AuditRecordsComponent , canActivate: [adminGuard]},
    {path: 'allcustomerclaims', component: AllcustomerclaimsComponent , canActivate: [agentGuard]}
];

