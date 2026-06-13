/**
 * Generates a git-style 7-character alphanumeric hash.
 * Uses a deterministic approach based on timestamp + random data
 * to produce unique hashes similar to git short hashes.
 */
export function generateHash(): string {
  const chars = '0123456789abcdef'
  const now = Date.now().toString(16)
  const random = Math.random().toString(16).slice(2, 10)
  const seed = (now + random).replace(/[^0-9a-f]/g, '')

  // Extract 7 characters, starting from a variable offset to ensure uniqueness
  let hash = ''
  let accumulator = 0

  for (let i = 0; i < seed.length; i++) {
    accumulator = (accumulator * 16 + parseInt(seed[i], 16)) % 0xfffffff
  }

  // Mix in additional entropy
  accumulator = (accumulator ^ (accumulator >>> 13)) % 0xfffffff
  accumulator = (accumulator * 0x5bd1e995) % 0xfffffff

  for (let i = 0; i < 7; i++) {
    hash += chars[accumulator % 16]
    accumulator = Math.floor(accumulator / 16)
    if (accumulator === 0) {
      // Re-seed with more entropy if we run out
      accumulator = Date.now() + i * 7919
    }
  }

  return hash
}
