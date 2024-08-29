package eu.dnetlib.repo.manager.service;

import eu.dnetlib.repo.manager.domain.Vocabulary;

import java.util.Locale;

public interface VocabularyLoader {

    public abstract Vocabulary getVocabulary(String vocabularyName, Locale locale, Locale defaultLocale);

}
