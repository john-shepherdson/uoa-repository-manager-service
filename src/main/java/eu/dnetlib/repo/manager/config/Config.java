package eu.dnetlib.repo.manager.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.ImportResource;
import org.springframework.context.annotation.PropertySource;
import org.springframework.context.annotation.PropertySources;

@Configuration
@ImportResource("classpath*:/gr/uoa/di/driver/app/springContext-commons.xml")
@PropertySource(value = "classpath*:/gr/**/springContext-*.properties", ignoreResourceNotFound = true)
@PropertySource(value = "classpath*:/eu/**/springContext-*.properties", ignoreResourceNotFound = true)
public class Config {
}
