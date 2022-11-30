package eu.dnetlib.repo.manager.domain;

import eu.dnetlib.enabling.datasources.common.AggregationInfo;

import java.util.List;

public class CollectionMonitorSummary {
    private List<AggregationInfo> aggregationDetails;

    private AggregationInfo lastIndexedVersion;

    public CollectionMonitorSummary(){}

    public CollectionMonitorSummary(List<AggregationInfo> aggregationDetails, AggregationInfo lastIndexedVersion) {
        this.aggregationDetails = aggregationDetails;
        this.lastIndexedVersion = lastIndexedVersion;
    }

    public List<AggregationInfo> getAggregationDetails() {
        return aggregationDetails;
    }

    public void setAggregationDetails(List<AggregationInfo> aggregationDetails) {
        this.aggregationDetails = aggregationDetails;
    }

    public AggregationInfo getLastIndexedVersion() {
        return lastIndexedVersion;
    }

    public void setLastIndexedVersion(AggregationInfo lastIndexedVersion) {
        this.lastIndexedVersion = lastIndexedVersion;
    }
}
