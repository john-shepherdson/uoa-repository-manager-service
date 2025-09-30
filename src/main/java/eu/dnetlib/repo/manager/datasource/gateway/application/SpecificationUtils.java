package eu.dnetlib.repo.manager.datasource.gateway.application;

import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.From;
import javax.persistence.criteria.Path;
import javax.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

public class SpecificationUtils {

    /**
     * Case-insensitive keyword search across multiple string fields.
     * Splits the {@param input} into tokens, requiring ALL tokens to appear in ANY of the fields.
     *
     * @param input  the search input
     * @param fields the fields to search into
     * @param <T>    the entity type
     * @return a {@link Specification}
     */
    public static <T> Specification<T> keyword(String input, List<String> fields) {
        final String[] tokens = normalize(input);
        if (tokens.length == 0 || fields.isEmpty()) {
            return (root, q, cb) -> cb.conjunction();
        }
        return (root, q, cb) -> {
            // For each token, build (LOWER(field1) LIKE %token% OR LOWER(field2) LIKE %token% OR ...)
            List<Predicate> andPredicates = new ArrayList<>();
            for (String token : tokens) {
                var orPredicates = new ArrayList<Predicate>();
                for (String f : fields) {
                    orPredicates.add(
                            cb.like(cb.lower((Path<String>) path(root, f)), "%" + token + "%")
                    );
                }
                andPredicates.add(cb.or(orPredicates.toArray(Predicate[]::new)));
            }
            return cb.and(andPredicates.toArray(Predicate[]::new));
        };
    }

    /**
     * Creates a {@link Specification} checking if the expression is a member of the provided collection.
     *
     * @param path   the path of the field
     * @param values the collection
     * @param <T>    the entity type
     * @return the {@link Specification} object
     */
    public static <T> Specification<T> in(String path, Collection<?> values) {
        return (root, query, cb) -> {
            if (values == null || values.isEmpty()) {
                return cb.conjunction();
            }
            Path<?> p = path(root, path);
            return p.in(values);
        };
    }

    /**
     * Creates a {@link Specification} checking equality using
     * {@link javax.persistence.criteria.CriteriaBuilder#equal(javax.persistence.criteria.Expression, Object) CriteriaBuilder.equal}.
     * <p>
     * If the given {@code value} is {@code null}, this specification resolves to
     * {@link javax.persistence.criteria.CriteriaBuilder#conjunction() CriteriaBuilder.conjunction()} (always true).
     *
     * @param path  the path of the field
     * @param value the value to
     * @param <T>   the entity type
     * @return the {@link Specification} object
     */
    public static <T> Specification<T> eq(String path, Object value) {
        return (root, q, cb) ->
                value == null ? cb.conjunction() : cb.equal(path(root, path), value);
    }

    /**
     * Resolves a dot-separated attribute path into a {@link Path} starting from the given root.
     *
     * @param root    the root or join to start navigation from
     * @param dotPath the attribute path, potentially nested, using dot notation
     * @return the resolved {@link Path} corresponding to the given attribute path
     */
    private static Path<?> path(From<?, ?> root, String dotPath) {
        Path<?> p = root;
        for (String part : dotPath.split("\\.")) {
            p = p.get(part);
        }
        return p;
    }

    /**
     * Splits an input String on dot, comma and space characters and returns tokens to lower-case.
     *
     * @param raw the input string
     * @return an array of tokens in lower case
     */
    private static String[] normalize(String raw) {
        String s = raw == null ? "" : raw.trim().toLowerCase();
        if (s.isBlank()) {
            return new String[0];
        }
        // split to tokens
        return s.split("[\\s.,]+");
    }

    private SpecificationUtils() {
    }
}
