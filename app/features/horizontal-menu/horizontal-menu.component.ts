import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { dispatch } from 'rxjs/internal/observable/pairs';
import { AuthService } from './../../shared/services/auth.service';

@Component({
  selector: 'app-horizontal-menu',
  templateUrl: './horizontal-menu.component.html',
  styleUrls: ['./horizontal-menu.component.scss']
})
export class HorizontalMenuComponent implements OnInit {

  loggedIn = false;
  horizontalMenu: MenuItem[];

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
    this.horizontalMenu = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: '/pages/dashboard',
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
        items: [
          {
            label: 'Downloads Monitoring',
            routerLink: '/pages/administration/downloads-monitoring',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            separator: true,
          },
          {
            label: 'Categories Managenent',
            routerLink: '/pages/administration/categories-management',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            label: 'Templates Managenent',
            routerLink: '/pages/administration/templates-management',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            label: 'Verification Managenent',
            routerLink: '/pages/administration/verification-management',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            label: 'Configurator',
            routerLink: '/pages/administration/configurator',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            separator: true,
          },
          {
            label: 'Users Managenent',
            routerLink: '/pages/administration/users-management',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            label: 'Roles Managenent',
            routerLink: '/pages/administration/roles-management',
            routerLinkActiveOptions: {
              exact: true
            }
          },
          {
            separator: true,
          },
          {
            label: 'Application Level Exceptions',
            routerLink: '/pages/administration/application-level-exceptions',
            routerLinkActiveOptions: {
              exact: true
            }
          }
        ]
      },
      {
        label: 'Reports - Statistics',
        icon: 'pi pi-chart-line',
        disabled: true
      }
    ];
  }

  logout(): void {
    this.auth.logout();
  }
}
