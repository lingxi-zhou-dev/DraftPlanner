// Data related imports
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { updateDragAndDropListService } from '../../services/updateDragAndDropList.service';

@Component({
  selector: 'app-draft-options',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './draft-options.component.html',
  styleUrl: './draft-options.component.scss'
})
export class DraftOptionsComponent {

  // Input: a single player option to display
  @Input() draftOption!: DraftOptionsInterface;

  constructor(private draftService: updateDragAndDropListService) {}

  addPick(): void {
    this.draftService.addPick(this.draftOption);
  }

  removePick(): void {
    this.draftService.removePick(this.draftOption.player_id);
  }
}


