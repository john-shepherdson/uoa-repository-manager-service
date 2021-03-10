import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit {
  items: MenuItem[] = [];
  home: MenuItem;
  showBreadcrumb: boolean = false;

  constructor(private router: Router) { }

  ngOnInit(): void {

    let url = this.router.url;
    let chunks = url.split('/').filter(x => x !== '' && x !== 'pages');

    if (chunks.length <= 1) {
      this.showBreadcrumb = false;
    }
    else {
      let items: MenuItem[] = [];
      let home: MenuItem = {};
      let parent: string = '/pages/';
      let isHome: boolean = true;

      chunks.forEach(function (chunk) {
        let item: MenuItem = {};
        let path: string;
        let previousPath: string;

        item.label = chunk?.replace(/-/g, " ")?.toUpperCase();
        if (parent !== previousPath) {
          path = parent + chunk;
          previousPath = path + '/';
          parent = previousPath;
        }
        item.routerLink = path;
        if (isHome) {
          item.icon = 'pi pi-home';
          home = item;
          isHome = false;
        }
        else {
          items.push(item);
        }

      });

      this.items = items;
      this.home = home;
      this.showBreadcrumb = true;
    }
   
  }

}
