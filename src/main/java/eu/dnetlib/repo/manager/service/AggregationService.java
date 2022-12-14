package eu.dnetlib.repo.manager.service;

import eu.dnetlib.enabling.datasources.common.AggregationInfo;

import java.util.List;
import java.util.Map;

public interface AggregationService {

    List<AggregationInfo> getRepositoryAggregations(String id);

    List<AggregationInfo> getRepositoryAggregations(String id, int from, int size);

    Map<String, List<AggregationInfo>> getRepositoryAggregationsByYear(String id);

}
