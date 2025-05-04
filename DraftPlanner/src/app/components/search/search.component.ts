import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsComponent } from '../draft-options/draft-options.component';

@Component({
  selector: 'app-search',
  imports: [CommonModule, DraftOptionsComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {

}
