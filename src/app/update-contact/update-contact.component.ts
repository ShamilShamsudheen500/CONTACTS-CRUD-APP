import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServiceService } from '../api/api.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContactModel } from '../model/contactModel';

// Define interface for type safety

@Component({
  selector: 'app-update-contact',
  imports: [FormsModule,RouterLink],
  templateUrl: './update-contact.component.html',
  styleUrl: './update-contact.component.css'
})
export class UpdateContactComponent {
  contactId: string | null = null;
  contact :ContactModel = {}

 constructor(private api:ServiceService,private route:Router,private active:ActivatedRoute){}

 ngOnInit(){
  this.contactId = this.active.snapshot.paramMap.get('id')
   if (this.contactId) {
      this.getdetailById();
    }
  //this.getdetailById()
 }

getdetailById(){
  this.api.getContactsByIdAPI(this.contactId).subscribe((res=>{
    console.log(res);
    this.contact.firstName = res.firstName;
    this.contact.email = res.email;
    this.contact.phoneNumber = res.phoneNumber;
  }))
}

updatedata(){
  if(!this.contact.firstName || !this.contact.email || !this.contact.phoneNumber){
      console.log("All fields can't be empty");
     
    }
    this.api.editContactsAPI(this.contactId,this.contact).subscribe(()=>{
      this.route.navigateByUrl(('/'))
    })
}
 
}
