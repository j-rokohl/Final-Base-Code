import { Component, inject, OnInit, signal } from '@angular/core';
import { ItemService } from '../../services/item.service';
import { ItemList } from '../../components/item-list/item-list';
import { Item } from '../../models/items';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-item-list-page',
  standalone: true,
  imports: [ItemList],
  templateUrl: './item-list-page.html',
  styleUrl: './item-list-page.css',
})

export class ItemListPage implements OnInit{
  private readonly itemService = inject(ItemService)

  items = signal<Item[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  deleteErrorMessage = signal('');
  successMessage = signal('');
  deletingId = signal<string | null>(null);

  ngOnInit(): void{
    this.loadItems();
  }

  loadItems(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.deleteErrorMessage.set('');
    this.itemService
    .getItems()
    .pipe(finalize(()=> this.isLoading.set(false))).subscribe({
      next: (items) => this.items.set(items),
      error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }

  deleteItem(item: Item): void{
    const confirmed = window.confirm('Delete "' + item.name + '"? This cannot be undone.');
    if (!confirmed){
      return;
    }

    this.deletingId.set(item._id);
    this.deleteErrorMessage.set('');
    this.successMessage.set('');

    this.itemService.deleteItem(item._id).pipe(finalize(() => this.deletingId.set(null))).subscribe({
      next: () => {
        this.loadItems();
        this.successMessage.set( '"' + item.name +'" was deleted.');
      },
      error: (error: unknown) => this.deleteErrorMessage.set(this.getErrorMessage(error)),
    });
  }

  private getErrorMessage(error: unknown): string{
    if(error instanceof HttpErrorResponse){
      const apiMessage: unknown = error.error?.message;
      if (typeof apiMessage === 'string'){
        return apiMessage;
      }
      return 'The request failed (HTTP ' + error.status + '). Check the api and try again.';
    }
    return 'The request could not be loaded. Please try again.';
  }
}
