import { Component, input } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-buttons-field',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <div
      [class]="
        'flex gap-2 mt-4 ' +
        (field().alignment === 'right' ? 'justify-end' : 'justify-start')
      "
    >
      <button mat-flat-button>
        {{ field().label }}
      </button>
      @if (field().showCancelButton) {
        <button mat-button>Cancel</button>
      }
    </div>
  `,
})
export class ButtonsFieldComponent {
  field = input.required<FormField>();
}
