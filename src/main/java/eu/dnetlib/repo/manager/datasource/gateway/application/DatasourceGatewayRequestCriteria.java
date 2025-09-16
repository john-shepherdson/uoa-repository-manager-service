package eu.dnetlib.repo.manager.datasource.gateway.application;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.From;
import javax.persistence.criteria.Path;

public record DatasourceGatewayRequestCriteria(
        String datasourceId,
        String sourceGatewayId,
        String targetGatewayId,
        DatasourceGatewayRequest.RequestType requestType,
        DatasourceGatewayRequestRole requestBy,
        DatasourceGatewayRequest.Status status
) {

    public Specification<DatasourceGatewayRequest> toSpecification() {
        return Specification
                .where(equals("datasource.id", datasourceId()))
                .and(equals("sourceGateway.id", sourceGatewayId()))
                .and(equals("targetGateway.id", targetGatewayId()))
                .and(equals("requestType", requestType()))
                .and(equals("requestBy", requestBy()))
                .and(equals("status", status()));
    }

    private static Specification<DatasourceGatewayRequest> equals(String path, Object val) {
        return (root, q, cb) ->
                val == null ? cb.conjunction() : cb.equal(path(root, path), val);
    }

    private static Path<?> path(From<?, ?> root, String dotPath) {
        Path<?> p = root;
        for (String part : dotPath.split("\\.")) {
            p = p.get(part);
        }
        return p;
    }
}
