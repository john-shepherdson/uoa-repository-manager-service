package eu.dnetlib.repo.manager.config.security;

import org.springframework.security.oauth2.core.OAuth2AccessToken;
import org.springframework.security.web.authentication.WebAuthenticationDetails;

import javax.servlet.http.HttpServletRequest;
import java.io.Serializable;
import java.time.Duration;
import java.time.Instant;

public class AuthDetails extends WebAuthenticationDetails implements Serializable {

    String tokenFingerPrint;
    Instant authoritiesValidUntil;

    public AuthDetails(HttpServletRequest request, OAuth2AccessToken accessToken) {
        super(request);
        tokenFingerPrint = fingerPrint(accessToken.getTokenValue());
        authoritiesValidUntil = accessToken.getExpiresAt();
    }

    public AuthDetails(WebAuthenticationDetails request, OAuth2AccessToken accessToken) {
        super(request.getRemoteAddress(), request.getSessionId());
        tokenFingerPrint = fingerPrint(accessToken.getTokenValue());
        authoritiesValidUntil = accessToken.getExpiresAt();
    }

    public AuthDetails(String remoteAddress, String sessionId, OAuth2AccessToken accessToken) {
        super(remoteAddress, sessionId);
        tokenFingerPrint = fingerPrint(accessToken.getTokenValue());
        authoritiesValidUntil = accessToken.getExpiresAt();
    }

    public static String fingerPrint(String token) {
        return Integer.toHexString(token.hashCode());
    }

    public boolean isExpiring(String accessTokenValue) {
        return !tokenFingerPrint.equals(fingerPrint(accessTokenValue)) || authoritiesValidUntil == null || Instant.now().plus(Duration.ofSeconds(60)).isAfter(authoritiesValidUntil);
    }

}
