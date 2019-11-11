package eu.dnetlib.repo.manager.shared;

import com.google.gwt.user.client.rpc.IsSerializable;
import eu.dnetlib.domain.functionality.validator.JobForValidation;

/**
 * Created by stefania on 2/10/16.
 */
public class ValidationState extends WizardState implements IsSerializable {

    private JobForValidation jobForValidation = new JobForValidation();

    public JobForValidation getJobForValidation() {
        return jobForValidation;
    }
}
