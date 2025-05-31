import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsComponent } from '../../draft-options/draft-options.component';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { PlayerStats } from '../../draft-options-data';

@Component({
  selector: 'app-search',
  imports: [CommonModule, DraftOptionsComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})



// add the data here
export class SearchComponent {

  // Can copy the data in the [ ], based on the data specified in the draft-options.ts file
  draftOptionList: DraftOptionsInterface[]= PlayerStats
   // Filtered list to be used in the view
   filteredDraftOptions: DraftOptionsInterface[] = [];


   //It's a special method automatically called when the class is instantiated. 
   constructor() {
     // Initially show no player
   }

 
   filterByName(name: string): void {
    console.log('Filtering by:', name);  // Debug line
    const search = name.trim().toLowerCase();
    if (!search) {
      this.filteredDraftOptions = this.draftOptionList;
    } else {
      this.filteredDraftOptions = this.draftOptionList.filter(option =>
        option.player_name.toLowerCase().includes(search)
      );
    }
  }
  
}