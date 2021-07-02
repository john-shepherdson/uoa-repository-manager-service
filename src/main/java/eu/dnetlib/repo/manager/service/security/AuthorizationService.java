package eu.dnetlib.repo.manager.service.security;

public interface AuthorizationService {

    /**
     *
     * @param type
     * @param id
     * @return
     */
    String member(String type, String id);
}
