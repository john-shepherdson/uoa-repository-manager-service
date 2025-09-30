package eu.dnetlib.repo.manager.config.security;

import javax.servlet.http.HttpServletRequest;
import java.util.Optional;


public class RedirectUtils {

    private static final String REDIRECT = "CONTINUE_REDIRECT_URL";

    public static String getLogoutRedirect(HttpServletRequest request) {
        return getValidRedirect(request.getHeader("referer"));
    }

    public static String getLoginRedirect(HttpServletRequest request) {
        String redirectTo = Optional.ofNullable((String) request.getSession().getAttribute(REDIRECT)).orElse("/");
        request.getSession().removeAttribute(REDIRECT);
        return getValidRedirect(redirectTo);
    }

    public static void setLoginRedirect(HttpServletRequest request, String redirectUrl) {
        request.getSession().setAttribute(REDIRECT, redirectUrl);
    }

    private static String getValidRedirect(String redirectUrl) {
        if (!isSafeRedirect(redirectUrl)) {
            redirectUrl = "/";
        }
        return redirectUrl;
    }

    private static boolean isSafeRedirect(String redirect) {
        if (redirect == null) return false;
        if (redirect.startsWith("/") && !redirect.startsWith("//")) return true; // relative path
        try {
            var uri = java.net.URI.create(redirect);
            var host = uri.getHost();
            return host != null && (host.endsWith("localtest.me") || host.endsWith(".openaire.eu"));
        } catch (Exception e) {
            return false;
        }
    }
}
