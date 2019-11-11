package eu.dnetlib.repo.manager.shared;

import com.google.gwt.user.client.rpc.IsSerializable;

import java.util.ArrayList;
import java.util.List;

public class Aggregations implements IsSerializable{

    private List<AggregationDetails> aggregationHistory = new ArrayList<>();
    private AggregationDetails lastCollection;
    private AggregationDetails lastTransformation;

    public Aggregations() {
    }

    public List<AggregationDetails> getAggregationHistory() {
        return aggregationHistory;
    }

    public void setAggregationHistory(List<AggregationDetails> aggregationHistory) {
        this.aggregationHistory = aggregationHistory;
    }

    public AggregationDetails getLastCollection() {
        return lastCollection;
    }

    public void setLastCollection(AggregationDetails lastCollection) {
        this.lastCollection = lastCollection;
    }

    public AggregationDetails getLastTransformation() {
        return lastTransformation;
    }

    public void setLastTransformation(AggregationDetails lastTransformation) {
        this.lastTransformation = lastTransformation;
    }
}
