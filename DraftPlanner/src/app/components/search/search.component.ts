import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsComponent } from '../../draft-options/draft-options.component';
import { DraftOptions } from '../../draft-options';

@Component({
  selector: 'app-search',
  imports: [CommonModule, DraftOptionsComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})

// add the data here
export class SearchComponent {

  // Can copy the data in the [ ], based on the data specified in the draft-options.ts file
  draftOptionList: DraftOptions[]=[ ];

}
