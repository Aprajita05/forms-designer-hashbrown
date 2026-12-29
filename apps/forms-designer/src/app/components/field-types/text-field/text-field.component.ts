import { Component, input } from '@angular/core';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-text-field',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule],
  template: `
    <mat-form-field appearance="outline" class="w-full">
      <mat-label>{{ field().label }}</mat-label>
      <input
        matInput
        [type]="field().inputType || 'text'"
        [placeholder]="field().placeholder"
        [required]="field().required"
      />
    </mat-form-field>
  `,
})
export class TextFieldComponent {
  field = input.required<FormField>();
}
