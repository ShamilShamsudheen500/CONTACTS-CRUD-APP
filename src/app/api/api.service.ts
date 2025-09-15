import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  server_url = "http://localhost:3000"

  constructor(private http:HttpClient) { }

  //createcontact
  createContactAPI(reqBody:any){
     return this.http.post(`${this.server_url}/createcontact`,reqBody)
  }

  //getallcontacts
  getAllContactsAPI(){
    return this.http.get(`${this.server_url}/getallusers`)
  }
  //getcontactbyid
  getContactsByIdAPI(id:any){
    return this.http.get(`${this.server_url}/finduser/${id}`)
  }

  //editcontact
  editContactsAPI(reqBody:any,id:any){
    return this.http.put(`${this.server_url}/edituserbyid/${id}`,reqBody)
  }

  //deletecontact
    deleteContactsAPI(id:any){
    return this.http.delete(`${this.server_url}/deleteuser/${id}`)
  }

  
}
