package eu.dnetlib.repo.manager.service.controllers;

import io.swagger.annotations.Api;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(value = "/user")
@Api(description = "User API",  tags = {"user"})
public interface UserApi {

    @RequestMapping(value = "/login" , method = RequestMethod.GET)
    ResponseEntity<Object> login();


}
