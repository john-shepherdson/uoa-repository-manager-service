package eu.dnetlib.repo.manager.utils;

import eu.dnetlib.domain.functionality.validator.JobResultEntry;
import eu.dnetlib.domain.functionality.validator.StoredJob;
import org.eurocris.openaire.cris.validator.model.CrisJob;
import org.eurocris.openaire.cris.validator.model.ValidationResults;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.stream.Collectors;

public class CrisValidatorUtils {

    private static final DateFormat DATE_FORMATTER = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
    private static final DateFormat DURATION_FORMATTER = new SimpleDateFormat("HH 'hours' mm 'min' ss 'sec'");

    public static StoredJob convertJobToStoredJob(CrisJob crisJob) {
        DURATION_FORMATTER.setTimeZone(TimeZone.getTimeZone("UTC"));
        StoredJob sj = new StoredJob();
        sj.setId(crisJob.getId().intValue());
        sj.setValidationStatus(crisJob.getStatus());

        Date dateFinished = crisJob.getDateFinished();
        Date dateStarted = crisJob.getDateStarted();
        if (dateFinished != null) {
            sj.setEnded(DATE_FORMATTER.format(dateFinished));
            sj.setDuration(DURATION_FORMATTER.format(new Date(dateFinished.getTime() - dateStarted.getTime())));
        } else {
            sj.setEnded("-");
            sj.setDuration(DURATION_FORMATTER.format(new Date(new Date().getTime() - dateStarted.getTime())));
        }
        sj.setStarted(DATE_FORMATTER.format(dateStarted));

        sj.setUserEmail(crisJob.getAdmin());
        sj.setCris(true);
        sj.setBaseUrl(crisJob.getUrl());
        sj.setValidationType("CU");
        sj.setJobType("CRIS Validation");
        sj.setGuidelinesShortName("For CRIS Managers 1.2");
        sj.setValidationSet("-");

        if (crisJob.getRuleResults() != null) {
            crisJob.getRuleResults()
                    .stream()
                    .filter(Objects::nonNull)
                    .findFirst()
                    .ifPresent(r -> sj.setMetadataPrefix(r.getMetadataPrefix()));
        }

        // Set status
        sj.setValidationStatus(crisJob.getStatus());
        sj.setUsageJobStatus(crisJob.getUsageJobStatus());
        sj.setContentJobStatus(crisJob.getContentJobStatus());

        // Set scores
        sj.setFilteredScores(Map.of("all", crisJob.getContentScore())); // TODO what is this?
        sj.setContentJobScore(crisJob.getContentScore());
        sj.setUsageJobScore(crisJob.getUsageScore());

        sj.setRules(crisJob.getRuleResults().stream().map(r -> r.getSet().hashCode()).collect(Collectors.toSet()));
        sj.setResultEntries(CrisValidatorUtils.crisResultsToJobEntries(crisJob));
        sj.setRecordsTested(crisJob.getTotalRecords());

        return sj;
    }

    public static List<JobResultEntry> crisResultsToJobEntries(org.eurocris.openaire.cris.validator.model.CrisJob crisJob) {
        List<JobResultEntry> jobResultEntries = new ArrayList<>();
        if (crisJob.getRuleResults() == null) {
            crisJob.setRuleResults(new ArrayList<>());
        }
        for (ValidationResults validationResults : crisJob.getRuleResults()) {
            String set = validationResults.getSet();
            JobResultEntry jobResultEntry = new JobResultEntry();
            jobResultEntry.setName(set);
            jobResultEntry.setRuleId(set.hashCode());
            jobResultEntry.setDescription(set);
            jobResultEntry.setMandatory(true);
            jobResultEntry.setWeight(1);
            jobResultEntry.setType(validationResults.getType());
            jobResultEntry.setHasErrors(false);
            long countRuleResults = validationResults.getCount();
            if (countRuleResults == 0) {
                jobResultEntry.setSuccesses("-");
            } else {
                jobResultEntry.setSuccesses(countRuleResults - validationResults.getFailed() + "/" + countRuleResults);
            }
            List<String> errorMessages = validationResults.getFailedIds();
            if (errorMessages != null && !errorMessages.isEmpty()) {
                jobResultEntry.setErrors(errorMessages);
                jobResultEntry.setHasErrors(true);
            }
            jobResultEntries.add(jobResultEntry);
        }
        return jobResultEntries;
    }

    private CrisValidatorUtils() {
    }
}
