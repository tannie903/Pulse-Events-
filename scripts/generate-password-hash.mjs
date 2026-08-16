// Usage: node scripts/generate-password-hash.mjs "yourPasswordHere"
// Prints a bcrypt hash to paste into ADMIN_PASSWORD_HASH in .env.local
import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error("Usage: node scripts/generate-password-hash.mjs <password>");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
// Next.js expands $VAR syntax in .env files, and bcrypt hashes are full of
// literal $ characters. Escape them so the value survives Next.js's env
// loader intact - otherwise login silently fails even with the right password.
const escapedHash = hash.replace(/\$/g, "\\$");
console.log("\nAdd this to your .env.local:\n");
console.log(`ADMIN_PASSWORD_HASH=${escapedHash}\n`);
