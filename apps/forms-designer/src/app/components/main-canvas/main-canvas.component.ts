import { Component, inject, signal } from '@angular/core';

import { FormService } from '../../services/form.service';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatButtonModule } from '@angular/material/button';
import { FormEditorComponent } from './form-editor/form-editor.component';
import { FormPreviewComponent } from './form-preview/form-preview.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-main-canvas',
  standalone: true,
  imports: [
    MatButtonToggleModule,
    MatButtonModule,
    FormEditorComponent,
    FormPreviewComponent,
    MatIconModule,
  ],
  template: `
    <div class="relative h-[calc(100vh-150px)] overflow-y-auto p-6 pt-0">
      <!-- Main canvas container -->
      <div class="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div class="flex gap-2 items-center p-4 border-b border-gray-200">
          <span class="text-xl font-medium text-primary">Form Canvas</span>
          <mat-button-toggle-group
            [value]="activeTab()"
            (change)="setActiveTab($event.value)"
            hideSingleSelectionIndicator="true"
          >
            <mat-button-toggle value="editor">Editor</mat-button-toggle>
            <mat-button-toggle value="preview">Preview</mat-button-toggle>
          </mat-button-toggle-group>
          <div class="flex-1"></div>

          @if (activeTab() === 'editor') {
            <button
              class="compact-button"
              mat-flat-button
              (click)="formService.addRow()"
            >
              Add Row
              <mat-icon>add_circle</mat-icon>
            </button>
          }
        </div>

        <!-- Form Editor -->
        @if (activeTab() === 'editor') {
          <app-form-editor />
        } @else {
          <app-form-preview />
        }
      </div>
    </div>
  `,
  styles: `
    @use '@angular/material' as mat;

    mat-button-toggle-group {
      @include mat.button-toggle-overrides(
        (
          shape: 5px,
          height: 36px,
          selected-state-background-color: var(--mat-sys-primary),
          selected-state-text-color: var(--mat-sys-on-primary),
        )
      );
    }
  `,
})
export class MainCanvasComponent {
  formService = inject(FormService);
  activeTab = signal<'editor' | 'preview'>('editor');

  setActiveTab(tab: 'editor' | 'preview') {
    this.activeTab.set(tab);
  }
}
