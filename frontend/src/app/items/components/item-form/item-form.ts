import { Component, signal, OnChanges, inject, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Item, ItemInput } from '../../models/items';
import { ItemService } from '../../services/item.service';
import { finalize } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-item-form',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './item-form.html',
    styleUrl: './item-form.css',
})

export class ItemForm implements OnChanges {
    private readonly itemService = inject(ItemService);

    @Input() itemToEdit: Item | null = null;
    @Output() itemSaved = new EventEmitter<void>();
    @Output() editCancelled = new EventEmitter<void>();

    isSaving = signal(false);
    errorMessage = signal('');
    successMessage = signal('');

    itemForm = new FormGroup({
        name: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        description: new FormControl('', {
            nonNullable: true,
        }),
        category: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        price: new FormControl(0, {
            nonNullable: true,
            validators: [Validators.required, Validators.min(0)],
        }),
        photo: new FormControl('', {
            nonNullable: true,
        }),
    });

    ngOnChanges(changes: SimpleChanges): void {
        if (!changes['itemToEdit']) {
            return;
        }
        this.errorMessage.set('');

        if (this.itemToEdit) {
            this.successMessage.set('');
            this.itemForm.setValue({
                name: this.itemToEdit.name,
                description: this.itemToEdit.description ?? '',
                category: this.itemToEdit.category,
                price: this.itemToEdit.price,
                photo: this.itemToEdit.photo ?? '',
            })
        } else {
            this.resetForm();
        }
    }

    saveItem(): void {
        if (this.itemForm.invalid) {
            this.itemForm.markAllAsTouched();
            return;
        }

        this.errorMessage.set('');
        this.successMessage.set('');
        this.isSaving.set(true);


        const values = this.itemForm.getRawValue();
        const itemInput: ItemInput = {
            name: values.name.trim(),
            description: values.description.trim(),
            category: values.category.trim(),
            price: values.price,
            photo: values.photo.trim(),
        }

        const itemBeingEdited = this.itemToEdit;
        const saveRequest = itemBeingEdited ? this.itemService.updateItem(itemBeingEdited._id, itemInput) :
            this.itemService.createItem(itemInput);

        saveRequest.pipe(finalize(() => this.isSaving.set(false))).subscribe({
            next: () => {
                this.successMessage.set(itemBeingEdited ? "Item updated successfully." : "Item added successfully."
                );
                if (!itemBeingEdited) {
                    this.resetForm();
                }
                this.itemSaved.emit();
            },
            error: (error: unknown) => {
                this.errorMessage.set(this.getErrorMessage(error));
            }
        });
    }

    cancelEdit(): void {
        this.errorMessage.set('');
        this.successMessage.set('');
        this.editCancelled.emit();
    }

    clearMessages(): void {
        this.errorMessage.set('');
        this.successMessage.set('');
    }

    private resetForm(): void {
        this.itemForm.reset({
            name: '',
            description: '',
            category: '',
            price: 0,
            photo: '',
        })
    }

    private getErrorMessage(error: unknown): string {
        if (error instanceof HttpErrorResponse) {
            const apiMessage: unknown = error.error?.message;
            if (typeof apiMessage === 'string') {
                return apiMessage;
            }
            return `The save request failed (HTTP ${error.status}). Check the item details and API`;
        }
        return 'The item could not be saved. Please try again.';
    }
}
