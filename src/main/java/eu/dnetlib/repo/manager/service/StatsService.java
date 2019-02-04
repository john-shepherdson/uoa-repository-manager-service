package eu.dnetlib.repo.manager.service;

import eu.dnetlib.repo.manager.exception.EndPointException;
import org.json.JSONException;

import java.util.Map;


public interface StatsService {

    Map<String, Object> getStatistics() throws JSONException, EndPointException;
}
