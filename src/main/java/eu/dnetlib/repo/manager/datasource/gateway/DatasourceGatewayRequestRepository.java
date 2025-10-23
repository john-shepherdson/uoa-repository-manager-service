package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DatasourceGatewayRequestRepository extends CrudRepository<DatasourceGatewayRequest, Long>, JpaSpecificationExecutor<DatasourceGatewayRequest> {

    List<DatasourceGatewayRequest> findAllByDatasourceIdAndStatus(String datasourceId, DatasourceGatewayRequest.Status status);

    boolean existsByDatasourceIdAndRequestTypeAndTargetGateway_IdAndStatus(String datasourceId, DatasourceGatewayRequest.RequestType requestType, String targetGatewayId, DatasourceGatewayRequest.Status status);

    boolean existsByDatasourceIdAndRequestTypeAndStatus(String datasourceId, DatasourceGatewayRequest.RequestType requestType, DatasourceGatewayRequest.Status status);

    List<DatasourceGatewayRequest> findAllByDatasourceIdAndRequestTypeAndStatus(String datasourceId, DatasourceGatewayRequest.RequestType requestType, DatasourceGatewayRequest.Status status);

    Page<DatasourceGatewayRequest> findAll(Pageable pageable);

    Page<DatasourceGatewayRequest> findAllByDatasourceId(String datasourceId, Pageable pageable);

    @Query("""
            select r from DatasourceGatewayRequest r
            where (
                (r.sourceGateway.id = :gatewayId and r.requestedBy = 'DATASOURCE_ADMIN')
                or (r.sourceGateway.id = :gatewayId and r.requestedBy = 'TARGET_GATEWAY_ADMIN')
                or (r.targetGateway.id = :gatewayId and r.requestedBy = 'DATASOURCE_ADMIN')
               )
               and (:requestType is null or r.requestType = :requestType)
               and (:status is null or r.status = :status)
               and (:keyword is null
                    or (LOWER(r.datasource.id) like CONCAT('%', LOWER(:keyword), '%')
                    or LOWER(r.datasource.label) like CONCAT('%', LOWER(:keyword), '%')
                    or LOWER(r.targetGateway.id) like CONCAT('%', LOWER(:keyword), '%')
                    or LOWER(r.targetGateway.label) like CONCAT('%', LOWER(:keyword), '%'))
                    )
            """)
    Page<DatasourceGatewayRequest> findAllGatewayActions(
            @Param("gatewayId") String gatewayId,
            @Param("requestType") DatasourceGatewayRequest.RequestType requestType,
            @Param("status") DatasourceGatewayRequest.Status status,
            @Param("keyword") String keyword,
            Pageable pageable
    );

    @Query("""
              select r from DatasourceGatewayRequest r
              where (r.targetGateway.id = :gatewayId and r.requestedBy = 'TARGET_GATEWAY_ADMIN')
                and (:requestType is null or r.requestType = :requestType)
                and (:status is null or r.status = :status)
                and (:keyword is null
                    or (LOWER(r.datasource.id) like CONCAT('%', LOWER(:keyword), '%')
                    or LOWER(r.datasource.label) like CONCAT('%', LOWER(:keyword), '%')
                    or LOWER(r.targetGateway.id) like CONCAT('%', LOWER(:keyword), '%')
                    or LOWER(r.targetGateway.label) like CONCAT('%', LOWER(:keyword), '%'))
                )
            """)
    Page<DatasourceGatewayRequest> findAllGatewayRequests(
            @Param("gatewayId") String gatewayId,
            @Param("requestType") DatasourceGatewayRequest.RequestType requestType,
            @Param("status") DatasourceGatewayRequest.Status status,
            @Param("keyword") String keyword,
            Pageable pageable
    );

    @Query("""
              select r from DatasourceGatewayRequest r
              where (:datasourceId is null or r.datasource.id = :datasourceId)
                and (:sourceGatewayId is null or r.sourceGateway.id = :sourceGatewayId)
                and (:targetGatewayId is null or r.targetGateway.id = :targetGatewayId)
                and (:requestType is null or r.requestType = :requestType)
                and (:requestedBy is null or r.requestedBy = :requestedBy)
                and (:status is null or r.status = :status)
            """)
    Page<DatasourceGatewayRequest> search(
            @Param("datasourceId") String datasourceId,
            @Param("sourceGatewayId") String sourceGatewayId,
            @Param("targetGatewayId") String targetGatewayId,
            @Param("requestType") DatasourceGatewayRequest.RequestType requestType,
            @Param("requestedBy") DatasourceGatewayRequestRole requestedBy,
            @Param("status") DatasourceGatewayRequest.Status status,
            Pageable pageable
    );

}
