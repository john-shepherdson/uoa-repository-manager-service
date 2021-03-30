package eu.dnetlib.repo.manager.service;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import eu.dnetlib.repo.manager.domain.dto.Role;
import eu.dnetlib.repo.manager.utils.HttpUtils;
import eu.dnetlib.repo.manager.utils.JsonUtils;
import org.apache.log4j.Logger;
import org.mitre.openid.connect.model.OIDCAuthenticationToken;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AaiUserRoleServiceImpl implements AaiUserRoleService {

    private static final Logger logger = Logger.getLogger(AaiUserRoleServiceImpl.class);

    @Value("2")
    private String coid;

    @Autowired
    public HttpUtils httpUtils;

    @Autowired
    public JsonUtils jsonUtils;

    private String mapType(String type) {
        if(type.equals("datasource")) {
            type = "datasource";
        }
        return type;
    }

    public String getRepoNameWithoutType(String fullName, String prefix) {
        if ( fullName != null && prefix != null && fullName.startsWith(prefix) ) {
            return fullName.substring(prefix.length());
        }
        return null;
    }

    public String getRoleIdByRepoId(String repoId, String prefix) {
        String roleId = "";
        if ( repoId != null && prefix != null ) {
            roleId = prefix + "." + repoId.replaceAll(":", "$");
            return roleId;
        } else {
            return null;
        }

    }

    /**
     * 1. Get CoPersonId by Email
     * @param email
     * @return
     */
    public Integer getCoPersonIdByEmail(String email) {
        Map<String, String> params = new HashMap<>();
        params.put("coid", coid);
        params.put("mail", email);
        JsonElement response = httpUtils.get("co_people.json", params);
        if(response != null) {
            JsonArray coPeople = response.getAsJsonObject().get("CoPeople").getAsJsonArray();
            if(coPeople.size() > 0) {
                return coPeople.get(0).getAsJsonObject().get("Id").getAsInt();
            }
        }
        return null;
    }

    /**
     * 2. Get CoPersonId by AAI identifier
     */
    public Integer getCoPersonIdByIdentifier() {
        try {
            OIDCAuthenticationToken authentication = (OIDCAuthenticationToken) SecurityContextHolder.getContext().getAuthentication();
            String sub = authentication.getUserInfo().getSub();
            Map<String, String> params = new HashMap<>();
            params.put("coid", coid);
            params.put("search.identifier", sub);
            JsonElement response = httpUtils.get("co_people.json", params);
            return (response != null) ? response.getAsJsonObject().get("CoPeople").getAsJsonArray().get(0).getAsJsonObject().get("Id").getAsInt() : null;
        } catch (Exception e) {
            logger.error("Get User info: An error occurred ", e);
            return null;
        }
    }

    /**
     * 3. Get all OpenAIRE cous
     */
    public JsonArray getCous() {
        Map<String, String> params = new HashMap<>();
        params.put("coid", coid);
        JsonElement response = httpUtils.get("cous.json", params);
        return (response != null) ? response.getAsJsonObject().get("Cous").getAsJsonArray() : new JsonArray();
    }

    /**
     * 4. Get a couId by type.id
     *
     * @param type
     * @param id It is the datasourceId (e.g openaire____$$45e3c7b69bcee6cc5fa945c9e183deb9)
     * @return
     */
    public Integer getCouId(String type, String id) {
        JsonArray cous = getCous();
        Integer couId = null;
        for (JsonElement cou : cous) {
            if (cou.getAsJsonObject().get("Name").getAsString().equals(mapType(type) + "." + id)) {
                couId = cou.getAsJsonObject().get("Id").getAsInt();
            }
        }
        return couId;
    }

    /**
     * 5. Get User non admin roles
     * @param coPersonId
     * @return
     */
    public JsonArray getRoles(Integer coPersonId) {
        Map<String, String> params = new HashMap<>();
        params.put("copersonid", coPersonId.toString());
        JsonElement response = httpUtils.get("co_person_roles.json", params);
        return (response != null) ? response.getAsJsonObject().get("CoPersonRoles").getAsJsonArray() : new JsonArray();
    }

    /**
     * 6. Get Role id of User base on couId.
     * @param coPersonId
     * @param couId
     * @return
     */
    public Integer getRoleId(Integer coPersonId, Integer couId) {
        JsonArray roles = getRoles(coPersonId);
        for (JsonElement role : roles) {
            JsonObject object = role.getAsJsonObject();
            if (object.get("CouId").getAsInt() == couId && !object.get("Status").getAsString().equals("Deleted")) {
                return object.get("Id").getAsInt();
            }
        }
        return null;
    }

    /**
     * 16. Create a new role
     * @param role
     */
    public void createRole(Role role) {
        httpUtils.post("cous.json", jsonUtils.createNewCou(role));
    }

    /**
     * 14. Assign a member role to a User
     * @param coPersonId The id of a person in OpenAIRE
     * @param couId The id of a role in OpenAIRE (result of getCouId)
     * @param id The id that is returned from getRoleId (role's id)
     */
    public void assignMemberRole(Integer coPersonId, Integer couId, Integer id) {
        if (id != null) {
            httpUtils.put("co_person_roles/" + id.toString() + ".json", jsonUtils.coPersonRoles(coPersonId, couId, "Active"));
        } else {
            httpUtils.post("co_person_roles.json", jsonUtils.coPersonRoles(coPersonId, couId, "Active"));
        }
    }

    /**
     * 15. Remove a member role from a User
     * @param coPersonId The id of a person in OpenAIRE
     * @param couId The id of a role in OpenAIRE (result of getCouId)
     * @param id The id that is returned from getRoleId (role's id)
     */
    public void removeMemberRole(Integer coPersonId, Integer couId, Integer id) {
        httpUtils.put("co_person_roles/" + id.toString() + ".json", jsonUtils.coPersonRoles(coPersonId, couId, "Deleted"));
    }

    /**
     * 12. Get All Users that have a specific role
     */
    public JsonArray getUsersByCouId(Integer couId) {
        Map<String, String> params = new HashMap<>();
        params.put("couid", couId.toString());
        JsonElement response = httpUtils.get("co_person_roles.json", params);
        JsonArray infos = (response != null) ? response.getAsJsonObject().get("CoPersonRoles").getAsJsonArray() : new JsonArray();
//        JsonArray users = new JsonArray();
//        infos.forEach(info -> {
//            JsonObject user = new JsonObject();
//            user.addProperty("email", info.getAsJsonObject().get("Mail").getAsString());
//            user.addProperty("memberSince", info.getAsJsonObject().get("Created").getAsString());
//            emails.add(user);
//        });
        return infos;
    }

    /**
     * 9. Get Groups of a Cou
     */
    public JsonArray getCouGroups(Integer couId) {
        Map<String, String> params = new HashMap<>();
        params.put("coid", coid);
        params.put("couid", couId.toString());
        JsonElement response = httpUtils.get("co_groups.json", params);
        return (response != null) ? response.getAsJsonObject().get("CoGroups").getAsJsonArray() : new JsonArray();
    }

    /**
     * 10. Get Admin Group of a Cou
     */
    public JsonObject getCouAdminGroup(Integer couId) {
        JsonArray groups = getCouGroups(couId);
        for (JsonElement group : groups) {
            if (group.getAsJsonObject().get("Name").getAsString().contains("admins")) {
                return group.getAsJsonObject();
            }
        }
        return null;
    }
}
