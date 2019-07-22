package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

import java.util.List;

public class Dataset implements IsSerializable {

    private List<String> titles;

    private List<String> collectedFrom;

    private List<Pid> pids;

    private List<Instance> instances;

    public Dataset() {
    }

    public Dataset(final List<String> titles, final List<String> collectedFrom, final List<Pid> pids, final List<Instance> instances) {
        this.titles = titles;
        this.collectedFrom = collectedFrom;
        this.pids = pids;
        this.instances = instances;
    }

    public List<String> getTitles() {
        return titles;
    }

    public void setTitles(List<String> titles) {
        this.titles = titles;
    }

    public List<String> getCollectedFrom() {
        return collectedFrom;
    }

    public void setCollectedFrom(List<String> collectedFrom) {
        this.collectedFrom = collectedFrom;
    }

    public List<Pid> getPids() {
        return pids;
    }

    public void setPids(List<Pid> pids) {
        this.pids = pids;
    }

    public List<Instance> getInstances() {
        return instances;
    }

    public void setInstances(List<Instance> instances) {
        this.instances = instances;
    }
}
