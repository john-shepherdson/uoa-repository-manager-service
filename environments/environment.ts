/**
 * This environment is used when running the microservices locally WITHOUT using Zuul edge server
 * for all endpoints, using directly each service's dedicated url (not very practical, but meh)
 */

export const environment = {
  production: false,
  staging: false,
  enableGlobalErrorToast: false,
  // baseApiUrl: 'http://localhost:8011',
  baseApiUrl: 'http://192.168.209.100:8011',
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
    serverUrl: 'http://192.168.209.100:8080/openam/oauth2/realms/root/realms/',
    issuerUrl: 'http://192.168.209.100:8080/openam/oauth2/realms/root/realms/',
    realmName: 'PWC-RTA',
    redirectUri: 'http://localhost:4200',
    clientId: 'PwcRta',
    // Scope for the permissions the client should request
    scope: 'openid profile email auth',
    // Set this to "true" if you want automatic redirection to OAuth2 login to happen when user visits any page as anonymous,
    // without manually clicking 'login'.
    autoLogin: false
  },
  globalRightsClientID: 'PWC',
  dashboardSelectedIpowerClientsStorageTime: 432000000 //5 day in miliseconds
};
