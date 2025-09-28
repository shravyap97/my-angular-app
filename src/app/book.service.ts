import { Injectable } from '@angular/core';
import { Book } from './book';

import { HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private baseUrl='http://localhost:8080/api/books';

  constructor(private httpClient:HttpClient) { }

  getBooksList(): Observable<Book[]>{
    return this.httpClient.get<Book[]>( `${this.baseUrl}`);

  }

  createBook(book:Book): Observable<Object>{
    return this.httpClient.post(`${this.baseUrl}`,book);
  }

  getBookById(id:number):Observable<Book>{
    return this.httpClient.get<Book>(`${this.baseUrl}/${id}`);
  }

  updateBook(id:number,book:Book): Observable<Object>{
    return this.httpClient.put(`${this.baseUrl}/${id}`,book);

  }

  deleteBook(id:number): Observable<Object>{
    return this.httpClient.delete(`${this.baseUrl}/${id}`);
  }

  

  

 
}

  
