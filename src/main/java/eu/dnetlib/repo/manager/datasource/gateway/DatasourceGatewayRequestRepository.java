package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DatasourceGatewayRequestRepository extends CrudRepository<DatasourceGatewayRequest, Long> {

    List<DatasourceGatewayRequest> findAllByDatasourceIdAndStatus(String datasourceId, DatasourceGatewayRequest.Status status);

    boolean existsByDatasourceIdAndRequestTypeAndStatus(String datasourceId, DatasourceGatewayRequest.RequestType requestType, DatasourceGatewayRequest.Status status);
    List<DatasourceGatewayRequest> findAllByDatasourceIdAndRequestTypeAndStatus(String datasourceId, DatasourceGatewayRequest.RequestType requestType, DatasourceGatewayRequest.Status status);

    Page<DatasourceGatewayRequest> findAll(Pageable pageable);
    Page<DatasourceGatewayRequest> findAllByDatasourceId(String datasourceId, Pageable pageable);
}
