export class PieConfiguration {

  sections: any;

  constructor() {
    this.sections = [
      {
        type: 'Invoices',
        options: {
          labels: ['Processes In Total', 'Exceptions In Total', 'Unhandled Records In Total', 'None Ongoing'],
          backgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE'],
          hoverBackgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE']
        }
      },
      {
        type: 'Bank Statements',
        options: {
          labels: ['Processes In Total', 'Exceptions In Total', 'Unhandled Records In Total', 'None Ongoing'],
          backgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE'],
          hoverBackgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE']
        }
      },
      {
        type: 'Loan Agreements',
        options: {
          labels: ['Processes In Total', 'Exceptions In Total', 'Unhandled Records In Total', 'None Ongoing'],
          backgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE'],
          hoverBackgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE']
        }
      },
      {
        type: 'Custodian Statements',
        options: {
          labels: ['Processes In Total', 'Exceptions In Total', 'Unhandled Records In Total', 'None Ongoing'],
          backgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE'],
          hoverBackgroundColor: ['#933401', '#D04A02', '#FEB791', '#DEDEDE']
        }
      }
    ]
  }
}
