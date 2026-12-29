import { Component, input } from '@angular/core';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-textarea-field',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule],
  template: `
    <mat-form-field appearance="outline" class="w-full">
      <mat-label>{{ field().label }}</mat-label>
      <textarea
        matInput
        [placeholder]="field().placeholder"
        [required]="field().required"
      ></textarea>
    </mat-form-field>
  `,
})
export class TextareaFieldComponent {
  field = input.required<FormField>();
}
