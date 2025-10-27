import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatApiService {

  constructor(private http: HttpClient) { }
  
  getChat(idTicket:string | null): Observable<any> {
    const api: string = `http://127.0.0.1:8000/api/allChat/${idTicket}`;
    return this.http.get(api);
  }

  sendMessage(data:FormData):Observable<any>{
    const api: string = 'http://127.0.0.1:8000/api/sendMessage'
    return this.http.post(api,data)
  }
  
  sendResponse(data:FormData):Observable<any>{
    const api: string = 'http://127.0.0.1:8000/api/sendResponse'
    return this.http.post(api,data)
  }
}
