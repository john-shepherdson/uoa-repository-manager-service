package eu.dnetlib.repo.manager.config;

import eu.dnetlib.api.enabling.ISLookUpService;
import eu.dnetlib.api.functionality.ValidatorService;
import eu.dnetlib.clients.enabling.islookup.ws.ISLookUpClient;
import eu.dnetlib.clients.functionality.validator.ws.ValidatorWebService;
import eu.dnetlib.clients.functionality.validator.ws.ValidatorWebServiceClient;
import eu.dnetlib.domain.enabling.Vocabulary;
import gr.uoa.di.driver.enabling.ISLookUp;
import gr.uoa.di.driver.enabling.islookup.ISLookUpImpl;
import gr.uoa.di.driver.util.ServiceLocator;
import gr.uoa.di.driver.util.StaticServiceLocator;
import gr.uoa.di.driver.xml.VocabularyXmlConverter;
import org.apache.cxf.frontend.ClientProxyFactoryBean;
import org.apache.cxf.jaxws.JaxWsProxyFactoryBean;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;

@Configuration
//@ImportResource({"classpath*:/gr/**/springContext-*.xml","/eu/dnetlib/clients/ws/springContext-locatorFactory.xml","/eu/dnetlib/soap/cxf/applicationContext-eprbuilders.xml","/eu/dnetlib/enabling/hcm/springContext-hcmService.xml"})
@ImportResource("application-compat.xml")

@PropertySource("application-compat.properties")

public class Config {

        @Value("${ISLookUpService.url}")
    private String lookupURL;

	@Value("${ValidatorService.url}")
    private String validatorUrl;

    private ServiceLocator<ISLookUpService> createIsLookupServiceLocator() throws Exception {
	JaxWsProxyFactoryBean factory = new JaxWsProxyFactoryBean();

        //factory.setServiceClass(eu.dnetlib.services.ISLookUpService.class);
        factory.setServiceClass(eu.dnetlib.enabling.is.lookup.rmi.ISLookUpService.class);
        factory.setAddress(lookupURL);
        //eu.dnetlib.services.ISLookUpService client = (eu.dnetlib.services.ISLookUpService) factory.create();
        eu.dnetlib.enabling.is.lookup.rmi.ISLookUpService client = (eu.dnetlib.enabling.is.lookup.rmi.ISLookUpService) factory.create();

        ISLookUpClient service = new ISLookUpClient();
        service.setWebService(client);

        StaticServiceLocator<ISLookUpService> locator = new StaticServiceLocator<>();
        locator.setService(service);

        return locator;
    }

    @Bean(name="vocabularyLookUp")
    public ISLookUp<Vocabulary> createVocabularyLookUp() throws Exception {
        ISLookUpImpl<Vocabulary> lookUp = new ISLookUpImpl<>();

        lookUp.setLookupLocator(createIsLookupServiceLocator());
        lookUp.setConverter(new VocabularyXmlConverter());

        return lookUp;
    }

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
