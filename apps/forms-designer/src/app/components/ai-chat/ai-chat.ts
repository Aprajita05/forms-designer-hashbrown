import {
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { structuredCompletionResource } from '@hashbrownai/angular';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBar } from '@angular/material/progress-bar';
import { AIChatResultSchema } from './form-schema';
import { FieldTypesService } from '../../services/field-types.service';
import { FormService } from '../../services/form.service';
import { FormRow } from '../../models/form.model';
import { HotToastService } from '@ngxpert/hot-toast';

@Component({
  selector: 'app-ai-chat',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatProgressBar],
  template: `
    <mat-form-field class="w-full">
      <input
        #userMessageInput
        placeholder="Describe your form in a sentence or two"
        matInput
        (keyup.enter)="userMessage.set(userMessageInput.value)"
      />
    </mat-form-field>
    <mat-progress-bar
      class="absolute top-0 left-0 right-0"
      [mode]="chat.isLoading() ? 'indeterminate' : 'determinate'"
      [value]="chat.isLoading() ? 100 : 0"
    ></mat-progress-bar>
  `,
  styles: ``,
})
export class AiChat {
  userMessage = signal<string>('');

  formService = inject(FormService);
  toastService = inject(HotToastService);

  fieldTypes = inject(FieldTypesService)
    .getAllFieldTypes()
    .map((fieldType) => ({
      type: fieldType.type,
      settingsConfig: fieldType.settingsConfig,
    }));

  chat = structuredCompletionResource({
    model: 'gemini-3.5-flash',
    debugName: 'Forms Designer AI',
    system: computed(
      () => `You are a helpful assistant that can help the user in building beautiful forms from their description. 
      
      # RULES
      - The rows array you return will be used to create the form in the main canvas. You can modify the existing form or create a new one.
      - If the user just specifies a form, create a new one
      - If the user specifies modifying the existing form
      - If you can't generate the form, just say so and give back an empty array of form rows
      `,
    ),
    schema: AIChatResultSchema,
    input: computed(() => {
      if (!this.userMessage()) {
        return null;
      }

      return (
        this.userMessage() +
        ' - existing form: ' +
        JSON.stringify(untracked(this.formService.rows))
      );
    }),
  });

  completedGeneration = computed(
    () => !this.chat.isGenerating() && !this.chat.isSending(),
  );

  constructor() {
    effect(() => {
      const lastMessage = this.chat.value();

      if (lastMessage) {
        const completedGeneration = untracked(this.completedGeneration);

        // New form - we set the form rows as we get it
        if (lastMessage.form?.length && !lastMessage.modified) {
          this.formService.createFormFromRows(lastMessage.form as FormRow[]);
        }

        // Modified form - we set the form rows only when generation completed
        if (
          lastMessage.form?.length &&
          lastMessage.modified &&
          completedGeneration
        ) {
          this.formService.createFormFromRows(lastMessage.form as FormRow[]);
        }

        if (lastMessage.message && completedGeneration) {
          this.toastService.success(lastMessage.message);
        }
      }
    });

    effect(() => {
      const error = this.chat.error();
      if (error) {
        this.toastService.error('An error occurred: ' + error.message);
      }
    });
  }

  // sendMessage() {
  //   this.chat.sendMessage({
  //     role: 'user',
  //     content:
  //       this.userMessage() +
  //       ' - existing form: ' +
  //       JSON.stringify(this.formService.rows()),
  //   });
  // }
}
