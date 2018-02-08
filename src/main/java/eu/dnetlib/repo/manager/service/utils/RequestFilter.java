package eu.dnetlib.repo.manager.service.utils;


public class RequestFilter{

    private String registeredby = "";
    private String typology = "";
    private String country = "";


    public RequestFilter() {

    }

    public String getTypology() {
        return typology;
    }

    public void setTypology(String typology) {
        this.typology = typology;
    }

    public String getRegisteredby() {
        return registeredby;
    }

    public void setRegisteredby(String registeredby) {
        this.registeredby = registeredby;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }
}
