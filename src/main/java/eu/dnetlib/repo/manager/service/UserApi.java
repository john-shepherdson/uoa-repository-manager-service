package eu.dnetlib.repo.manager.service;

import org.springframework.http.ResponseEntity;


public interface UserApi {

    ResponseEntity<Object> login();
}
