package eu.dnetlib.repo.manager.domain;

import eu.dnetlib.repo.manager.shared.AggregationDetails;
import eu.dnetlib.repo.manager.shared.broker.BrowseEntry;
import eu.dnetlib.repo.manager.shared.broker.SimpleSubscriptionDesc;

import java.util.List;
import java.util.Map;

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
