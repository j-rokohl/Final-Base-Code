import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Item, ItemsApiResponse, ItemInput, ItemApiResponse } from '../models/items';

const ITEMS_API_URL = 'http://localhost:3000/api/items/';

@Injectable({providedIn: 'root'})
export class ItemService {
    private readonly http = inject(HttpClient);

    getItems(): Observable<Item []> {
        return this.http
        .get<ItemsApiResponse>(ITEMS_API_URL)
        .pipe(map((response)=> response.data.items));
    }

    getItem(id: string): Observable<Item> {
        return this.http.get<ItemApiResponse>(ITEMS_API_URL + id)
        .pipe(map((response)=> response.data.item));
    }

    createItem(itemInput: ItemInput): Observable<Item> {
        return this.http
        .post<ItemApiResponse>(ITEMS_API_URL, itemInput)
        .pipe(map((response)=> response.data.item));
    }

    updateItem(id: string, itemInput: ItemInput): Observable<Item> {
        return this.http
        .patch<ItemApiResponse>(`${ITEMS_API_URL}${id}`, itemInput)
        .pipe(map((response)=> response.data.item));
    }

    deleteItem(id: string): Observable<void> {
        return this.http.delete<void>(ITEMS_API_URL + id);
    }
}