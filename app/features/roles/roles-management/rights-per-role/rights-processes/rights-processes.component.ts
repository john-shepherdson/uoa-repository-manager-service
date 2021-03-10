import { Component, Input, OnInit } from '@angular/core';
import { Role } from '../../../../../shared/models/';

@Component({
  selector: 'app-rights-processes',
  templateUrl: './rights-processes.component.html',
  styleUrls: ['./rights-processes.component.scss']
})
export class RightsProcessesComponent implements OnInit {

  @Input() role: Role;

  constructor() { }

  ngOnInit(): void {
  }

}
