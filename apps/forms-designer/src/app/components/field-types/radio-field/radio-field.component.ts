import { Component, input } from '@angular/core';

import { MatRadioModule } from '@angular/material/radio';
import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-radio-field',
  standalone: true,
  imports: [MatRadioModule],
  template: `
    <div class="flex flex-col gap-2">
      <label class="text-gray-700">{{ field().label }}:</label>
      <mat-radio-group [required]="field().required">
        <div
          [class]="
            field().orientation === 'horizontal'
              ? 'flex gap-4'
              : 'flex flex-col gap-2'
          "
        >
          @if (field().options) {
            @for (option of field().options; track option.value) {
              <mat-radio-button [value]="option.value">{{
                option.label
              }}</mat-radio-button>
            }
          } @else {
            <mat-radio-button value="option1">Option 1</mat-radio-button>
            <mat-radio-button value="option2">Option 2</mat-radio-button>
            <mat-radio-button value="option3">Option 3</mat-radio-button>
          }
        </div>
      </mat-radio-group>
    </div>
  `,
})
export class RadioFieldComponent {
  field = input.required<FormField>();
}
