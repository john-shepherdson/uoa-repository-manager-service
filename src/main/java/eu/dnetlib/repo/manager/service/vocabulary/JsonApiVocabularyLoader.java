package eu.dnetlib.repo.manager.service.vocabulary;

import eu.dnetlib.domain.enabling.Vocabulary;
import gr.uoa.di.driver.enabling.vocabulary.VocabularyLoader;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Locale;

@Service
@Primary
public class JsonApiVocabularyLoader implements VocabularyLoader {

    private static final Logger logger = LoggerFactory.getLogger(JsonApiVocabularyLoader.class);
    private static final String url = "%s/provision/mvc/vocabularies/%s.json";

    private final String endpoint;
    private final RestTemplate restTemplate = new RestTemplate();

    public JsonApiVocabularyLoader(@Value("${services.openaireServicesBaseUrl}") String endpoint) {
        this.endpoint = endpoint;
    }

    @Override
    public Vocabulary getVocabulary(String vocabularyName, Locale locale, Locale defaultLocale) {
        DnetVocabulary voc = restTemplate.getForObject(String.format(url, endpoint, vocabularyName), DnetVocabulary.class);
        if (voc == null) {
            logger.error("Error retrieving vocabulary '{}'", vocabularyName);
            return null;
        }
        return DnetVocabulary.toVocabulary(voc);
    }
}
