package eu.dnetlib.repo.manager.config.security;

import eu.dnetlib.repo.manager.domain.dto.User;
import org.springframework.data.domain.AuditorAware;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
public class SecurityAuditorAware implements AuditorAware<String> {

    @Override
    public Optional<String> getCurrentAuditor() {
        var context = SecurityContextHolder.getContext();
        if (context == null || context.getAuthentication() == null) {
            return Optional.of("system");
        }
        var auth = context.getAuthentication();
        User user = User.from(auth);
        return Optional.ofNullable(firstNonNull(user.getEmail(), user.getFullName(), auth.getName()));
    }

    private static String firstNonNull(String... vals) {
        for (var v : vals) if (v != null && !v.isBlank()) return v;
        return null;
    }
}
