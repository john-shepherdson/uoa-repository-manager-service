package eu.dnetlib.repo.manager.service;

import com.netflix.hystrix.contrib.javanica.annotation.HystrixCommand;
import eu.dnetlib.repo.manager.exception.EndPointException;
import org.json.JSONException;

import java.util.Map;


public interface StatsService {

    Map getStatistics() ;
}
