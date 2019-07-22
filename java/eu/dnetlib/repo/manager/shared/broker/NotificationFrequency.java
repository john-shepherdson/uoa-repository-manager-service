package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

/**
 * Created by stefanos on 10-Mar-17.
 */
public enum NotificationFrequency implements IsSerializable {
    never, realtime, daily, weekly, monthly
}