/**
 * Copyright 2025 OpenAIRE AMKE
 * <p>
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * <p>
 * http://www.apache.org/licenses/LICENSE-2.0
 * <p>
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

package eu.dnetlib.repo.manager.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponents;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.List;

@Service
public class CommunityServiceImpl implements CommunityService {

    private final RestTemplate restTemplate;
    private final String baseAddress;

    public CommunityServiceImpl(RestTemplate restTemplate,
                                @Value("${services.community.baseUrl}") String baseAddress) {
        this.restTemplate = restTemplate;
        this.baseAddress = baseAddress;
    }

    @Override
    public Object getCommunity(String communityId) {
        UriComponents uriComponents = UriComponentsBuilder
                .fromHttpUrl(baseAddress)
                .path("/community/{communityId}")
                .buildAndExpand(communityId);
        return restTemplate.getForObject(uriComponents.toString(), Object.class);
    }

    @Override
    public List<?> getCommunities() {
        UriComponents uriComponents = UriComponentsBuilder
                .fromHttpUrl(baseAddress)
                .path("/community/communities")
                .build();
        return fetchList(uriComponents.toString(), new ParameterizedTypeReference<List<Object>>() {});
    }

    private  <T> List<T> fetchList(String url, ParameterizedTypeReference<List<T>> typeRef) {
        ResponseEntity<List<T>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                null,
                typeRef
        );
        return response.getBody();
    }
}