package eu.dnetlib.repo.manager.shared;

import com.google.gwt.user.client.rpc.IsSerializable;

public class Timezone implements IsSerializable {
	public String name;
	public double offset;

	public Timezone(){
	}

	public Timezone(String name, double offset) {
		super();
		this.name = name;
		this.offset = offset;
	}
}
