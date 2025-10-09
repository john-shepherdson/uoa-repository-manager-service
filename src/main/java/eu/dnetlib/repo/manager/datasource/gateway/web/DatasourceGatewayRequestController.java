package eu.dnetlib.repo.manager.datasource.gateway.web;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestService;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.CreateDatasourceGatewayRequestDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.DatasourceGatewayRequestCriteriaDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.DatasourceGatewayRequestDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.UpdateDatasourceGatewayRequestDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.mapper.GatewayRequestMapper;
import eu.dnetlib.repo.manager.domain.Paging;
import eu.dnetlib.repo.manager.domain.dto.User;
import eu.dnetlib.repo.manager.service.security.AuthorizationService;
import org.springdoc.api.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.web.SortDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
public class DatasourceGatewayRequestController {

    private final DatasourceGatewayRequestService service;
    private final AuthorizationService authorizationService;
    private final GatewayRequestMapper requestMapper;

    public DatasourceGatewayRequestController(DatasourceGatewayRequestService service,
                                              AuthorizationService authorizationService,
                                              GatewayRequestMapper requestMapper) {
        this.service = service;
        this.authorizationService = authorizationService;
        this.requestMapper = requestMapper;
    }

    @PostMapping("/datasource-gateway-requests/datasources")
    @ResponseStatus(HttpStatus.CREATED)
    public DatasourceGatewayRequestDto createDatasourceRequest(@RequestBody CreateDatasourceGatewayRequestDto request,
                                              Authentication auth) {
        CreateGatewayRequest createGatewayRequest = requestMapper.toCreateRequest(request);
        createGatewayRequest.setRole(DatasourceGatewayRequestRole.DATASOURCE_ADMIN);
        User user = User.from(auth);
        createGatewayRequest.setActor(new IdLabel(user.getEmail(), user.getFullName()));
        return requestMapper.toRequestDto(service.create(createGatewayRequest));
    }

    @PostMapping("/datasource-gateway-requests/gateways")
    @ResponseStatus(HttpStatus.CREATED)
    public DatasourceGatewayRequestDto createGatewayRequest(@RequestBody CreateDatasourceGatewayRequestDto request,
                                              Authentication auth) {
        CreateGatewayRequest createGatewayRequest = requestMapper.toCreateRequest(request);
        createGatewayRequest.setRole(DatasourceGatewayRequestRole.TARGET_GATEWAY_ADMIN);
        User user = User.from(auth);
        createGatewayRequest.setActor(new IdLabel(user.getEmail(), user.getFullName()));
        return requestMapper.toRequestDto(service.create(createGatewayRequest));
    }

    /*
     * TODO:
     *  Gateway Admin Page
     *  - getMyRequests()
     *  - getRequestedForApproval()
     *  Datasource Admin Page
     *  - getRequests(@Nullable Type)
     */

    @GetMapping("/datasource-gateway-requests")
//    @PreAuthorize("hasAuthority('Super_Administrator') or @authorizationService.isGatewayManager()")
    public Paging<DatasourceGatewayRequestDto> getAll(@ParameterObject DatasourceGatewayRequestCriteriaDto criteria,
                                                      @PageableDefault(size = 10)
                                                      @SortDefault.SortDefaults({
                                                              @SortDefault(sort = "status", direction = Sort.Direction.ASC)
                                                      })
                                                      @ParameterObject Pageable pageable) {
        return Paging.of(
                service.getAll(requestMapper.toCriteria(criteria), pageable)
                        .map(requestMapper::toRequestDto)
        );
    }

    @GetMapping("/gateways/{id}/requests")
    public Paging<DatasourceGatewayRequestDto> getGatewayRequests(@PathVariable("id") String gatewayId,
                                                                  @RequestParam(required = false) DatasourceGatewayRequest.RequestType requestType,
                                                                  @RequestParam(required = false) DatasourceGatewayRequest.Status status,
                                                                  @RequestParam(required = false) String keyword,
                                                                  @PageableDefault(size = 10)
                                                                  @SortDefault.SortDefaults({
                                                                          @SortDefault(sort = "status", direction = Sort.Direction.ASC)
                                                                  })
                                                                  @ParameterObject Pageable pageable) {
        return Paging.of(
                service.getGatewayRequests(gatewayId, requestType, status, keyword, pageable)
                        .map(requestMapper::toRequestDto)
        );
    }

    @GetMapping("/gateways/{id}/actions")
    public Paging<DatasourceGatewayRequestDto> getGatewayActions(@PathVariable("id") String gatewayId,
                                                                 @RequestParam(required = false) DatasourceGatewayRequest.RequestType requestType,
                                                                 @RequestParam(required = false) DatasourceGatewayRequest.Status status,
                                                                 @RequestParam(required = false) String keyword,
                                                                 @PageableDefault(size = 10)
                                                                 @SortDefault.SortDefaults({
                                                                         @SortDefault(sort = "status", direction = Sort.Direction.ASC)
                                                                 })
                                                                 @ParameterObject Pageable pageable) {
        return Paging.of(
                service.getGatewayActions(gatewayId, requestType, status, keyword, pageable)
                        .map(requestMapper::toRequestDto)
        );
    }

    @PutMapping("/datasource-gateway-requests/{id}")
    public DatasourceGatewayRequestDto update(@PathVariable Long id,
                                              @RequestBody UpdateDatasourceGatewayRequestDto request,
                                              @RequestParam DatasourceGatewayRequestRole role,
                                              Authentication auth) {
//        var eligible = roleResolver.eligibleRoles(auth, id); // e.g., {SOURCE_GATEWAY_ADMIN, TARGET_GATEWAY_ADMIN}
//        TransferRequestRole role = pickRole(eligible, body == null ? null : body.role());
//        return service.approve(id, role, auth.getName(), body == null ? null : body.comment());
        UpdateGatewayRequest updateGatewayRequest = requestMapper.toUpdateRequest(request);
        User user = User.from(auth);
        updateGatewayRequest.setActorId(new IdLabel(user.getEmail(), user.getFullName()));
        updateGatewayRequest.setRole(role);
        return requestMapper.toRequestDto(service.update(updateGatewayRequest));
    }
//
//    private TransferRequestRole pickRole(Set<TransferRequestRole> eligible, TransferRequestRole requested) {
//        if (requested != null) {
//            if (!eligible.contains(requested)) throw new ForbiddenException("Role not allowed");
//            return requested;
//        }
//        if (eligible.size() == 1) return eligible.iterator().next();
//        throw new UnprocessableEntityException("Multiple eligible roles; specify 'role' in body");
//    }

}
