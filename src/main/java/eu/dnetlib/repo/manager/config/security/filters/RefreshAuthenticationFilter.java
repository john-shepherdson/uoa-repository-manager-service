package eu.dnetlib.repo.manager.config.security.filters;

import eu.dnetlib.repo.manager.config.security.AuthDetails;
import eu.dnetlib.repo.manager.service.security.AuthoritiesMapper;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.client.OAuth2AuthorizeRequest;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientManager;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.OAuth2AccessToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.reactive.function.client.WebClient;

import javax.annotation.Nullable;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.Serializable;
import java.time.Duration;
import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.Map;

@Component
public class RefreshAuthenticationFilter extends OncePerRequestFilter {

    private final OAuth2AuthorizedClientManager manager;
    private final WebClient webClient;

    public RefreshAuthenticationFilter(OAuth2AuthorizedClientManager manager) {
        this.manager = manager;
        webClient = WebClient.builder().build();
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth instanceof OAuth2AuthenticationToken oauth) {
            OAuth2AuthorizeRequest authRequest = OAuth2AuthorizeRequest
                    .withClientRegistrationId(oauth.getAuthorizedClientRegistrationId())
                    .principal(oauth)
                    .attribute(HttpServletRequest.class.getName(), request)
                    .attribute(HttpServletResponse.class.getName(), response)
                    .build();
            OAuth2AuthorizedClient client = manager.authorize(authRequest);
            if (client != null) {

                OAuth2AccessToken accessToken = client.getAccessToken();

                AuthDetails details = (auth.getDetails() instanceof AuthDetails ad) ? ad : null;
                if (details == null || details.isExpiring(accessToken.getTokenValue())) {
                    // read user info to get 'eduperson_entitlement'
                    Map<String, Object> userInfo = getUserInfo(client);
                    // regenerate authorities
                    Collection<GrantedAuthority> authorities = AuthoritiesMapper.map((List<String>) userInfo.get("eduperson_entitlement"));

                    // create new authentication
                    OAuth2AuthenticationToken newAuth = new OAuth2AuthenticationToken(
                            oauth.getPrincipal(), authorities, oauth.getAuthorizedClientRegistrationId());
                    // apply custom AuthDetails for refreshing mechanism
                    newAuth.setDetails(new AuthDetails((WebAuthenticationDetails) auth.getDetails(), accessToken));

                    SecurityContextHolder.getContext().setAuthentication(newAuth);
                }
            }
        }
        chain.doFilter(request, response);
    }

    private Map<String, Object> getUserInfo(OAuth2AuthorizedClient client) {
        return webClient.get()
                .uri(client.getClientRegistration().getProviderDetails().getUserInfoEndpoint().getUri())
                .headers(h -> h.setBearerAuth(client.getAccessToken().getTokenValue()))
                .retrieve()
                .bodyToMono(new ParameterizedTypeReference<Map<String, Object>>() {})
                .block();
    }
}
