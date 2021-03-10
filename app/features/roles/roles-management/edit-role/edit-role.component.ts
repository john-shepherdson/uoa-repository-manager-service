import { NotificationsHandlingService } from './../../../../shared/services/notifications-handling/notifications-handling.service';
import { Component, OnInit } from '@angular/core';
import { Role } from 'src/app/shared/models';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RolesService } from 'src/app/shared/services/roles-users-management/role.service';

@Component({
  selector: 'app-edit-role',
  templateUrl: './edit-role.component.html',
  styleUrls: ['./edit-role.component.scss']
})
export class EditRoleComponent implements OnInit {

  editRoleFormGroup: FormGroup;
  role: Role;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig, private fb: FormBuilder, private roleservice: RolesService, private notifications: NotificationsHandlingService) {
  }

  ngOnInit(): void {
    this.editRoleFormGroup = this.fb.group({
      name: this.fb.control(null, [Validators.required]),
      description: this.fb.control(null, [Validators.required])
    });
    console.log(this.config.data);
    this.editRoleFormGroup.patchValue(this.config.data);
    this.role = this.config.data;
  }

  updateRole(): void {
    this.role.name = this.editRoleFormGroup.controls['name'].value;
    this.role.description = this.editRoleFormGroup.controls['description'].value;
    this.roleservice.update(this.role).subscribe(
      result => {
        this.ref.close(result);
        this.notifications.showUpdateRoleSuccess();
      },
      error => {
      });


  }

}
