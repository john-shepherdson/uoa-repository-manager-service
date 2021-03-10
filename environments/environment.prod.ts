export const environment = {
  production: true,
  staging: false,
  enableGlobalErrorToast: false,
  baseApiUrl: 'https://GX-ZWEVKZUDILBT2-P001.pwcglb.com',
  apiUrl: {
    configurationWs: '/configuration-ws',
    documentsProcessesWs: '/documents-processes-ws',
    verificationRulesWs: '/verification-rules-ws',
    usersWs: '/users-ws'
  },
  defaultLanguage: 'en',
  languages: [
    {
      code: 'en',
      name: 'English'
    },
    {
      code: 'el',
      name: 'Ελληνικά'
    }
  ],
  oAuth2: {
    serverUrl: 'https://login.pwc.com:443/openam/oauth2/',
    issuerUrl: 'https://login.pwc.com:443/openam/oauth2',
    realmName: '',
    redirectUri: 'https://rtaprod.cy.ema.ad.pwcinternal.com',
    clientId: 'URN:CY_RTA_PROD',
    // Scope for the permissions the client should request
    scope: 'profile email cloudEmail uid preferredMail',
    // Set this to "true" if you want automatic redirection to OAuth2 login to happen when user visits any page as anonymous,
    // without manually clicking 'login'.
    autoLogin: true
  },
  globalRightsClientID: 'PWC',
  dashboardSelectedIpowerClientsStorageTime: 432000000 //5 day in miliseconds
};
