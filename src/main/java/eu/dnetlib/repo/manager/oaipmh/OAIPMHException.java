package eu.dnetlib.repo.manager.oaipmh;

public class OAIPMHException extends Exception {
    public OAIPMHException() {
    }

    public OAIPMHException(String message) {
        super(message);
    }

    public OAIPMHException(String message, Throwable cause) {
        super(message, cause);
    }

    public OAIPMHException(Throwable cause) {
        super(cause);
    }
}
