package eu.dnetlib.repo.manager.domain;


import eu.dnetlib.domain.functionality.validator.JobForValidation;

/**
 * Created by stefania on 2/10/16.
 */
public class ValidationState extends WizardState   {

    private JobForValidation jobForValidation = new JobForValidation();

    public JobForValidation getJobForValidation() {
        return jobForValidation;
    }
}
