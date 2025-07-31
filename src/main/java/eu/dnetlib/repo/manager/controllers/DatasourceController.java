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

import eu.dnetlib.repo.manager.domain.Repository;
import eu.dnetlib.repo.manager.exception.RepositoryServiceException;
import eu.dnetlib.repo.manager.service.RepositoryService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(value = "/datasources")
@Tag(name = "datasources", description = "Datasource API")
public class DatasourceController {

    private static final Logger logger = LoggerFactory.getLogger(DatasourceController.class);

    RepositoryService repositoryService;

    public DatasourceController(RepositoryService repositoryService) {
        this.repositoryService = repositoryService;
        logger.info("DatasourceController initialized with RepositoryService: {}", repositoryService);
    }

    @GetMapping()
    public List<Repository> getDatasources(
            @RequestParam(name = "primaryGateway", required = false) String primaryCommunity,
            @RequestParam(name = "affiliatedGateway", required = false) String[] affiliatedCommunity,
            @RequestParam(name = "page") String page,
            @RequestParam(name = "size") String size,
            @RequestParam(name = "sort") String sort,
            @RequestParam(name = "order") String order) throws RepositoryServiceException {
        logger.info("Fetching datasources with primaryCommunity: {}, affiliatedCommunity: {}", primaryCommunity, affiliatedCommunity);

        return repositoryService.getRepositoriesByGateway(primaryCommunity, affiliatedCommunity, page, size, sort, order);
    }
}
