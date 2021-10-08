package eu.dnetlib.repo.manager.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.ImportResource;
import org.springframework.context.annotation.PropertySource;
import org.springframework.context.annotation.PropertySources;

@Configuration
@ImportResource("classpath*:/gr/uoa/di/driver/app/springContext-commons.xml")
@PropertySource("classpath*:/gr/**/springContext-*.properties")
@PropertySource("classpath*:/eu/**/springContext-*.properties")
public class Config {
}
