import { s } from '@hashbrownai/core';

export const FormSchema = s.streaming.array(
  'The list of rows in the form',
  s.object('This is the row definition', {
    id: s.string('The unique id of the row'),
    fields: s.streaming.array(
      'The list of fields in the row',
      s.object('This is the field definition', {
        id: s.string('The unique id of the field'),
        type: s.enumeration('The type of the field', [
          'text',
          'textarea',
          'select',
          'checkbox',
          'radio',
          'date',
          'header',
          'buttons',
        ]),
        label: s.string('The label of the field'),
        required: s.boolean('Whether the field is required'),
        placeholder: s.string('The placeholder of the field'),
        inputType: s.anyOf([
          s.string(
            'The input type of the input field, if the field is an input field',
          ),
          s.nullish(),
        ]),
        options: s.anyOf([
          s.array(
            'The options of the field if the field is a select field or radio field',
            s.object('This is the option definition', {
              label: s.string('The label of the option'),
              value: s.string('The value of the option'),
            }),
          ),
          s.nullish(),
        ]),
        subheading: s.anyOf([
          s.string(
            'The subheading of the field if the field is a header field',
          ),
          s.nullish(),
        ]),
        showCancelButton: s.anyOf([
          s.boolean(
            'Whether the submit button field should show a cancel button',
          ),
          s.nullish(),
        ]),
        alignment: s.anyOf([
          s.string('The alignment of the options if there are options'),
          s.nullish(),
        ]),
        orientation: s.anyOf([
          s.enumeration('The orientation of the options if there are options', [
            'vertical',
            'horizontal',
          ]),
          s.nullish(),
        ]),
      }),
    ),
  }),
);

export const AIChatResultSchema = s.object(
  'This is the result of the AI chat',
  {
    form: FormSchema,
    message: s.string(
      'Message by Assistant describing the form created or modified',
    ),
    modified: s.boolean('Whether the form was modified'),
  },
);
