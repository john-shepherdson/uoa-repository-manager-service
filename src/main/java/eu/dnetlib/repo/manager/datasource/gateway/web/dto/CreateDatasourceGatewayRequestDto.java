package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

import javax.validation.Valid;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Valid
public class CreateDatasourceGatewayRequestDto {
    @NotBlank
    String datasourceId;
    @NotBlank
    String gatewayId;
    @NotNull
    DatasourceGatewayRequest.RequestType requestType;
    String comment;

    public CreateDatasourceGatewayRequestDto() {}

    public String getDatasourceId() {
        return datasourceId;
    }

    public void setDatasourceId(String datasourceId) {
        this.datasourceId = datasourceId;
    }

    public String getGatewayId() {
        return gatewayId;
    }

    public void setGatewayId(String gatewayId) {
        this.gatewayId = gatewayId;
    }

    public DatasourceGatewayRequest.RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(DatasourceGatewayRequest.RequestType requestType) {
        this.requestType = requestType;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
