import { Routes } from '@angular/router';
import { ContactListComponent } from './contact-list/contact-list.component';
import { AddContactComponent } from './add-contact/add-contact.component';
import { UpdateContactComponent } from './update-contact/update-contact.component';

export const routes: Routes = [
    {
        path:"",component:ContactListComponent
    },
    {
       path:"create",component:AddContactComponent
    },
    {
        path:"update/:id",component:UpdateContactComponent
    }
];
