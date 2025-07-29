package eu.dnetlib.repo.manager.controllers;

import eu.dnetlib.repo.manager.domain.dto.Role;
import eu.dnetlib.repo.manager.service.aai.registry.AaiRegistryService;
import eu.dnetlib.repo.manager.service.security.AuthoritiesUpdater;
import eu.dnetlib.repo.manager.service.security.AuthorizationService;
import eu.dnetlib.repo.manager.service.security.RoleMappingService;
import eu.dnetlib.repo.manager.utils.JsonUtils;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

//@RestController
//@RequestMapping(value = "/role-management")
//@Api(description = "Role Management", value = "role-management")
public class UserRoleController {

    private final AaiRegistryService aaiRegistryService;
    private final AuthoritiesUpdater authoritiesUpdater;
    private final RoleMappingService roleMappingService;
    private final AuthorizationService authorizationService;

    UserRoleController(AaiRegistryService aaiRegistryService,
                       AuthoritiesUpdater authoritiesUpdater,
                       RoleMappingService roleMappingService,
                       AuthorizationService authorizationService) {
        this.aaiRegistryService = aaiRegistryService;
        this.authoritiesUpdater = authoritiesUpdater;
        this.roleMappingService = roleMappingService;
        this.authorizationService = authorizationService;
    }

    /**
     * Get the role with the given id.
     **/
    @RequestMapping(method = RequestMethod.GET, path = "/role/{id}")
//    @PreAuthorize("hasAnyAuthority('Registered_User', 'Super_Administrator', 'Content_Provider_Dashboard_Administrator')")
    public ResponseEntity<?> getRole(@RequestParam(value = "type", defaultValue = "datasource") String type, @PathVariable("id") String id) {
        int roleId = aaiRegistryService.getCouId(type, id);
        return ResponseEntity.ok(JsonUtils.createResponse("Role id is: " + roleId).toString());
    }

    /**
     * Create a new role with the given name and description.
     **/
    @RequestMapping(method = RequestMethod.POST, path = "/role")
    @PreAuthorize("hasAnyAuthority('Super_Administrator')")
    public ResponseEntity<?> createRole(@RequestBody Role role) {
        aaiRegistryService.createRole(role);
        return ResponseEntity.ok(JsonUtils.createResponse("Role has been created").toString());
    }

    /**
     * Subscribe to a type(Community, etc.) with id(ee, egi, etc.)
     */
    @RequestMapping(method = RequestMethod.POST, path = "/subscribe/{type}/{id}")
    @PreAuthorize("hasAnyAuthority('Super_Administrator', 'Content_Provider_Dashboard_Administrator')")
    public ResponseEntity<?> subscribe(@PathVariable("type") String type, @PathVariable("id") String id) {
        Integer coPersonId = aaiRegistryService.getCoPersonIdByIdentifier();
        if (coPersonId == null) {
            coPersonId = aaiRegistryService.getCoPersonIdsByEmail().get(0);
        }
        Integer couId = aaiRegistryService.getCouId(type, id);
        if (couId != null) {
            aaiRegistryService.assignMemberRole(coPersonId, couId);

            // Add role to current authorities
            authoritiesUpdater.addRole(roleMappingService.repositoryIdToAuthority(id));

            return ResponseEntity.ok(JsonUtils.createResponse("Role has been assigned").toString());
        } else {

            return new ResponseEntity<>(JsonUtils.createResponse("Role has not been found").toString(), HttpStatus.NOT_FOUND);
        }
    }
    /////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////////////////

    @RequestMapping(method = RequestMethod.GET, path = "/users/couid/{id}")
    @PreAuthorize("hasAnyAuthority('Super_Administrator', 'Content_Provider_Dashboard_Administrator')")
    public ResponseEntity<String> getUsersByCouId(@PathVariable("id") Integer id) {
//        calls.getUserByCoId()
        return ResponseEntity.ok(aaiRegistryService.getUsersByCouId(id).toString());
    }


    @RequestMapping(method = RequestMethod.GET, path = "/users/{email}/roles")
    @PreAuthorize("hasAnyAuthority('Super_Administrator', 'Content_Provider_Dashboard_Administrator') or hasAuthority('Registered_User') and authentication.userInfo.email==#email")
    public ResponseEntity<Collection<String>> getRolesByEmail(@PathVariable("email") String email) {
        return ResponseEntity.ok(authorizationService.getUserRolesByEmail(email));
    }


    @RequestMapping(method = RequestMethod.GET, path = "/user/roles/my")
    @PreAuthorize("hasAuthority('Registered_User')")
    public ResponseEntity<Collection<String>> getRoleNames() {
        return ResponseEntity.ok(authorizationService.getUserRoles());
    }

}
