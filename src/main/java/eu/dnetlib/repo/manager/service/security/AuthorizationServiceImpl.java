package eu.dnetlib.repo.manager.service.security;

import com.google.gson.JsonElement;
import eu.dnetlib.repo.manager.domain.dto.Role;
import eu.dnetlib.repo.manager.domain.dto.User;
import eu.dnetlib.repo.manager.exception.ResourceNotFoundException;
import eu.dnetlib.repo.manager.service.aai.registry.AaiRegistryService;
import org.mitre.openid.connect.model.OIDCAuthenticationToken;
import org.mitre.openid.connect.model.UserInfo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Service("authorizationService")
public class AuthorizationServiceImpl implements AuthorizationService {

    private static final Logger logger = LoggerFactory.getLogger(AuthorizationServiceImpl.class);

    public static final String SUPER_ADMINISTRATOR = "SUPER_ADMINISTRATOR";
    public static final String CONTENT_PROVIDER_DASHBOARD_ADMINISTRATOR = "CONTENT_PROVIDER_DASHBOARD_ADMINISTRATOR";
    public static final String REGISTERED_USER = "REGISTERED_USER";

    private final RoleMappingService roleMappingService;
    private final AaiRegistryService aaiRegistryService;
    private final AuthoritiesUpdater authoritiesUpdater;

    @Autowired
    AuthorizationServiceImpl(RoleMappingService roleMappingService, AaiRegistryService aaiRegistryService,
                             AuthoritiesUpdater authoritiesUpdater) {
        this.roleMappingService = roleMappingService;
        this.aaiRegistryService = aaiRegistryService;
        this.authoritiesUpdater = authoritiesUpdater;
    }

    private String mapType(String type) {
        if (type.equals("datasource")) {
            type = "datasource";
        }
        return type;
    }

    /**
     * Type = DATASOURCE
     */
    @Override
    public String member(String type, String id) {
        return mapType(type).toUpperCase() + "_" + id.toUpperCase();
    }

    @Override
    public boolean isMemberOf(String repoId) {
        String repoRole = roleMappingService.convertRepoIdToEncodedAuthorityId(repoId);
        return SecurityContextHolder.getContext().getAuthentication().getAuthorities()
                .stream().anyMatch(authority -> authority.toString().equals(repoRole));
    }

    @Override
    public boolean isMemberOfInterface(String interfaceId) {

        //TODO blame Konstantinos Spyrou. He forced my hand...
        String repoId = interfaceId.split("::")[1] + "::" + interfaceId.split("::")[2];

        return isMemberOf(repoId);
    }

    @Override
    public List<User> getAdminsOfRepo(String repoId) {

        // find couId by role name
        String role = roleMappingService.getRoleIdByRepoId(repoId);
        Integer couId = aaiRegistryService.getCouId(role);
        return aaiRegistryService.getUsers(couId);
    }


    @Override
    public boolean addAdmin(String resourceId, String email) throws ResourceNotFoundException {
        Integer coPersonId = aaiRegistryService.getCoPersonIdByEmail(email);
        if (coPersonId != null) {
            String role = roleMappingService.getRoleIdByRepoId(resourceId);
            Integer couId = aaiRegistryService.getCouId(role);
            if (couId != null) {
                aaiRegistryService.assignMemberRole(coPersonId, couId);

                // Add role to user current authorities
                for (String userId : aaiRegistryService.getUserIdentifiersByEmail(email)) {
                    authoritiesUpdater.addRole(userId, roleMappingService.convertRepoIdToAuthority(resourceId));
                }

                return true;
            } else {
                throw new ResourceNotFoundException("Cannot find CouId for role: " + role);
            }
        } else {
            throw new ResourceNotFoundException("Cannot find coPersonId for user with email: " + email);
        }
    }

    @Override
    public boolean removeAdmin(String resourceId, String email) throws ResourceNotFoundException {
        Integer coPersonId = aaiRegistryService.getCoPersonIdByEmail(email);
        if (coPersonId != null) {
            String role = roleMappingService.getRoleIdByRepoId(resourceId);
            Integer couId = aaiRegistryService.getCouId(role);
            Integer roleId = null;
            if (couId != null) {
                roleId = aaiRegistryService.getRoleId(coPersonId, couId);
            }
            if (couId != null && roleId != null) {
                aaiRegistryService.removeMemberRole(coPersonId, couId, roleId);

                // Remove role from user current authorities
                for (String userId : aaiRegistryService.getUserIdentifiersByEmail(email)) {
                    authoritiesUpdater.removeRole(userId, roleMappingService.convertRepoIdToAuthority(resourceId));
                }

                return true;
            } else {
                throw new ResourceNotFoundException("Cannot find CouId for role: " + role);
            }
        } else {
            throw new ResourceNotFoundException("Cannot find coPersonId for user with email: " + email);
        }
    }

    @Override
    public void createAndAssignRoleToAuthenticatedUser(String resourceId, String roleDescription) {
        // Create new role
        String newRoleName = roleMappingService.getRoleIdByRepoId(resourceId);
        Role newRole = new Role(newRoleName, roleDescription);

        Integer couId;
        try {
            couId = aaiRegistryService.createRole(newRole);
        } catch (HttpClientErrorException e) {
            couId = aaiRegistryService.getCouId(newRoleName);
            if (couId == null) {
                logger.error(String.format("Could not create role '%s'", newRoleName), e);
            }
        } catch (Exception e) {
            logger.error(String.format("Could not create role '%s'", newRoleName), e);
            throw e;
        }

        // Assign new role to the current authenticated user
        Integer coPersonId = aaiRegistryService.getCoPersonIdByIdentifier();
        if (couId != null) {
            aaiRegistryService.assignMemberRole(coPersonId, couId);

            // Add role to current user authorities
            authoritiesUpdater.addRole(roleMappingService.convertRepoIdToAuthority(resourceId));
        }
    }

    @Override
    public Collection<String> getUserRoles() {
        Collection<String> roles;
        UserInfo userInfo = ((OIDCAuthenticationToken) SecurityContextHolder.getContext().getAuthentication()).getUserInfo();
        roles = getUserRolesByEmail(userInfo.getEmail());

        if (logger.isDebugEnabled()) {
            logger.debug("User Roles: {}", String.join(",", roles));
        }
        return roles;
    }

    @Override
    public Collection<String> getUserRolesByEmail(String email) {
        int coPersonId = aaiRegistryService.getCoPersonIdByEmail(email);
        List<Integer> list = new ArrayList<>();
        for (JsonElement element : aaiRegistryService.getRolesWithStatus(coPersonId, AaiRegistryService.RoleStatus.ACTIVE)) {
            if (element.getAsJsonObject().get("CouId") != null) {
                list.add(element.getAsJsonObject().get("CouId").getAsInt());
            }
        }
        return aaiRegistryService.getCouNames(list).values();
    }

}
