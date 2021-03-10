import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

  @Input() data: {
    title: string,
    subtitle: string,
    headerImage: string,
    footerImage: string,
    path: string
  };

  constructor() { }

  ngOnInit(): void {
  }

  calculateHeaderImageClasses() {
    return this.data.headerImage;
  }

  calculateFooterImageClasses() {
    return this.data.footerImage;
  }

}
