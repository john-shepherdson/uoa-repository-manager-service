package eu.dnetlib.repo.manager.shared;

import com.google.gwt.user.client.rpc.IsSerializable;

import java.util.List;
import java.util.Map;

/**
 * Created by nikonas on 21/12/15.
 */
public class DatasourceVocabularies implements IsSerializable {

    private Map<String, String> countries;
    private List<Timezone> timezones;
    private Map<String, String> datasourceClasses;
    private List<String> typologies;
    private Map<String, String> compatibilityLevels;

    public DatasourceVocabularies() {
    }

    public Map<String, String> getCountries() {
        return countries;
    }

    public void setCountries(Map<String, String> countries) {
        this.countries = countries;
    }

    public List<Timezone> getTimezones() {
        return timezones;
    }

    public void setTimezones(List<Timezone> timezones) {
        this.timezones = timezones;
    }

    public Map<String, String> getDatasourceClasses() {
        return datasourceClasses;
    }

    public void setDatasourceClasses(Map<String, String> datasourceClasses) {
        this.datasourceClasses = datasourceClasses;
    }

    public List<String> getTypologies() {
        return typologies;
    }

    public void setTypologies(List<String> typologies) {
        this.typologies = typologies;
    }

    public Map<String, String> getCompatibilityLevels() {
        return compatibilityLevels;
    }

    public void setCompatibilityLevels(Map<String, String> compatibilityLevels) {
        this.compatibilityLevels = compatibilityLevels;
    }
}
