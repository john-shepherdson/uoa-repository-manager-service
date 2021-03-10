import { Component, OnInit } from '@angular/core';
import { VerticalMenu } from './../../shared/models/vertical-menu.interface';
import { AuthService } from './../../shared/services/auth.service';

@Component({
  selector: 'app-vertical-menu',
  templateUrl: './vertical-menu.component.html',
  styleUrls: ['./vertical-menu.component.scss']
})
export class VerticalMenuComponent implements OnInit {

  loggedIn = false;
  leftMenu: VerticalMenu;

  constructor(public auth: AuthService) { }

  ngOnInit(): void {
    this.loggedIn = this.auth.isLoggedIn();
    this.auth.authStatusChanged.subscribe(loggedIn => {
      this.loggedIn = loggedIn;
      this.initializeMenuItems();
    });
    this.initializeMenuItems();
  }

  initializeMenuItems() {
    this.leftMenu = {
      'title': 'My Menu',
      'items': [
        {
          label: 'Home',
          icon: 'pi pi-home',
          routerLink: '/pages/dashboard'
        },
        {
          label: 'Inbox',
          icon: 'pi pi-inbox',
          routerLink: '/pages/inbox'
        },
        {
          label: 'Processes',
          icon: 'pi pi-th-large',
          routerLink: '/pages/processes'
        },
        {
          label: 'Administration',
          icon: 'pi pi-cog',
          routerLink: '/pages/administration'
        },
        {
          label: 'Reports - Statistics',
          icon: 'pi pi-chart-line',
          disabled: true,
        },
        {
          label: 'My Profile',
          icon: 'pi pi-user',
          disabled: true
        },
        {
          label: 'Logout',
          icon: 'pi pi-sign-out',
          visible: this.loggedIn,
          command: () => this.logout()
        }
      ]
    };
  }

  logout(): void {
    this.auth.logout();
  }

}
