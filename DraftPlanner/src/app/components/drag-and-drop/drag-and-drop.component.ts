import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { updateDragAndDropListService } from '../../services/updateDragAndDropList.service';
import { BackupComponent } from '../backup/backup.component';

@Component({
  selector: 'app-drag-and-drop',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    BackupComponent
  ],
  templateUrl: './drag-and-drop.component.html',
  styleUrls: ['./drag-and-drop.component.scss']
})
export class DragAndDropComponent implements OnInit {
  DraftPicks: DraftOptionsInterface[] = [];

  constructor(private draftService: updateDragAndDropListService) {}

  ngOnInit(): void {
    // Subscribe to shared picks list
    this.draftService.picks$.subscribe(picks => {
      this.DraftPicks = picks;
    });
  }

  drop(event: CdkDragDrop<DraftOptionsInterface[]>): void {
    moveItemInArray(this.DraftPicks, event.previousIndex, event.currentIndex);

    // Push updated order back into service
    this.draftService.reorderPicks(this.DraftPicks);
  }

  removeToBackup(pick: DraftOptionsInterface) {
    this.draftService.moveToBackup(pick);
  }
}
