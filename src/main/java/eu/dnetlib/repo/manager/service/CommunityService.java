package eu.dnetlib.repo.manager.service;

import java.util.List;

public interface CommunityService {
    Object getCommunity(String communityId);

    List<?> getCommunities();
}
