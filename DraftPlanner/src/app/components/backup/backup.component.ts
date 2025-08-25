import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { updateDragAndDropListService } from '../../services/updateDragAndDropList.service';

@Component({
  selector: 'app-backup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './backup.component.html',
  styleUrls: ['./backup.component.scss']
})
export class BackupComponent implements OnInit {
  backupPicks: DraftOptionsInterface[] = [];

  constructor(private draftService: updateDragAndDropListService) {}

  ngOnInit(): void {
    this.draftService.backup$.subscribe(picks => this.backupPicks = picks);
  }

  restorePick(pick: DraftOptionsInterface) {
    this.draftService.restoreFromBackup(pick);
  }
}

