import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsComponent } from '../draft-options/draft-options.component';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { PlayerStats } from '../../draft-options-data';
import { updateDragAndDropListService } from '../../services/updateDragAndDropList.service';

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

   // Adding chosen player to a list 
   selectedOptions: DraftOptionsInterface[] = [];

   DraftPicks: DraftOptionsInterface[] = [];

   //It's a special method automatically called when the class is instantiated. 
   // subscribe to the updateDragAndDropListService 
   constructor(private updateDragAndDropListService: updateDragAndDropListService) {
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

  addOption(option: DraftOptionsInterface): void {
    if (!this.selectedOptions.includes(option)) {
      this.selectedOptions.push(option);
      this.updateDragAndDropListService.addPick(option);   // sync to service
    }
  }
  
  removeOption(option: DraftOptionsInterface): void {
    this.selectedOptions = this.selectedOptions.filter(o => o !== option);
    this.updateDragAndDropListService.removePick(option); // sync to service
  }

  isSelected(option: DraftOptionsInterface): boolean {
    return this.selectedOptions.includes(option);
  }
  
}