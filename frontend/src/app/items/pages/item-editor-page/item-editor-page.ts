import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/items';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { ItemForm } from '../../components/item-form/item-form';

@Component({
  selector: 'app-item-editor-page',
  imports: [ItemForm, RouterLink],
  templateUrl: './item-editor-page.html',
  styleUrl: './item-editor-page.css',
})

export class ItemEditorPage implements OnInit{
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly itemService = inject(ItemService);

  itemToEdit = signal< Item | null >(null);
  isLoading = signal(false);
  errorMessage = signal('');
  private itemId = '';

  ngOnInit(): void {
    this.itemId = this.route.snapshot.paramMap.get('id') ?? '';
    if (this.itemId) {
      this.loadItem();
    }
  }

  loadItem(): void{
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.itemService.getItem(this.itemId).pipe(finalize(()=> this.isLoading.set(false))).subscribe({
      next: (item) => this.itemToEdit.set(item),
      error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
    });
  }

  onItemSaved(): void{
    this.router.navigate(['/items']);
  }

  onEditCancelled(): void{
    if(this.itemId){
      this.router.navigate(['/item', this.itemId]);
      return;
    }
    this.router.navigate(['/items']);
  }

  private getErrorMessage(error: unknown): string{
    if(error instanceof HttpErrorResponse){
      if (error.status === 400){
        return 'The API could not find an Item with this ID.'
      }
      return 'The Item requested failed (HTTP ' + error.status + ').';
    }
    return 'The Item could not be loaded. Please try again.';
  }
}
