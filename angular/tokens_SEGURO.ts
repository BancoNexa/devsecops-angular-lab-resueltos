// tokens_SEGURO.ts
interface TokenPayload { token: string; exp: number; }

export class TokenServiceSeguro {
  private key = 'session_token';

  setTokenSecure(token: string, ttlSeconds: number = 1800) {
    const payload: TokenPayload = {
      token,
      exp: Math.floor(Date.now() / 1000) + ttlSeconds
    };
    sessionStorage.setItem(this.key, btoa(JSON.stringify(payload)));
  }

  getTokenSecure(): string | null {
    const raw = sessionStorage.getItem(this.key);
    if (!raw) return null;
    try {
      const payload = JSON.parse(atob(raw)) as TokenPayload;
      if (payload.exp < Math.floor(Date.now() / 1000)) {
        sessionStorage.removeItem(this.key);
        return null; // expirado
      }
      return payload.token;
    } catch (e) {
      return null;
    }
  }

  clearToken() {
    sessionStorage.removeItem(this.key);
  }
}