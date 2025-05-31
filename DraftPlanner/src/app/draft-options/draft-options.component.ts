// Data related imports
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraftOptionsInterface } from '../draft-options.interface';


@Component({
  selector: 'app-draft-options',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './draft-options.component.html',
  styleUrl: './draft-options.component.scss'
})
export class DraftOptionsComponent {

  // input datatype draftOptions (the value of draftOptions will be passed in)
  @Input() draftOption!:DraftOptionsInterface;

}
