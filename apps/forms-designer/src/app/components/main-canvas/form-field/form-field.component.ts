import { Component, input, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormService } from '../../../services/form.service';
import { FormFieldPreviewComponent } from '../form-field-preview/form-field-preview.component';
import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [
    MatIconModule,
    MatButtonModule,
    TitleCasePipe,
    FormFieldPreviewComponent,
  ],
  template: `
    <div
      class="bg-white p-4 pt-1 rounded-lg shadow-sm border border-gray-200 hover:border-primary cursor-pointer {{
        formService.selectedField()?.id === field().id
          ? 'border-primary! !bg-background'
          : ''
      }}"
      (click)="formService.setSelectedField(field().id)"
    >
      <div class="flex items-center justify-between mb-1">
        <span class="text-sm">{{ field().type | titlecase }}</span>
        <button
          mat-icon-button
          (click)="onDelete($event)"
          class="-mr-2 hover:!text-error hover:!bg-error-container/50"
        >
          <mat-icon>delete</mat-icon>
        </button>
      </div>

      <div class="cursor-pointer">
        <app-form-field-preview [field]="field()" />
      </div>
    </div>
  `,

  styles: ``,
})
export class FormFieldComponent {
  formService = inject(FormService);
  field = input.required<FormField>();

  onDelete(event: Event) {
    event.stopPropagation();
    this.formService.deleteField(this.field().id);
  }
}
