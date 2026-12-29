import { Component, computed, effect, inject, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { FormService } from '../../services/form.service';
import { FormField } from '../../models/field.model';
import { FieldOptionsComponent } from './field-options/field-options.component';
import { FieldTypesService } from '../../services/field-types.service';

@Component({
  selector: 'app-field-settings',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    FieldOptionsComponent,
  ],
  template: `
    <div
      class="p-8 bg-white overflow-y-auto border-l h-[calc(100vh-150px)] border-gray-200 shadow-sm rounded-xl"
    >
      @if (formService.selectedField(); as selectedField) {
        <h2 class="text-xl font-medium mb-6">Field Properties</h2>
        <div class="flex flex-col gap-6">
          @for (setting of fieldSettings(); track setting.key) {
            @switch (setting.type) {
              @case ('text') {
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>{{ setting.label }}</mat-label>
                  <input
                    matInput
                    [ngModel]="fieldValues()[setting.key]"
                    (ngModelChange)="
                      updateField(selectedField.id, setting.key, $event)
                    "
                  />
                </mat-form-field>
              }
              @case ('checkbox') {
                <div class="flex items-center">
                  <mat-checkbox
                    [ngModel]="fieldValues()[setting.key]"
                    (ngModelChange)="
                      updateField(selectedField.id, setting.key, $event)
                    "
                  >
                    {{ setting.label }}
                  </mat-checkbox>
                </div>
              }
              @case ('select') {
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>{{ setting.label }}</mat-label>
                  <mat-select
                    [ngModel]="fieldValues()[setting.key]"
                    (ngModelChange)="
                      updateField(selectedField.id, setting.key, $event)
                    "
                  >
                    @for (option of setting.options || []; track option.value) {
                      <mat-option [value]="option.value">{{
                        option.label
                      }}</mat-option>
                    }
                  </mat-select>
                </mat-form-field>
              }
              @case ('options') {
                <app-field-options
                  [title]="setting.label"
                  [options]="selectedField.options || []"
                  (optionsChange)="updateFieldOptions(selectedField, $event)"
                />
              }
            }
          }
        </div>
      } @else {
        <div class="flex items-center justify-center h-full text-gray-400">
          Select a field to customize
        </div>
      }
    </div>
  `,
})
export class FieldSettingsComponent {
  formService = inject(FormService);
  fieldRegistry = inject(FieldTypesService);

  fieldSettings = computed(() => {
    const field = this.formService.selectedField();
    if (!field) return [];

    const fieldDef = this.fieldRegistry.getFieldType(field.type);
    return fieldDef?.settingsConfig || [];
  });

  fieldValues = computed(() => {
    const field = this.formService.selectedField();
    if (!field) return {};
    return field as any;
  });

  updateField(fieldId: string, key: string, value: any) {
    const update: Record<string, any> = {};
    update[key] = value;
    this.formService.updateField(fieldId, update);
  }

  updateFieldOptions(field: FormField, newOptions: any[]) {
    this.formService.updateField(field.id, { options: newOptions });
  }
}
