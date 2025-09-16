package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;

import java.time.Instant;

public record ApprovalDto (
        Approval.Decision decision,
        Instant decidedAt,
        String comment
)
{}
