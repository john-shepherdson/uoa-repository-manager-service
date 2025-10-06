package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;

import java.time.Instant;

public record ApprovalDto (
        IdLabel decidedBy,
        Approval.Decision decision,
        Instant decidedAt,
        String comment
)
{}
