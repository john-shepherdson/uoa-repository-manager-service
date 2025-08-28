package eu.dnetlib.repo.manager.config;

import eu.dnetlib.repo.manager.service.security.AuthoritiesMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.authority.mapping.GrantedAuthoritiesMapper;
import org.springframework.security.oauth2.core.oidc.OidcUserInfo;
import org.springframework.security.oauth2.core.oidc.user.OidcUserAuthority;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
public class OpenAIREAuthoritiesMapper implements GrantedAuthoritiesMapper {

    private static final Logger logger = LoggerFactory.getLogger(OpenAIREAuthoritiesMapper.class);

    @Value("${services.provide.adminEmail}")
    String adminEmail;

    @Override
    public Collection<? extends GrantedAuthority> mapAuthorities(Collection<? extends GrantedAuthority> authorities) {
        Set<GrantedAuthority> mappedAuthorities = new HashSet<>();

        authorities.forEach(authority -> {
            List<String> entitlements = null;
            if (authority instanceof OidcUserAuthority) {
                OidcUserAuthority oidcUserAuthority = (OidcUserAuthority) authority;

                OidcUserInfo userInfo = oidcUserAuthority.getUserInfo();

                if (userInfo != null && userInfo.getClaims() != null) {
                   if (userInfo.getClaim("eduperson_entitlement") != null) {
                        entitlements = userInfo.getClaim("eduperson_entitlement");
                    }
                    logger.debug("user info: {}\nentitlements: {}", userInfo, entitlements);

                    // FIXME: delete this if statement when super administrators are set
                    if (userInfo.getEmail() != null && userInfo.getEmail().equals(adminEmail)) {
                        mappedAuthorities.add(new SimpleGrantedAuthority("Super_Administrator"));
                    }

                    mappedAuthorities.addAll(AuthoritiesMapper.map(entitlements));
                }
            }
        });
        return mappedAuthorities;
    }
}

