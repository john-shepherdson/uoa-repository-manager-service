package eu.dnetlib.repo.manager.config;

import eu.dnetlib.api.functionality.ValidatorService;
import eu.dnetlib.repo.manager.clients.ws.validator.ValidatorWebService;
import eu.dnetlib.repo.manager.clients.ws.validator.ValidatorWebServiceClient;
import gr.uoa.di.driver.util.ServiceLocator;
import gr.uoa.di.driver.util.StaticServiceLocator;
import org.apache.cxf.jaxws.JaxWsProxyFactoryBean;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan(basePackages = {"org.eurocris.openaire.cris.validator.service"})
public class Config {

    private static final Logger logger = LoggerFactory.getLogger(Config.class);

    @Value("${services.provide.iSLookUpService.url}")
    private String lookupURL;

    @Value("${services.provide.validatorService.url}")
    private String validatorUrl;

    @Bean("validatorServiceLocator")
    public ServiceLocator<ValidatorService> createValidatorServiceLocator() {
        JaxWsProxyFactoryBean factory = new JaxWsProxyFactoryBean();

        factory.setServiceClass(ValidatorWebService.class);
        factory.setAddress(validatorUrl);

        ValidatorWebService service = (ValidatorWebService) factory.create();

        ValidatorWebServiceClient client = new ValidatorWebServiceClient();
        client.setWebService(service);

        StaticServiceLocator<ValidatorService> locator = new StaticServiceLocator<>();
        locator.setService(client);

        return locator;
    }
}
