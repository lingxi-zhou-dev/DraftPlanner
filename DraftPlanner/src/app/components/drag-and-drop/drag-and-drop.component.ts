import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsInterface } from '../../draft-options.interface';
import { DragDropModule, CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray } from '@angular/cdk/drag-drop';
import { PlayerStats } from '../../draft-options-data';

@Component({
  selector: 'app-drag-and-drop',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,     // Provides all drag-and-drop directives
    CdkDrag,
    CdkDropList,
    CdkDropListGroup
  ],
  templateUrl: './drag-and-drop.component.html',
  styleUrls: ['./drag-and-drop.component.scss']
})
export class DragAndDropComponent {
  name = 'DraftPicks';
  DraftPicks : DraftOptionsInterface[] = PlayerStats;
  
  drop(event: CdkDragDrop<DraftOptionsInterface[]>): void {
    console.log('drop')
    moveItemInArray(event.container.data, event.previousIndex, event.currentIndex)
  }
}

