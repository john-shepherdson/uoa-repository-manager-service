package eu.dnetlib.repo.manager.clients.ws;

import eu.dnetlib.api.DriverService;
import eu.dnetlib.api.DriverServiceEndpoint;
import eu.dnetlib.common.rmi.BaseService;

import javax.jws.WebService;

@WebService
public interface DriverWebService<S extends DriverService> extends BaseService,
		DriverServiceEndpoint<S> {
}
