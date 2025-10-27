import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TTicket } from '../utilities/type/ticket.Type';

@Injectable({
  providedIn: 'root'
})
export class AssistenApiServiceService {

  constructor(private http: HttpClient) { }

  getTicket(data:object): Observable<TTicket[]> {
    const api: string = `http://127.0.0.1:8000/api/allTickets`;
    return this.http.post<TTicket[]>(api,data);
  }
  
  getTicketAssistence(): Observable<TTicket[]> {
    const api: string = `http://127.0.0.1:8000/api/allTicketsAssistence`;
    return this.http.get<TTicket[]>(api);
  }

  sendRequest(data:FormData):Observable<any>{
    const api: string = `http://127.0.0.1:8000/api/sendRequest`;
    return this.http.post<any>(api,data);
  }
}
