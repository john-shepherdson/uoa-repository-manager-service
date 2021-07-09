package eu.dnetlib.repo.manager.config;

import com.google.gson.JsonArray;
import com.nimbusds.jwt.JWT;
import eu.dnetlib.repo.manager.service.security.AuthoritiesMapper;
import org.apache.log4j.Logger;
import org.mitre.openid.connect.client.OIDCAuthoritiesMapper;
import org.mitre.openid.connect.model.UserInfo;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@ComponentScan
@Component
public class OpenAIREAuthoritiesMapper implements OIDCAuthoritiesMapper {

    private static final Logger logger = Logger.getLogger(OpenAIREAuthoritiesMapper.class);

    @Value("${services.repo-manager.adminEmail}")
    String adminEmail;

    @Override
    public Collection<? extends GrantedAuthority> mapAuthorities(JWT jwtToken, UserInfo userInfo) {
        JsonArray entitlements = null;
        List<GrantedAuthority> authorities = new ArrayList<>();
        if (userInfo != null && userInfo.getSource() != null) {
            if (userInfo.getSource().getAsJsonArray("edu_person_entitlements") != null) {
                entitlements = userInfo.getSource().getAsJsonArray("edu_person_entitlements");
            } else if (userInfo.getSource().getAsJsonArray("eduperson_entitlement") != null) {
                entitlements = userInfo.getSource().getAsJsonArray("eduperson_entitlement");
            } else {
                authorities.add(new SimpleGrantedAuthority("ROLE_USER"));
                logger.error("Could not read user 'edu_person_entitlements' && 'eduperson_entitlement'\nAdding default role 'ROLE_USER' to user: " + userInfo.toString());
            }
            logger.debug("user info: " + userInfo + "\nentitlements: " + entitlements);

            // FIXME: delete this if statement
            if (userInfo.getEmail() != null && userInfo.getEmail().equals(adminEmail)) {
                authorities.add(new SimpleGrantedAuthority("ROLE_ADMIN"));
            }

            authorities.addAll(AuthoritiesMapper.map(entitlements));
        }
        return authorities;
    }
}

