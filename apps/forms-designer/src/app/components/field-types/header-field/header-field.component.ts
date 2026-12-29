import { Component, input } from '@angular/core';

import { FormField } from '../../../models/field.model';

@Component({
  selector: 'app-header-field',
  standalone: true,
  template: `
    <div class="mb-4">
      <h2 class="text-xl">{{ field().label }}</h2>
      @if (field().subheading) {
        <p class="text-gray-600">{{ field().subheading }}</p>
      }
    </div>
  `,
})
export class HeaderFieldComponent {
  field = input.required<FormField>();
}
