package eu.dnetlib.repo.manager.service.config;

import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.data.redis.connection.jedis.JedisConnectionFactory;
import org.springframework.session.data.redis.config.annotation.web.http.EnableRedisHttpSession;
import org.springframework.session.web.http.CookieSerializer;
import org.springframework.session.web.http.DefaultCookieSerializer;

import javax.annotation.PostConstruct;

@Configuration
@EnableRedisHttpSession
@PropertySource(value = { "classpath:eu/dnetlib/repo/manager/service/application.properties"} )
@ComponentScan(basePackages = "eu.dnetlib.repo.manager.service.controllers")

public class Config {

    private static Logger LOGGER = Logger.getLogger(Config.class);

    @Value("${redis.host:194.177.192.121}")
    private String host;

    @Value("${redis.port:6379}")
    private String port;

    @Value("${redis.password}")
    private String password;

    @PostConstruct
    private void init(){
        LOGGER.info(host);
    }

    @Bean
    JedisConnectionFactory connectionFactory() {
        LOGGER.info(String.format("Redis : %s Port : %s Password : %s",host,port,password));
        JedisConnectionFactory jedisConnectionFactory = new JedisConnectionFactory();
        jedisConnectionFactory.setHostName(host);
        jedisConnectionFactory.setPort(Integer.parseInt(port));
        if(password != null) jedisConnectionFactory.setPassword(password);
        return jedisConnectionFactory;
    }

    @Bean
    public CookieSerializer cookieSerializer() {
        DefaultCookieSerializer serializer = new DefaultCookieSerializer();
        serializer.setCookieName("openAIRESession");
        serializer.setCookiePath("/");
        //        serializer.setDomainName(".openaire.eu");
        serializer.setDomainName(".di.uoa.gr");
        LOGGER.info("Serializer : " + serializer);
        return serializer;
    }

}
