import { Component } from '@angular/core';
import { ServiceService } from '../api/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-contact',
  imports: [FormsModule],
  templateUrl: './add-contact.component.html',
  styleUrl: './add-contact.component.css'
})
export class AddContactComponent {

  contact = {
    firstName:'',
    email:'',
    phoneNumber:''
  }

  constructor(private api:ServiceService,private route:Router){}

  savedata(){
    console.log(this.contact);

    if(!this.contact.firstName || !this.contact.email || !this.contact.phoneNumber){
      console.log("All fields can't be empty");
     
    }
    this.api.createContactAPI(this.contact).subscribe((res=>{
        this.route.navigateByUrl('/')
    }))
    
  }
   
}
