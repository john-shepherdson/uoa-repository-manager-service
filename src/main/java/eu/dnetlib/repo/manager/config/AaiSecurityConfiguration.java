package eu.dnetlib.repo.manager.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.authority.mapping.GrantedAuthoritiesMapper;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class AaiSecurityConfiguration {

    @Value("${services.provide.aai.oidc.webURL}")
    private String logoutSuccessUrl;

    @Value("${services.provide.aai.oidc.webURL}")
    private String webAppFrontEnd;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .oauth2Login(oauth2login -> oauth2login
                        .successHandler(frontEndRedirect())
                )
                .csrf().disable()
                .authorizeRequests()
                    .regexMatchers("/actuator/.*").permitAll()
                    .regexMatchers("/repositories/.*/metrics/?.*").permitAll()
                    .regexMatchers("/metrics").permitAll()
                    .regexMatchers("/communities.*").permitAll()
                    .antMatchers("/api-docs/**","/swagger-ui/**").permitAll()
                    .anyRequest().authenticated()
                .and()
                .logout()
                .clearAuthentication(true)
                .invalidateHttpSession(true)
                .deleteCookies()
                .logoutSuccessUrl(logoutSuccessUrl);
        return http.build();
    }

//    private LogoutSuccessHandler oidcLogoutSuccessHandler() {
//        OidcClientInitiatedLogoutSuccessHandler oidcLogoutSuccessHandler =
//                new OidcClientInitiatedLogoutSuccessHandler(
//                        this.clientRegistrationRepository);
//
//        oidcLogoutSuccessHandler.setPostLogoutRedirectUri(applicationProperties.getLogoutRedirect());
//
//        return oidcLogoutSuccessHandler;
//    }


    @Bean
    GrantedAuthoritiesMapper authoritiesMapper() {
        return new OpenAIREAuthoritiesMapper();
    }

    @Bean(initMethod = "init")
    public FrontEndLinkURIAuthenticationSuccessHandler frontEndRedirect() {
        FrontEndLinkURIAuthenticationSuccessHandler frontEnd = new FrontEndLinkURIAuthenticationSuccessHandler();
        frontEnd.setFrontEndURI(webAppFrontEnd);
        return frontEnd;
    }

}
