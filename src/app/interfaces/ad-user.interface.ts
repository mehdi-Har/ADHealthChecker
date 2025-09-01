export interface AdUser {
  cn: string;
  samAccountName: string;
  displayName: string;
  userPrincipalName: string;
  mail: string;
  whenCreated: string | null;
  lastLogon: string | null;
  enabled: boolean;
  distinguishedName: string;
}


