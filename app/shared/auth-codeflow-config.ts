import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from 'src/environments/environment';

export const authCodeFlowConfig: AuthConfig = {
  // Url of the OAuth server
  issuer: environment.oAuth2.issuerUrl + environment.oAuth2.realmName,

  // URL of our Angular app to redirect the user to after login
  redirectUri: environment.oAuth2.redirectUri,

  // The id under which our app is registered in OpenAM server.
  clientId: environment.oAuth2.clientId,

  // Just needed if your auth server demands a secret. In general, this
  // is a sign that the auth server is not configured with SPAs in mind
  // and it might not enforce further best practices vital for security
  // such applications.
  // dummyClientSecret: 'dummy',

  // We use implicit flow, so we do not need that
  // responseType: 'code',

  // Scope for the permissions the client should request
  scope: environment.oAuth2.scope,

  requireHttps: environment.production,

  showDebugInformation: !environment.production,

  timeoutFactor: 1
};
