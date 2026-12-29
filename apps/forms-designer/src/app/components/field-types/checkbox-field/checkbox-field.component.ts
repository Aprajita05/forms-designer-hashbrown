import { Component, input } from '@angular/core';

import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-checkbox-field',
  standalone: true,
  imports: [MatCheckboxModule],
  template: `
    <mat-checkbox [required]="field().required">
      {{ field().label }}
    </mat-checkbox>
  `,
})
export class CheckboxFieldComponent {
  field = input.required<FormField>();
}
