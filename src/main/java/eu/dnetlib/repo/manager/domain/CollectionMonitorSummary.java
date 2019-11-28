package eu.dnetlib.repo.manager.domain;

import java.util.List;

public class CollectionMonitorSummary {
    private List<AggregationDetails> aggregationDetails;

    private AggregationDetails lastIndexedVersion;

    public CollectionMonitorSummary(){}

    public CollectionMonitorSummary(List<AggregationDetails> aggregationDetails, AggregationDetails lastIndexedVersion) {
        this.aggregationDetails = aggregationDetails;
        this.lastIndexedVersion = lastIndexedVersion;
    }

    public List<AggregationDetails> getAggregationDetails() {
        return aggregationDetails;
    }

    public void setAggregationDetails(List<AggregationDetails> aggregationDetails) {
        this.aggregationDetails = aggregationDetails;
    }

    public AggregationDetails getLastIndexedVersion() {
        return lastIndexedVersion;
    }

    public void setLastIndexedVersion(AggregationDetails lastIndexedVersion) {
        this.lastIndexedVersion = lastIndexedVersion;
    }
}
