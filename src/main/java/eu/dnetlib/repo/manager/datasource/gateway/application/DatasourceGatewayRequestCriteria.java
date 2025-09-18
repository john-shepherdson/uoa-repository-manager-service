package eu.dnetlib.repo.manager.datasource.gateway.application;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.From;
import javax.persistence.criteria.Path;
import javax.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;

public record DatasourceGatewayRequestCriteria(
        String keyword,
        String datasourceId,
        String sourceGatewayId,
        String targetGatewayId,
        DatasourceGatewayRequest.RequestType requestType,
        DatasourceGatewayRequestRole requestBy,
        DatasourceGatewayRequest.Status status
) {

    @SuppressWarnings("unchecked")
    public <T> Specification<T> toSpecification() {
        return (Specification<T>) Specification
                .where(equals("datasource.id", datasourceId()))
                .and(equals("sourceGateway.id", sourceGatewayId()))
                .and(equals("targetGateway.id", targetGatewayId()))
                .and(equals("requestType", requestType()))
                .and(equals("requestBy", requestBy()))
                .and(equals("status", status()))
                .and(keywordSearch(keyword(), List.of("datasource.id", "datasource.label", "targetGateway.id")));
    }

    /**
     * Case-insensitive keyword search across multiple string fields.
     * Splits the {@param input} into tokens, requiring ALL tokens to appear in ANY of the fields.
     *
     * @param input  the search input
     * @param fields the fields to search into
     * @param <T>    the entity type
     * @return a {@link Specification}
     */
    public static <T> Specification<T> keywordSearch(String input, List<String> fields) {
        final String[] tokens = normalize(input);
        if (tokens.length == 0 || fields.isEmpty()) {
            return (root, q, cb) -> cb.conjunction();
        }
        return (root, q, cb) -> {
            // For each token, build (LOWER(field1) LIKE %token% OR LOWER(field2) LIKE %token% OR ...)
            var andPredicates = new ArrayList<Predicate>();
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
     * Splits an input String on dot, comma and space characters and returns tokens to lower-case.
     *
     * @param raw the input string
     * @return an array of tokens in lower case
     */
    private static String[] normalize(String raw) {
        String s = raw == null ? "" : raw.trim().toLowerCase();
        if (s.isBlank()) return new String[0];
        // split to tokens
        return s.split("[\\s.,]+");
    }

    /**
     * Creates a {@link Specification} that checks equality using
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
    private static <T> Specification<T> equals(String path, Object value) {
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
}
