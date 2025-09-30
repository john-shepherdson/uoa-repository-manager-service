package eu.dnetlib.repo.manager.config.security.filters;

import eu.dnetlib.repo.manager.config.security.RedirectUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

import static org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestRedirectFilter.DEFAULT_AUTHORIZATION_REQUEST_BASE_URI;

public class RedirectUrlFilter extends OncePerRequestFilter {

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !request.getRequestURI().startsWith(request.getContextPath() + DEFAULT_AUTHORIZATION_REQUEST_BASE_URI);
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain) throws ServletException, IOException {
        String redirectUrl = request.getParameter("continue");
        RedirectUtils.setLoginRedirect(request, redirectUrl);
        chain.doFilter(request, response);
    }
}
