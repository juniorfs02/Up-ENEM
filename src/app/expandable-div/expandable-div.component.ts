import { Component, OnInit, Input, ViewEncapsulation   } from '@angular/core';

@Component({
  selector: 'app-expandable-div',
  templateUrl: './expandable-div.component.html',
  styleUrls: ['./expandable-div.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ExpandableDivComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

  @Input() titulo: string;
  @Input() imagemSrc: string;
  Expanded = false;

  toggleExpansion() {
    this.Expanded = !this.Expanded;

  }


}
