export interface PrivilegedGroup {
  groupName: string;
  memberCount: number;
  members: string[];
  risk: 'low' | 'medium' | 'high';
}

export interface WeakPermission {
  objectDN: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: string;
}

export interface AdminCountIssue {
  username: string;
  distinguishedName: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
}

export interface OrphanedObject {
  objectDN: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: string;
}

export interface ACLAnalysis {
  aclScore: number;
  maxScore: number;
  issues: string[];
  recommendations: string[];
  detailedFindings: {
    privilegedGroups: PrivilegedGroup[];
    weakPermissions: WeakPermission[];
    orphanedObjects: OrphanedObject[];
    adminCounts: AdminCountIssue[];
  };
}

export interface SecurityScoreDomain {
  score: number;
  weight: number;
  issues: number;
}

export interface SecurityScore {
  overallScore: number;
  maxScore: number;
  domains: {
    acl: SecurityScoreDomain;
    kerberos: SecurityScoreDomain;
    dc: SecurityScoreDomain; 
  };
  recommendations: string[];
}
export interface KerberosAccount {
  username: string;
  distinguishedName: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: 'asrep' | 'delegation' | 'shadow_credentials' ;
}

export interface KerberosAnalysis {
  kerberosScore: number;
  maxScore: number;
  issues: string[];
  recommendations: string[];
  detailedFindings: {
    asrepRoastable: KerberosAccount[];
    delegationAbuse: KerberosAccount[];
    shadowCredentials: KerberosAccount[];
  };
}


export interface ReplicationRightsIssue {
  accountName: string;
  distinguishedName: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: 'service_replication_rights' | 'old_password_replication';
}

export interface DomainTrustIssue {
  trustName: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: 'bidirectional_trust' | 'inbound_trust' | 'sid_filtering_disabled' | 'selective_auth_disabled' | 'trust_review_needed' | 'no_trusts';
}

export interface DCConfigurationIssue {
  dcName?: string;
  component?: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: 'single_dc' | 'dc_enumeration_failed' | 'outdated_os' | 'older_os' | 'additional_services';
}

export interface DCPatchingIssue {
  component: string;
  issue: string;
  risk: 'low' | 'medium' | 'high';
  type: 'low_functional_level' | 'old_krbtgt_password' | 'potential_role_mixing';
}

export interface DCAnalysis {
  dcScore: number;
  maxScore: number;
  issues: string[];
  recommendations: string[];
  detailedFindings: {
    replicationRights: ReplicationRightsIssue[];
    domainTrusts: DomainTrustIssue[];
    dcConfiguration: DCConfigurationIssue[];
    dcPatching: DCPatchingIssue[];
  };
}