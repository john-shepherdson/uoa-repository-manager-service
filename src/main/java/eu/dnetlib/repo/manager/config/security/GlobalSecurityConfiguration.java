package eu.dnetlib.repo.manager.config.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.session.web.http.CookieSerializer;
import org.springframework.session.web.http.DefaultCookieSerializer;

@Configuration
@EnableMethodSecurity(prePostEnabled = true, proxyTargetClass = true)
public class GlobalSecurityConfiguration {

    private static final Logger logger = LoggerFactory.getLogger(GlobalSecurityConfiguration.class);

    @Value("${services.provide.aai.oidc.domain}")
    private String domain;

    @Bean
    public CookieSerializer cookieSerializer() {
        DefaultCookieSerializer serializer = new DefaultCookieSerializer();
        serializer.setCookieName("OA_PROVIDE_SESSION");
        serializer.setCookiePath("/");
        serializer.setDomainName(domain);
        logger.info("Cookie Serializer : {}", serializer);
        return serializer;
    }
}
