import { Component, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { FormField } from '../../../models/field.model';
import { FieldTypesService } from '../../../services/field-types.service';

@Component({
  selector: 'app-form-field-preview',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
  ],
  template: `
    <ng-container
      [ngComponentOutlet]="getFieldComponent(field().type)"
      [ngComponentOutletInputs]="{ field: field() }"
    ></ng-container>
  `,
  styles: ``,
})
export class FormFieldPreviewComponent {
  field = input.required<FormField>();
  fieldRegistry = inject(FieldTypesService);

  getFieldComponent(type: string) {
    const fieldDef = this.fieldRegistry.getFieldType(type);
    return fieldDef?.component || null;
  }
}
