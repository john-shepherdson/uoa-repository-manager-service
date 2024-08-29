package eu.dnetlib.repo.manager.domain;


import java.util.ArrayList;
import java.util.List;

/**
 * Created by panagiotis on 15/1/2018.
 */
public class Term   {

    private String englishName;
    private String nativeName;
    private String encoding;
    private String code;
    private List<String> synonyms = new ArrayList<>();

    public Term() {}

    public Term(String englishName, String nativeName, String encoding, String code) {
        this.englishName = englishName;
        this.nativeName = nativeName;
        this.encoding = encoding;
        this.code = code;
    }

    public Term(String englishName, String nativeName, String encoding, String code, List<String> synonyms) {
        this.englishName = englishName;
        this.nativeName = nativeName;
        this.encoding = encoding;
        this.code = code;
        this.synonyms = synonyms;
    }

    public String getEnglishName() {
        return englishName;
    }

    public void setEnglishName(String englishName) {
        this.englishName = englishName;
    }

    public String getNativeName() {
        return nativeName;
    }

    public void setNativeName(String nativeName) {
        this.nativeName = nativeName;
    }

    public String getEncoding() {
        return encoding;
    }

    public void setEncoding(String encoding) {
        this.encoding = encoding;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public List<String> getSynonyms() {
        return synonyms;
    }

    public void setSynonyms(List<String> synonyms) {
        this.synonyms = synonyms;
    }
}
