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

package eu.dnetlib.repo.manager.controllers;

import eu.dnetlib.repo.manager.service.CommunityService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/communities")
@Tag(name="communities", description="Datasource API")
public class CommunityController {

    private static final Logger logger = LoggerFactory.getLogger(DatasourceController.class);

    private final CommunityService communityService;

    public CommunityController(CommunityService communityService) {
        this.communityService = communityService;
        logger.info("CommunityController initialized with CommunityService: {}", communityService);
    }

    @GetMapping()
    public List<?> getCommunities() {
        return communityService.getCommunities();
    }

    @GetMapping("/{communityId}")
    public Object getCommunity(@PathVariable String communityId) {
        return communityService.getCommunity(communityId);
    }
}
