import { Component } from '@angular/core';
import { DragAndDropComponent } from './components/drag-and-drop/drag-and-drop.component';
import { SearchComponent } from './components/search/search.component';
import { BackupComponent } from './components/backup/backup.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [CommonModule, DragAndDropComponent, SearchComponent, BackupComponent]
})
export class AppComponent {
  
}
