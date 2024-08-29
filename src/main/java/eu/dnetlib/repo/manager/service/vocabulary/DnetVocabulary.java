package eu.dnetlib.repo.manager.service.vocabulary;

import eu.dnetlib.repo.manager.domain.Term;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class DnetVocabulary {
    private String id;
    private String name;
    private String description;
    private String code;
    private List<Term> terms = new ArrayList<>();

    public DnetVocabulary() {
    }

    public static eu.dnetlib.domain.enabling.Vocabulary toVocabulary(DnetVocabulary vocabulary) {
        Map<String, String> nameMap = new TreeMap<>();
        Map<String, String> encodingMap = new TreeMap<>();
        for (Term term : vocabulary.getTerms()) {
            nameMap.put(term.getEnglishName(), term.getCode());
            encodingMap.put(term.getCode(), term.getEnglishName());
        }
        return new eu.dnetlib.domain.enabling.Vocabulary(vocabulary.getName(), nameMap, encodingMap);
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public List<Term> getTerms() {
        return terms;
    }

    public void setTerms(List<Term> terms) {
        this.terms = terms;
    }
}
