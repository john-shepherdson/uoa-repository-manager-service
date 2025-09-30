package eu.dnetlib.repo.manager.datasource.gateway.application;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;

import static eu.dnetlib.repo.manager.datasource.gateway.application.SpecificationUtils.*;


public record DatasourceGatewayRequestCriteria(
        String keyword,
        List<String> datasourceIds,
        String sourceGatewayId,
        String targetGatewayId,
        DatasourceGatewayRequest.RequestType requestType,
        DatasourceGatewayRequestRole requestedBy,
        DatasourceGatewayRequest.Status status
) {

    @SuppressWarnings("unchecked")
    public <T> Specification<T> toSpecification() {
        return (Specification<T>) Specification
                .where(in("datasource.id", datasourceIds()))
                .and(eq("sourceGateway.id", sourceGatewayId()))
                .and(eq("targetGateway.id", targetGatewayId()))
                .and(eq("requestType", requestType()))
                .and(eq("requestedBy", requestedBy()))
                .and(eq("status", status()))
                .and(SpecificationUtils.keyword(keyword(), List.of("datasource.id", "datasource.label", "targetGateway.id", "targetGateway.label")));
    }
}
