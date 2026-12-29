import { Component, inject } from '@angular/core';

import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormService } from '../../../services/form.service';
import { FormFieldComponent } from '../form-field/form-field.component';
import { FieldTypeDefinition, FormField } from '../../../models/field.model';

@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [DragDropModule, FormFieldComponent, MatButtonModule, MatIconModule],
  template: `
    <div class="p-4">
      @for (row of formService.rows(); track row.id) {
        <div
          class="relative ps-10 p-5 pt-2 bg-white rounded-lg mb-4 border-2 border-dashed border-gray-200"
          cdkDropList
          [cdkDropListData]="row.id"
          (cdkDropListDropped)="onDropInRow($event, row.id)"
          [cdkDropListOrientation]="'mixed'"
          [style.view-transition-name]="'row-' + row.id"
        >
          <!-- Row controls -->
          <div class="flex justify-between items-center">
            <div class="flex items-center gap-1">
              <span class="text-primary">Row</span>
            </div>
            <button
              mat-icon-button
              aria-label="Delete row"
              class="hover:!text-error hover:!bg-error-container/50"
              (click)="formService.removeRow(row.id)"
            >
              <mat-icon>close</mat-icon>
            </button>
          </div>

          <!-- Fields in the row -->
          <div class="flex gap-4 flex-wrap">
            @for (field of row.fields; track field.id) {
              <app-form-field
                class="flex-1"
                cdkDrag
                [cdkDragData]="field"
                [field]="field"
                [style.view-transition-name]="'field-' + field.id"
                [style.view-transition-class]="'field-transition'"
              />
            } @empty {
              <div
                class="bg-background w-full p-4 border border-dashed border-primary-container rounded text-center text-gray-400"
              >
                Drag and drop form elements here
              </div>
            }
          </div>

          <div
            class="absolute left-0 flex gap-0 flex-col top-1/2 -translate-y-1/2"
          >
            <button
              mat-icon-button
              aria-label="Move row up"
              (click)="formService.moveRowUp(row.id)"
              [disabled]="$first"
            >
              <mat-icon>keyboard_arrow_up</mat-icon>
            </button>
            <button
              mat-icon-button
              aria-label="Move row down"
              (click)="formService.moveRowDown(row.id)"
              [disabled]="$last"
            >
              <mat-icon>keyboard_arrow_down</mat-icon>
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class FormEditorComponent {
  formService = inject(FormService);

  onDropInRow(event: CdkDragDrop<string>, rowId: string) {
    // Case 1: Dropping from the sidebar (creating a new field)
    if (event.previousContainer.data === 'field-selector') {
      const fieldType = event.item.data as FieldTypeDefinition;
      const newField: FormField = {
        id: crypto.randomUUID(),
        type: fieldType.type,
        ...fieldType.defaultConfig,
      };

      this.formService.addField(newField, rowId, event.currentIndex);
      return;
    }

    // Case 2: Moving a field across or within rows in the canvas
    const dragData = event.item.data as FormField;
    const previousRowId = event.previousContainer.data as string;
    this.formService.moveField(
      dragData.id,
      previousRowId,
      rowId,
      event.currentIndex,
    );
  }
}
