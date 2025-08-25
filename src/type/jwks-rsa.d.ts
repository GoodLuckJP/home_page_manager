declare module "jwks-rsa" {
  import { SigningKeyCallback } from "jsonwebtoken";

  export interface JwksClientOptions {
    jwksUri: string;
    cache?: boolean;
    cacheMaxEntries?: number;
    cacheMaxAge?: number;
    rateLimit?: boolean;
    jwksRequestsPerMinute?: number;
    timeout?: number;
    requestHeaders?: Record<string, string>;
    proxy?: string;
    strictSsl?: boolean;
  }

  export interface SigningKey {
    kid: string;
    nbf?: number;
    publicKey?: string;
    rsaPublicKey?: string;
  }

  export class JwksClient {
    constructor(options: JwksClientOptions);
    getSigningKey(kid: string, callback: SigningKeyCallback): void;
    getSigningKeyAsync(kid: string): Promise<SigningKey>;
  }
}
