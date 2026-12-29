import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  CdkDrag,
  CdkDragPreview,
  CdkDragPlaceholder,
} from '@angular/cdk/drag-drop';
import { FieldTypeDefinition } from '../../../models/field.model';

@Component({
  selector: 'app-field-button',
  standalone: true,
  imports: [MatIconModule, CdkDrag, CdkDragPlaceholder],
  template: `
    <button
      class="w-full p-3 border border-gray-200 hover:border-primary hover:shadow-md transition-shadow duration-200 rounded-lg flex items-center gap-3 cursor-pointer"
      cdkDrag
      [cdkDragData]="field()"
      (cdkDragStarted)="whileDragging.set(true)"
      (cdkDragEnded)="whileDragging.set(false)"
    >
      <div
        class="rounded-md bg-primary-container flex items-center justify-center p-1"
      >
        <mat-icon class="scale-75 !text-primary">{{ field().icon }}</mat-icon>
      </div>
      <span>{{ field().label }}</span>

      <!-- Placeholder of the element -->
      <div *cdkDragPlaceholder></div>
    </button>
    @if (whileDragging()) {
      <div
        class="w-full p-3 border border-gray-200 rounded-lg flex items-center gap-3"
      >
        <div
          class="rounded-md bg-blue-100 flex items-center justify-center p-1"
        >
          <mat-icon class="scale-75">{{ field().icon }}</mat-icon>
        </div>

        <span>{{ field().label }}</span>
      </div>
    }
  `,
})
export class FieldButtonComponent {
  field = input.required<FieldTypeDefinition>();
  whileDragging = signal(false);
}
