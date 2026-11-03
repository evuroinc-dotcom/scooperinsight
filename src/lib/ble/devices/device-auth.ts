// lib/device-auth.ts
//
// Device credentials are deliberately separate from user login credentials
// (spec: "Keep device credentials separate from user login credentials").
// Each device is issued a token at pairing time, signed with a per-device
// secret stored alongside the device row — not the app's general JWT secret.
// That way a leaked device token can't be replayed as a user session, and
// revoking one device doesn't touch anything else.

import jwt from "jsonwebtoken";

export class DeviceAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeviceAuthError";
  }
}

interface DeviceTokenClaims {
  sub: string; // device serial the token was issued to
  device_id: string;
  iat: number;
  exp: number;
}

/**
 * Verifies the device's signed token and confirms it was issued to the
 * exact serial the request body claims — this is the object-level check
 * for the device itself, before any household/dog scoping happens.
 */
export function verifyDeviceToken(
  token: string,
  claimedSerial: string,
  deviceSecretLookup: (serial: string) => string | null
): DeviceTokenClaims {
  // The secret is looked up by the claimed serial first so a token signed
  // for device A can never be verified using device B's secret.
  const secret = deviceSecretLookup(claimedSerial);
  if (!secret) {
    throw new DeviceAuthError("Unknown device serial.");
  }

  let claims: DeviceTokenClaims;
  try {
    claims = jwt.verify(token, secret, { algorithms: ["HS256"] }) as DeviceTokenClaims;
  } catch {
    throw new DeviceAuthError("Invalid or expired device token.");
  }

  if (claims.sub !== claimedSerial) {
    // Prevents a valid-but-mismatched token (e.g. copy-pasted between two
    // devices during bench testing) from being accepted silently.
    throw new DeviceAuthError("Device token does not match claimed serial.");
  }

  return claims;
}