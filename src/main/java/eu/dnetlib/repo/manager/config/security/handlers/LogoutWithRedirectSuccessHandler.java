package eu.dnetlib.repo.manager.config.security.handlers;

import eu.dnetlib.repo.manager.config.security.RedirectUtils;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.oidc.web.logout.OidcClientInitiatedLogoutSuccessHandler;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.stereotype.Component;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@Component
public class LogoutWithRedirectSuccessHandler implements LogoutSuccessHandler {

    private final OidcClientInitiatedLogoutSuccessHandler handler;

    public LogoutWithRedirectSuccessHandler(ClientRegistrationRepository clientRegistrationRepository) {
        this.handler = new OidcClientInitiatedLogoutSuccessHandler(clientRegistrationRepository);
    }

    @Override
    public void onLogoutSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        String redirect = RedirectUtils.getLogoutRedirect(request);
        this.handler.setPostLogoutRedirectUri(redirect);
        this.handler.onLogoutSuccess(request, response, authentication);
    }
}
