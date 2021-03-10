import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Role } from 'src/app/shared/models/role.interface';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';
import { RolesService } from 'src/app/shared/services/roles-users-management/role.service';

@Component({
  selector: 'app-create-role',
  templateUrl: './create-role.component.html',
  styleUrls: ['./create-role.component.scss']
})
export class CreateRoleComponent implements OnInit {

  createRoleForm: FormGroup;
  role: Role;
  @Input() displayDialog: boolean;
  @Output() valueChange = new EventEmitter();

  constructor(private fb: FormBuilder, public ref: DynamicDialogRef, private roleservice: RolesService,public config: DynamicDialogConfig, private notifications: NotificationsHandlingService) { }

  ngOnInit(): void {
    this.createRoleForm = this.fb.group({
      name: this.fb.control(null, [Validators.required]),
      description: this.fb.control(null, [Validators.required]),
      mradio: this.fb.control(null,[Validators.required])
    });
  }

  createRole(): void{
    const role = <Role> {
      id: null,
      name: this.createRoleForm.get('name').value,
      description: this.createRoleForm.get('description').value,
      isGlobal: this.createRoleForm.get('mradio').value,
      readOnly: false,
      status:true,
      rightsList: []
  }
  this.roleservice.create(role).subscribe(
    result => {
      this.ref.close(result);
      this.notifications.showCreateRoleSuccess();
      console.log("Successful creation of new role")
  },
    error => {
      console.log("Error at creation of new role")
    });


}


}
