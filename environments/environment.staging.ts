/**
 * This environment is used when running the microservices locally WITHOUT using Zuul edge server
 * for all endpoints, using directly each service's dedicated url (not very practical, but meh)
 */

export const environment = {
  production: false,
  staging: true,
  enableGlobalErrorToast: false,
  baseApiUrl: 'https://gx-zwe661dilbt2-s001.glblcloud.ad.pwcinternal.com',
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
    serverUrl: 'https://login-stg.pwc.com:443/openam/oauth2/',
    issuerUrl: 'https://login-stg.pwc.com:443/openam/oauth2',
    realmName: '',
    // The commented one is the original webserver hostname, second one is the extra DNS record also pointing to the web server
    // redirectUri: 'http://GX-ZWEWEBSWV239.glblcloud.ad.pwcinternal.com',
    redirectUri: 'https://rtastg.cy.ema.ad.pwcinternal.com',
    clientId: 'urn:rta',
    // Scope for the permissions the client should request
    // scope: 'openid profile email auth',
    scope: 'profile email cloudEmail uid preferredMail',
    // Set this to "true" if you want automatic redirection to OAuth2 login to happen when user visits any page as anonymous,
    // without manually clicking 'login'.
    autoLogin: true
  },
  globalRightsClientID: 'PWC',
  dashboardSelectedIpowerClientsStorageTime: 432000000 //5 day in miliseconds
};
