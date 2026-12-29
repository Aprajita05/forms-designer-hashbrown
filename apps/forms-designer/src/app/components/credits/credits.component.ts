import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-credits',
  imports: [MatButtonModule],
  template: `
    <div
      class="bg-white border-gray-200 shadow-sm rounded-xl p-4 flex flex-col justify-center items-center gap-2"
    >
      <div>
        Created by
        <a href="#" class="text-primary">Aprajita Pandey</a>
      </div>
    </div>
  `,
  styles: ``,
})
export class CreditsComponent {}
