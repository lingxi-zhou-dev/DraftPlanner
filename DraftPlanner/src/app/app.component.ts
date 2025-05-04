import { Component } from '@angular/core';
import { DragAndDropComponent } from './components/drag-and-drop/drag-and-drop.component';
import { SearchComponent } from './components/search/search.component';
import { PlayerInterface } from './players.interface';
import { Players } from './data';
import { CommonModule } from '@angular/common';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [CdkDropListGroup, CdkDropList, CdkDrag, CommonModule, DragAndDropComponent, SearchComponent
            ]
})
export class AppComponent {
  name = 'DraftPlanner';
  players : PlayerInterface[] = Players;
  
  drop(event: CdkDragDrop<PlayerInterface[]>): void {
    console.log('drop')
    moveItemInArray(event.container.data, event.previousIndex, event.currentIndex)
  }
}
