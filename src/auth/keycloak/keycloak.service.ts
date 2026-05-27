import Keycloak from 'keycloak-js';
import { environment } from '../../environments/environment';
import { tenant } from '../../environments/tenant';
import type { UserProfile } from '../../types/user-profile';

const MOCK_USER_KEY = 'rh_mock_user';
const MOCK_AUTH_KEY = 'rh_mock_auth';

let _keycloak: Keycloak | undefined;

function getKeycloak(): Keycloak {
  if (!_keycloak) {
    _keycloak = new Keycloak({
      url: environment.keycloak.url,
      realm: tenant.keycloak.realm,
      clientId: tenant.keycloak.clientId,
    });
  }
  return _keycloak;
}

function buildUserFromToken(): UserProfile | null {
  const kc = getKeycloak();
  const token = kc.tokenParsed;
  if (!token) return null;
  return {
    id: token.sub,
    username: token['preferred_username'],
    email: token['email'] ?? token['preferred_username'],
    firstName: token['given_name'],
    lastName: token['family_name'],
    fullName:
      `${token['given_name'] ?? ''} ${token['family_name'] ?? ''}`.trim() ||
      token['preferred_username'],
    picture: token['picture'],
  };
}

export async function initAuth(): Promise<UserProfile | null> {
  const stored = sessionStorage.getItem(MOCK_USER_KEY);
  if (stored) {
    return JSON.parse(stored) as UserProfile;
  }

  try {
    const authenticated = await getKeycloak().init({
      onLoad: 'check-sso',
      checkLoginIframe: false,
      pkceMethod: 'S256',
    });
    return authenticated ? buildUserFromToken() : null;
  } catch {
    return null;
  }
}

export function keycloakLogin() {
  return getKeycloak().login({ idpHint: 'google' });
}

export async function keycloakLogout() {
  sessionStorage.removeItem(MOCK_USER_KEY);
  sessionStorage.removeItem(MOCK_AUTH_KEY);
  const kc = getKeycloak();
  if (kc.authenticated) {
    await kc.logout({ redirectUri: window.location.origin });
  } else {
    window.location.href = '/login';
  }
}

export function getToken(): string | undefined {
  return getKeycloak().token;
}

export async function refreshToken(minValidity = 30): Promise<boolean> {
  return getKeycloak().updateToken(minValidity);
}

export function isLoggedIn(): boolean {
  return !!getKeycloak().authenticated || !!sessionStorage.getItem(MOCK_AUTH_KEY);
}

export function setMockUser(user: UserProfile): void {
  sessionStorage.setItem(MOCK_USER_KEY, JSON.stringify(user));
  sessionStorage.setItem(MOCK_AUTH_KEY, 'true');
}
