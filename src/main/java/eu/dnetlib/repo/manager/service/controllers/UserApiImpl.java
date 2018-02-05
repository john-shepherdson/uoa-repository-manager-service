/*
package eu.dnetlib.repo.manager.service.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Component
public class UserApiImpl implements UserApi {

    private static final org.apache.log4j.Logger LOGGER = org.apache.log4j.Logger
            .getLogger(UserApiImpl.class);

    @Value("${oidc.issuer}")
    private String oidc_issuer;

    @Override
    public void login(HttpServletRequest req,
                      HttpServletResponse resp) {
        LOGGER.debug(oidc_issuer);
        resp.setStatus(HttpServletResponse.SC_FOUND);
        resp.setHeader("Location", oidc_issuer);
    }
}
*/
