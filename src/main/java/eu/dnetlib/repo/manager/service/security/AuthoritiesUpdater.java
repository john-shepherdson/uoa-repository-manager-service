package eu.dnetlib.repo.manager.service.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.authentication.InsufficientAuthenticationException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.session.FindByIndexNameSessionRepository;
import org.springframework.session.Session;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.HashSet;
import java.util.Map;


@Service
public class AuthoritiesUpdater extends HttpSessionSecurityContextRepository {

    private static final Logger logger = LoggerFactory.getLogger(AuthoritiesUpdater.class);

    private final FindByIndexNameSessionRepository<?> sessions;

    public AuthoritiesUpdater(FindByIndexNameSessionRepository<?> sessions) {
        this.sessions = sessions;
    }

    public void update(String id, Update update) {
        if (sessions != null) {
            Map map = sessions.findByIndexNameAndIndexValue(FindByIndexNameSessionRepository.PRINCIPAL_NAME_INDEX_NAME, id);
            if (map != null) {
                for ( Object sessionObject : map.values()) {
                    Session session = (Session) sessionObject;
                    logger.debug(session.getId());
                    SecurityContext securityContext = session.getAttribute(SPRING_SECURITY_CONTEXT_KEY);
                    Authentication authentication = securityContext.getAuthentication();
                    if (authentication instanceof OAuth2AuthenticationToken) {
                        OAuth2AuthenticationToken o = (OAuth2AuthenticationToken) authentication;
                        OAuth2User principal = o.getPrincipal();

                        Authentication updatedAuth;
                        updatedAuth = new OAuth2AuthenticationToken(
                                principal, update.authorities(principal.getAuthorities()), o.getAuthorizedClientRegistrationId());
                        ((AbstractAuthenticationToken) updatedAuth).setDetails(authentication.getDetails());
                    }
                }
            }
        }
    }

    public void addRole(String id, GrantedAuthority role) {
        this.update(id, old -> {
            HashSet<GrantedAuthority> authorities = new HashSet<>(old);
            authorities.add(role);
            return authorities;
        });
    }

    public void addRole(GrantedAuthority role) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth instanceof OidcUser) {
            OidcUser oidcAuth = (OidcUser) auth;
            this.addRole(oidcAuth.getUserInfo().getSubject(), role);
        } else {
            throw new InsufficientAuthenticationException("User auth is not instance of OidcUser");
        }
    }

    public void removeRole(String id, GrantedAuthority role) {
        this.update(id, old -> {
            HashSet<GrantedAuthority> authorities = new HashSet<>(old);
            authorities.remove(role);
            return authorities;
        });
    }

    public void removeRole(GrantedAuthority role) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth instanceof OidcUser) {
            OidcUser oidcAuth = (OidcUser) auth;
            this.removeRole(oidcAuth.getUserInfo().getSubject(), role);
        }
    }

    public interface Update {
        Collection<? extends GrantedAuthority> authorities(Collection<? extends GrantedAuthority> old);
    }
}
