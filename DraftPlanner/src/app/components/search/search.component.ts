import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsComponent } from '../draft-options/draft-options.component';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { PlayerStats } from '../../draft-options-data';
import { updateDragAndDropListService } from '../../services/updateDragAndDropList.service';
import { BackupComponent } from '../backup/backup.component';
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, DraftOptionsComponent, BackupComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
  draftOptionList: DraftOptionsInterface[] = PlayerStats;
  filteredDraftOptions: DraftOptionsInterface[] = [];
  currentPicks: DraftOptionsInterface[] = [];

  constructor(private draftService: updateDragAndDropListService) {
    // subscribe so we always know which players are selected
    this.draftService.picks$.subscribe(picks => {
      this.currentPicks = picks;
    });
  }

  filterByName(name: string): void {
    const search = name.trim().toLowerCase();
    this.filteredDraftOptions = !search
      ? this.draftOptionList
      : this.draftOptionList.filter(option =>
          option.player_name.toLowerCase().includes(search)
        );
  }

  addOption(option: DraftOptionsInterface): void {
    this.draftService.addPick(option);
  }

  removeOption(option: DraftOptionsInterface): void {
    this.draftService.removePick(option.player_id);
  }
  // ✅ Add this method
  isSelected(option: DraftOptionsInterface): boolean {
    return this.currentPicks.some(p => p.player_id === option.player_id);
  }
}
