import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Shelter } from '../models/shelter.model';

@Injectable({
  providedIn: 'root'
})
export class ShelterService {

  private apiUrl = 'http://localhost:3000/shelters'; // AJUSTA SE NECESSÁRIO

  constructor(private http: HttpClient) {}

  getShelters(): Observable<Shelter[]> {
    return this.http.get<Shelter[]>(this.apiUrl);
  }

  createShelter(data: Shelter): Observable<Shelter> {
    return this.http.post<Shelter>(this.apiUrl, data);
  }
}