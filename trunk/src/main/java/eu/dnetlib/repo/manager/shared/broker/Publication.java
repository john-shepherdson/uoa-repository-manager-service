package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

import java.util.ArrayList;
import java.util.List;

/**
 * Created by claudio on 22/07/16.
 */
public class Publication implements IsSerializable {

    private String originalId;

    private List<String> titles = new ArrayList<>();

    private List<String> abstracts = new ArrayList<>();

    private String language;

    private List<String> subjects = new ArrayList<>();

    private List<String> creators = new ArrayList<>();

    private String publicationdate;

    private String publisher;

    private String embargoenddate;

    private List<String> contributor = new ArrayList<>();

    private Journal journal;

    private List<String> collectedFrom = new ArrayList<>();

    private List<Pid> pids = new ArrayList<>();

    private List<Instance> instances = new ArrayList<>();

    private List<ExternalReference> externalReferences = new ArrayList<>();

    private List<Project> projects = new ArrayList<>();

    private List<Publication> publications = new ArrayList<>();

    private List<Dataset> datasets = new ArrayList<>();

    public Publication() {
    }

    public String getOriginalId() {
        return originalId;
    }

    public void setOriginalId(String originalId) {
        this.originalId = originalId;
    }

    public List<String> getTitles() {
        return titles;
    }

    public void setTitles(List<String> titles) {
        this.titles = titles;
    }

    public List<String> getAbstracts() {
        return abstracts;
    }

    public void setAbstracts(List<String> abstracts) {
        this.abstracts = abstracts;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public List<String> getSubjects() {
        return subjects;
    }

    public void setSubjects(List<String> subjects) {
        this.subjects = subjects;
    }

    public List<String> getCreators() {
        return creators;
    }

    public void setCreators(List<String> creators) {
        this.creators = creators;
    }

    public String getPublicationdate() {
        return publicationdate;
    }

    public void setPublicationdate(String publicationdate) {
        this.publicationdate = publicationdate;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public String getEmbargoenddate() {
        return embargoenddate;
    }

    public void setEmbargoenddate(String embargoenddate) {
        this.embargoenddate = embargoenddate;
    }

    public List<String> getContributor() {
        return contributor;
    }

    public void setContributor(List<String> contributor) {
        this.contributor = contributor;
    }

    public Journal getJournal() {
        return journal;
    }

    public void setJournal(Journal journal) {
        this.journal = journal;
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

    public List<ExternalReference> getExternalReferences() {
        return externalReferences;
    }

    public void setExternalReferences(List<ExternalReference> externalReferences) {
        this.externalReferences = externalReferences;
    }

    public List<Project> getProjects() {
        return projects;
    }

    public void setProjects(List<Project> projects) {
        this.projects = projects;
    }

    public List<Dataset> getDatasets() {
        return datasets;
    }

    public void setDatasets(List<Dataset> datasets) {
        this.datasets = datasets;
    }

    public List<Publication> getPublications() {
        return publications;
    }

    public void setPublications(List<Publication> publications) {
        this.publications = publications;
    }
}
