package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

/**
 * Created by stefanos on 17/3/2017.
 */
public enum ConditionOperator implements IsSerializable {
    EXACT, MATCH_ANY, MATCH_ALL, RANGE
}
