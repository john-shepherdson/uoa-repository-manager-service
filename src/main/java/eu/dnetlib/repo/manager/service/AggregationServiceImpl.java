package eu.dnetlib.repo.manager.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import eu.dnetlib.enabling.datasources.common.AggregationInfo;
import eu.dnetlib.repo.manager.domain.AggregationHistoryResponse;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponents;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static eu.dnetlib.repo.manager.utils.DateUtils.getYear;

@Service("aggregationService")
public class AggregationServiceImpl implements AggregationService {

    private static final Logger logger = Logger.getLogger(AggregationServiceImpl.class);


    @Value("${services.provide.clients.dsm}")
    private String baseAddress;

    private final RestTemplate restTemplate;

    private final ObjectMapper objectMapper;


    public AggregationServiceImpl(RestTemplate restTemplate, ObjectMapper objectMapper) {
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
    }


    @Override
    public List<AggregationInfo> getRepositoryAggregations(String id) throws RestClientException {

        logger.debug("Retrieving aggregations for repository with id : " + id);
        UriComponents uriComponents = getAggregationHistory(id);

        AggregationHistoryResponse rs = restTemplate.getForObject(uriComponents.toUri(), AggregationHistoryResponse.class);

        return rs != null ? rs.getAggregationInfo() : null;
    }


    @Override
    public List<AggregationInfo> getRepositoryAggregations(String id, int from, int size) throws RestClientException {

        List<AggregationInfo> res = getRepositoryAggregations(id);
        return (res != null) ? res.subList(from, Math.min(from + size, res.size())) : null;
    }


    @Override
    public Map<String, List<AggregationInfo>> getRepositoryAggregationsByYear(String id) throws RestClientException {
        logger.debug("Retrieving aggregations (by year) for repository with id : " + id);
        List<AggregationInfo> aggregationHistory = getRepositoryAggregations(id);
        if ( aggregationHistory != null ) {
            Map<String, List<AggregationInfo>> aggregationByYear = new HashMap<>();
            return aggregationHistory.size() == 0 ? aggregationByYear : createYearMap(aggregationHistory);
        } else
            return null;
    }


    private UriComponents getAggregationHistory(String repoId) {
        return UriComponentsBuilder
                .fromHttpUrl(baseAddress + "/ds/aggregationhistory/")
                .path(repoId)
                .build().expand(repoId).encode();
    }


    private Map<String, List<AggregationInfo>> createYearMap(List<AggregationInfo> aggregationHistory) {

        aggregationHistory = aggregationHistory.stream()
                .sorted(Comparator.comparing(AggregationInfo::getDate).reversed())
                .collect(Collectors.toList());

        return aggregationHistory.stream()
                .collect(Collectors.groupingBy(item -> getYear(item.getDate())));
    }

}
