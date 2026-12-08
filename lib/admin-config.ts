import "server-only";

export function isAdminPasswordConfigured() {
  return Boolean(process.env.AUTH_SECRET?.trim() && process.env.DBANGO_ADMIN_EMAIL?.trim() &&
    /^[a-f0-9]{32}:[a-f0-9]{64}$/i.test(process.env.DBANGO_ADMIN_PASSWORD_HASH ?? ""));
}

export async function checkAdminCredentials(email: unknown, password: unknown) {
  if (!isAdminPasswordConfigured() || typeof email !== "string" || typeof password !== "string" ||
      password.length > 256 || email.trim().toLowerCase() !== process.env.DBANGO_ADMIN_EMAIL?.trim().toLowerCase()) return false;
  const [saltHex, expected] = process.env.DBANGO_ADMIN_PASSWORD_HASH!.toLowerCase().split(":");
  const salt = Uint8Array.from(saltHex.match(/../g)!, (byte) => Number.parseInt(byte, 16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const hash = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 }, key, 256);
  const encoded = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
  let difference = 0;
  for (let index = 0; index < expected.length; index++) difference |= encoded.charCodeAt(index) ^ expected.charCodeAt(index);
  return difference === 0;
}
