package eu.dnetlib.repo.manager.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@Configuration
@EnableMethodSecurity(prePostEnabled = true, proxyTargetClass = true)
public class GlobalSecurityConfiguration {

}
