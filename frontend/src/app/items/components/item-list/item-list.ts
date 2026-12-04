import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item } from '../../models/items';
import { RouterLink } from '@angular/router';

@Component ({
    selector: 'app-item-list',
    standalone: true,
    imports: [CurrencyPipe, RouterLink],
    templateUrl: './item-list.html',
    styleUrl: 'item-list.css',
})

export class ItemList {
    @Input() items: Item[] = [];
    @Input() isLoading = false;
    @Input() errorMessage = '';
    @Input() deletingId: string | null = null;

    @Output() refreshRequested = new EventEmitter<void>();
    @Output() editRequested = new EventEmitter<Item>();
    @Output() deleteRequested = new EventEmitter<Item>();
}