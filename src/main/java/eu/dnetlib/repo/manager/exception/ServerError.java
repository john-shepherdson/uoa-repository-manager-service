package eu.dnetlib.repo.manager.exception;

import org.springframework.http.HttpStatus;

import javax.servlet.http.HttpServletRequest;
import java.time.Instant;

public class ServerError {

    public final Instant timestamp = Instant.now();
    public final int status;
    public final String error;
    public final String url;

    public ServerError(HttpStatus status, HttpServletRequest req, Exception ex) {
        this.status = status.value();
        this.url = String.join("?", req.getRequestURL(), req.getQueryString());
        this.error = ex.getMessage();
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public int getStatus() {
        return status;
    }

    public String getUrl() {
        return this.url;
    }

    public String getError() {
        return this.error;
    }

}
