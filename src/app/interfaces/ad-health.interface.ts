export interface AdHealth {
    bindLatencyMs: number;
    ports: { [port: string]: boolean };
    dnsSrv: { [key: string]: boolean };
    fsmo: {
      pdcEmulator?: string;
      ridMaster?: string;
      infrastructureMaster?: string;
      domainNamingMaster?: string;
      schemaMaster?: string;
    };
    passwordPolicy: {
      maxPwdAge?: string | null;
      minPwdLength?: string | null;
      lockoutDuration?: string | null;
      lockoutThreshold?: string | null;
      lockoutObservationWindow?: string | null;
    };
    gpoCount: number;
    domainFunctionality?: string;
    forestFunctionality?: string;
  }