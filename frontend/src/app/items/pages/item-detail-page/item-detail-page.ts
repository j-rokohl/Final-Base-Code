import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/items';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-item-detail-page',
  imports: [RouterLink],
  templateUrl: './item-detail-page.html',
  styleUrl: './item-detail-page.css',
})
export class ItemDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly itemService = inject(ItemService);

  item = signal<Item | null>(null);
  isLoading = signal(true);
  errorMessage = signal('');
  private itemId = '';

  ngOnInit(): void {
    this.itemId = this.route.snapshot.paramMap.get('id') ?? '';
    if (!this.itemId) {
      this.errorMessage.set('The item ID is missing from this address.');
      this.isLoading.set(false);
      return;
    }
    this.loadItem();
  }

  loadItem(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.itemService.getItem(this.itemId).pipe(finalize(()=> this.isLoading.set(false))).subscribe({
      next: (item) => this.item.set(item),
      error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }

  private getErrorMessage(error: unknown): string{
    if(error instanceof HttpErrorResponse){
      if (error.status === 400){
        return 'The API could not find an Item with this ID.'
      }
      return 'The Item requested failed (HTTP ' + error.status + ').';
    }
    return 'The product could not be loaded. Please try again.';
  }
}
