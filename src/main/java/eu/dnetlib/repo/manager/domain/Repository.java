package eu.dnetlib.repo.manager.domain;

import eu.dnetlib.domain.data.DataCollectionType;
import eu.dnetlib.domain.data.PiwikInfo;

import java.util.*;

/**
 * The domain object for the Repository resource data structure
 *
 */
public class Repository extends DatasourceDetails {
    private static final long serialVersionUID = -7241644234046760972L;

    @Deprecated
    private String datasourceType;

    private List<RepositoryInterface> interfaces = new ArrayList<>();

    private static List<DataCollectionType> dataCollectionTypes = new ArrayList<>();


    private PiwikInfo piwikInfo;

    private List<String> environments = new ArrayList<>();

    public Repository() {
//        this.setDateOfCreation(new Date()); // FIXME: remove this ???
//        this.setResourceKind("RepositoryServiceResources");
//        this.setResourceType("RepositoryServiceResourceType");
    }

    public String getRegisteredBy() {
        return registeredby;
    }

    public void setRegisteredBy(String registeredBy) {
        this.registeredby = registeredBy;
    }

    public String getEnglishName() {
        return englishname;
    }

    public void setEnglishName(String englishName) {
        this.englishname = englishName;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getOfficialName() {
        return officialname;
    }

    public void setOfficialName(String officialName) {
        this.officialname = officialName;
    }

    public List<RepositoryInterface> getInterfaces() {
        return interfaces;
    }

    public void setInterfaces(List<RepositoryInterface> interfaces) {
        this.interfaces = interfaces;
    }

    public String getTypology() {
        return typology;
    }

    public void setTypology(String typology) {
        this.typology = typology;
    }

    public Double getLatitude() {
        return latitude;
    }

    public Double getTimezone() {
        return timezone;
    }

    public void setTimezone(Double timezone) throws IllegalArgumentException {
        if (timezone < -12 || timezone > 12 || (timezone % 0.5) != 0) {
            String t = String.valueOf(timezone);
            throw new IllegalArgumentException(
                    "timezone must be in the range [-12.0, 12.0] and must me divided by 0.5. Value given is "
                            + t);
        }
        this.timezone = timezone;
    }

    public List<DataCollectionType> getDataCollectionTypes() {
        return dataCollectionTypes;
    }

    public void setDataCollectionTypes(
            List<DataCollectionType> dataCollectionTypes) {
        this.dataCollectionTypes = dataCollectionTypes;
    }

    public void setEnvironments(List<String> environments) {
        this.environments = environments;
    }

    public List<String> getEnvironments() {
        return environments;
    }

    public String getPlatform() {
        return platform;
    }

    public void setPlatform(String platform) {
        this.platform = platform;
    }

    public String getSubjects() {
        return subjects;
    }

    public void setSubjects(String subjects) {
        this.subjects = subjects;
    }

    // new

    public String getWebsiteUrl() {
        return websiteurl;
    }

    public void setWebsiteUrl(String websiteUrl) {
        this.websiteurl = websiteUrl;
    }

    public String getLogoUrl() {
        return logourl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logourl = logoUrl;
    }

    public String getContactEmail() {
        return contactemail;
    }

    public void setContactEmail(String contactEmail) {
        this.contactemail = contactEmail;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public String getNamespacePrefix() {
        return namespaceprefix;
    }

    public void setNamespacePrefix(String namespacePrefix) {
        this.namespaceprefix = namespacePrefix;
    }

    public String getLanguages() {
        return languages;
    }

    public void setLanguages(String languages) {
        this.languages = languages;
    }

    public String getCollectedFrom() {
        return collectedfrom;
    }

    public void setCollectedFrom(String collectedFrom) {
        this.collectedfrom = collectedFrom;
    }

    public Boolean getManaged() {
        return managed;
    }

    public void setManaged(Boolean managed) {
        this.managed = managed;
    }

    public String getEoscDatasourceType() {
        return eoscDatasourceType;
    }

    public void setEoscDatasourceType(String eoscDatasourceType) {
        this.eoscDatasourceType = eoscDatasourceType;
    }

    public Date getDateOfValidation() {
        return dateofvalidation;
    }

    public void setDateOfValidation(Date dateOfValidation) {
        this.dateofvalidation = dateOfValidation;
    }

    public Date getDateOfCollection() {
        return dateofcollection;
    }

    public void setDateOfCollection(Date dateOfCollection) {
        this.dateofcollection = dateOfCollection;
    }

    public String getActivationId() {
        return activationId;
    }

    public void setActivationId(String activationId) {
        this.activationId = activationId;
    }

    public String getAggregator() {
        return aggregator;
    }

    public void setAggregator(String aggregator) {
        this.aggregator = aggregator;
    }

    public String getIssn() {
        return issn;
    }

    public void setIssn(String issn) {
        this.issn = issn;
    }

    public String getEissn() {
        return eissn;
    }

    public void setEissn(String eissn) {
        this.eissn = eissn;
    }

    public String getLissn() {
        return lissn;
    }

    public void setLissn(String lissn) {
        this.lissn = lissn;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public PiwikInfo getPiwikInfo() {
        return piwikInfo;
    }

    public void setPiwikInfo(PiwikInfo piwikInfo) {
        this.piwikInfo = piwikInfo;
    }

    public Boolean getConsentTermsOfUse() {
        return consentTermsOfUse;
    }

    public void setConsentTermsOfUse(Boolean consentTermsOfUse) {
        this.consentTermsOfUse = consentTermsOfUse;
    }

    public Boolean getFullTextDownload() {
        return fullTextDownload;
    }

    public void setFullTextDownload(Boolean fullTextDownload) {
        this.fullTextDownload = fullTextDownload;
    }

    public Date getConsentTermsOfUseDate() {
        return consentTermsOfUseDate;
    }

    public void setConsentTermsOfUseDate(Date consentTermsOfUseDate) {
        this.consentTermsOfUseDate = consentTermsOfUseDate;
    }

    public Date getLastConsentTermsOfUseDate() {
        return lastConsentTermsOfUseDate;
    }

    public void setLastConsentTermsOfUseDate(Date lastConsentTermsOfUseDate) {
        this.lastConsentTermsOfUseDate = lastConsentTermsOfUseDate;
    }

    public Set<OrganizationDetails> getOrganizations() {
        return organizations;
    }

    public void setOrganizations(Set<OrganizationDetails> organizations) {
        this.organizations = organizations;
    }

    public Set<IdentitiesDetails> getIdentities() {
        return identities;
    }

    public void setIdentities(Set<IdentitiesDetails> identities) {
        this.identities = identities;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDatasourceType() {
        return datasourceType;
    }

    public void setDatasourceType(String datasourceType) {
        this.datasourceType = datasourceType;
    }

    public Date getRegistrationdate() {
        return registrationdate;
    }

    public void setRegistrationdate(Date registrationdate) {
        this.registrationdate = registrationdate;
    }

    @Override
    public int hashCode() {
        return officialname.hashCode();
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof eu.dnetlib.domain.data.Repository))
            return false;
        else
            return this.equals((eu.dnetlib.domain.data.Repository) o);
    }

    public boolean equals(eu.dnetlib.domain.data.Repository r) {
        // TODO: fill with required fields...

        if (this.getEnglishName() != null && r.getEnglishName() == null) {
            return false;
        } else if (this.getEnglishName() == null
                && r.getEnglishName() != null) {
            return false;
        } else if (this.getEnglishName() != null
                && r.getEnglishName() != null) {
            return this.getEnglishName().equals(r.getEnglishName());
        }

        return true;
    }
}
