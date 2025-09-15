import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ServiceService } from '../api/api.service';

@Component({
  selector: 'app-contact-list',
  imports: [RouterLink],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.css'
})
export class ContactListComponent {
    
   contactData:any = []

   ngOnInit(){
   this.getAllContacts()
    
   }


    constructor(private api:ServiceService,private route:Router){}


    getAllContacts(){
      this.api.getAllContactsAPI().subscribe((res:any)=>{
           console.log(res);
           this.contactData = res
           
      })
    }

    deleteContact(id:any){
       this.api.deleteContactsAPI(id).subscribe((res:any)=>{
        this.getAllContacts()
       })
    }
findContactById(editid: string) {
  console.log(editid); // This should log the userId
  this.route.navigate([`/update/${editid}`])
}

    
}
