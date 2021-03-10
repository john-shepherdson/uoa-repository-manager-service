import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { ErrorHandlingService } from 'src/app/shared/services/error-handling/error-handling.service';
import {ConfiguratorParameter} from '../../../shared/models/configurator-parameter.interface';
import {ConfiguratorService} from "../../../shared/services/administration/configurator.service";

@Component({
  selector: 'app-configurator',
  templateUrl: './configurator.component.html',
  styleUrls: ['./configurator.component.scss']
})
export class ConfiguratorComponent implements OnInit {

  // @Input() parametersListInput: [ConfiguratorParameter];
  // @Input() editParameterRequestInput: ConfiguratorParameter;
  // @Output() editEventRequest = new EventEmitter<ConfiguratorParameter>();

  parametersList: ConfiguratorParameter[];
  editEventRequest: ConfiguratorParameter;
  loading = true;

  constructor(private configuratorService: ConfiguratorService, private errorHandlingService: ErrorHandlingService) { }

  ngOnInit(): void {

    this.initData();
    console.log('this.parametersList: ' + JSON.stringify(this.parametersList));
  }

  initData() {
    this.loading = true;
    this.configuratorService.getConfiguratorParameters().subscribe(values => {
      this.parametersList = values;
        this.loading = false;
        console.log('IN this.parametersList: ' + JSON.stringify(this.parametersList));
    },
      err => {
        this.errorHandlingService.showHttpResponseError(err);
        this.loading = false;
      });
  }

  editEvent(request) {
    this.editEventRequest = request;
  }

  passNewConfigurator(newConfigurator: ConfiguratorParameter){
    this.initData();

  }

}
