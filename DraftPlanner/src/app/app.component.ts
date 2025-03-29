import { Component } from '@angular/core';
import { PlayerInterface } from './users.interface';
import { Players } from './data';
import { CommonModule } from '@angular/common';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [CdkDropListGroup, CdkDropList, CdkDrag, CommonModule]
})
export class AppComponent {
  name = 'DraftPlanner';
  players : PlayerInterface[] = Players;
  
  drop(event: CdkDragDrop<PlayerInterface[]>): void {
    console.log('drop')
    moveItemInArray(event.container.data, event.previousIndex, event.currentIndex)
  }
}
