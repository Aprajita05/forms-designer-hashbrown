import { Component } from '@angular/core';

import { MatIconModule } from '@angular/material/icon';
import { CdkDrag, DragDropModule } from '@angular/cdk/drag-drop';
import { FieldTypeDefinition } from '../../models/field.model';
import { FieldTypesService } from '../../services/field-types.service';
import { inject } from '@angular/core';
import { FieldButtonComponent } from './field-button/field-button.component';

@Component({
  selector: 'app-form-elements-menu',
  standalone: true,
  imports: [MatIconModule, DragDropModule, FieldButtonComponent],
  template: `
    <div
      class="p-4 bg-white rounded-lg h-[calc(100vh-150px)] overflow-y-auto border-r border-gray-200 shadow-sm"
    >
      <h2 class="text-xl font-medium mb-4 text-primary">Form Elements</h2>
      <div
        cdkDropList
        [cdkDropListEnterPredicate]="noDropAllowed"
        [cdkDropListData]="'field-selector'"
        cdkDropListSortingDisabled="true"
        class="flex flex-col gap-4 elements-menu"
      >
        @for (field of fieldTypes; track field.type) {
          <app-field-button [field]="field" />
        }
      </div>
    </div>
  `,
})
export class FormElementsMenuComponent {
  private fieldTypesService = inject(FieldTypesService);

  fieldTypes: FieldTypeDefinition[] = this.fieldTypesService.getAllFieldTypes();

  noDropAllowed(item: CdkDrag<any>): boolean {
    return false;
  }
}
