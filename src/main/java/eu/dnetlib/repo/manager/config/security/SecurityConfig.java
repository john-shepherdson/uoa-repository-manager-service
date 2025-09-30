package eu.dnetlib.repo.manager.config.security;

import eu.dnetlib.repo.manager.config.OpenAIREAuthoritiesMapper;
import eu.dnetlib.repo.manager.config.security.filters.RedirectUrlFilter;
import eu.dnetlib.repo.manager.config.security.handlers.LoginWithRedirectSuccessHandler;
import eu.dnetlib.repo.manager.config.security.handlers.LogoutWithRedirectSuccessHandler;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.authority.mapping.GrantedAuthoritiesMapper;
import org.springframework.security.oauth2.client.*;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestRedirectFilter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;

@Configuration
public class SecurityConfig {

    private final AuthenticationSuccessHandler authenticationSuccessHandler;
    private final LogoutSuccessHandler logoutSuccessHandler;

    public SecurityConfig(LoginWithRedirectSuccessHandler authenticationSuccessHandler, LogoutWithRedirectSuccessHandler logoutSuccessHandler) {
        this.authenticationSuccessHandler = authenticationSuccessHandler;
        this.logoutSuccessHandler = logoutSuccessHandler;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .addFilterBefore(new RedirectUrlFilter(), OAuth2AuthorizationRequestRedirectFilter.class)
                .oauth2Login(oauth2login -> oauth2login
                        .successHandler(authenticationSuccessHandler)
                )
                .oauth2Client(withDefaults -> {})
                .csrf().disable()
                .authorizeRequests()
                .regexMatchers("/actuator/.*").permitAll()
                .regexMatchers("/repositories/.*/metrics/?.*").permitAll()
                .regexMatchers("/metrics").permitAll()
                .regexMatchers("/stats/.*").permitAll()
                .regexMatchers("/communities.*").permitAll()
                .antMatchers("/api-docs/**", "/swagger-ui/**").permitAll()
                .anyRequest().authenticated()
                .and()
                .logout()
                .logoutSuccessHandler(logoutSuccessHandler)
                .clearAuthentication(true)
                .invalidateHttpSession(true)
                .deleteCookies();

        return http.build();
    }


    @Bean
    OAuth2AuthorizedClientManager authorizedClientManager(ClientRegistrationRepository clientRepository,
                                                          OAuth2AuthorizedClientService auth2ClientService) {
        OAuth2AuthorizedClientProvider provider = OAuth2AuthorizedClientProviderBuilder
                .builder()
                .authorizationCode()
                .refreshToken()
                .build();
        var manager = new AuthorizedClientServiceOAuth2AuthorizedClientManager(clientRepository, auth2ClientService);
        manager.setAuthorizedClientProvider(provider);
        return manager;
    }

    @Bean
    GrantedAuthoritiesMapper authoritiesMapper() {
        return new OpenAIREAuthoritiesMapper();
    }
}
