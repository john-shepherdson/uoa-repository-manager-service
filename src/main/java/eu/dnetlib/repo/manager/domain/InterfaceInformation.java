package eu.dnetlib.repo.manager.domain;


import java.util.List;

/**
 * Created by nikonas on 7/1/16.
 */
public class InterfaceInformation{

    private boolean identified;
    private List<se.kb.oai.pmh.Set> sets;
    private List<String> adminEmails;

    public InterfaceInformation() {
    }

    public boolean isIdentified() {
        return identified;
    }

    public void setIdentified(boolean identified) {
        this.identified = identified;
    }

    public List<se.kb.oai.pmh.Set> getSets() {
        return sets;
    }

    public void setSets(List<se.kb.oai.pmh.Set> sets) {
        this.sets = sets;
    }

    public List<String> getAdminEmails() {
        return adminEmails;
    }

    public void setAdminEmails(List<String> adminEmails) {
        this.adminEmails = adminEmails;
    }
}
