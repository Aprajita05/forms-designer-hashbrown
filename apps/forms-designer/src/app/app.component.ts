import { Component, inject } from '@angular/core';

import { FormElementsMenuComponent } from './components/form-elements-menu/form-elements-menu.component';
import { MainCanvasComponent } from './components/main-canvas/main-canvas.component';
import { FieldSettingsComponent } from './components/field-settings/field-settings.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormService } from './services/form.service';
import { AnalyticsService } from './services/analytics.service';
import { AiChat } from './components/ai-chat/ai-chat';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormElementsMenuComponent,
    MainCanvasComponent,
    FieldSettingsComponent,
    DragDropModule,
    MatIconModule,
    MatButtonModule,
    AiChat,
  ],
  template: `
    <div class="flex flex-col h-screen bg-background px-4">
      <div
        class="z-10 bg-background flex flex-col gap-1 items-center justify-center py-7 [view-transition-name:top-header]"
      >
        <h1 class="text-2xl tracking-wide text-primary font-medium">
          Angular Forms Designer
        </h1>
        <p class="text-gray-500">
          Create beautiful, responsive forms with Angular Material and Tailwind
          CSS. Powered by AI.
        </p>
      </div>
      <div class="flex gap-2">
        <app-ai-chat class="mb-4 w-full" />
        <button
          class="z-10 [view-transition-name:export-button] w-[250px] square-button"
          mat-flat-button
          (click)="exportForm()"
        >
          Export Form
          <mat-icon>download</mat-icon>
        </button>
      </div>

      <div class="flex flex-1 relative bg-background" cdkDropListGroup>
        <app-form-elements-menu class="w-64" />
        <app-main-canvas class="flex-1" />
        <app-field-settings class="w-64" />
      </div>
    </div>
  `,
})
export class AppComponent {
  formService = inject(FormService);
  analyticsService = inject(AnalyticsService);

  exportForm() {
    this.analyticsService.trackEvent('export_form_clicked', {
      timestamp: new Date().toISOString(),
    });
    this.formService.exportForm();
  }
}
