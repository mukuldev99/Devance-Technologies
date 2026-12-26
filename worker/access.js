// Checks the signed pass that Cloudflare Access adds after the owner signs in.
// Anything missing, expired, forged or belonging to someone else is refused.
const bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))
const read = (s) => JSON.parse(new TextDecoder().decode(bytes(s)))

export async function isOwner(request, env) {
  // Set privately in Cloudflare. Until all three exist, nobody can open the page.
  const { ACCESS_TEAM: team, ACCESS_AUD: aud, OWNER_EMAIL: owner } = env
  if (!team || !aud || !owner) return false
  const parts = (request.headers.get('cf-access-jwt-assertion') || '').split('.')
  if (parts.length !== 3) return false
  const [head, body] = [read(parts[0]), read(parts[1])]
  if (head.alg !== 'RS256') return false

  const { keys } = await (await fetch(`${team}/cdn-cgi/access/certs`)).json()
  const jwk = keys.find((k) => k.kid === head.kid)
  if (!jwk) return false
  const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e }, rsa, false, ['verify'])
  if (!(await crypto.subtle.verify(rsa, key, bytes(parts[2]), new TextEncoder().encode(`${parts[0]}.${parts[1]}`)))) return false

  const now = Date.now() / 1000
  if (body.iss !== team || ![].concat(body.aud).includes(aud)) return false
  if (!(body.exp > now) || body.nbf > now + 60) return false
  return body.email?.toLowerCase() === owner.trim().toLowerCase()
}
