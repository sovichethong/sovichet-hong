import type { Guide } from "./types";

export const CRYPTOGRAPHY: Guide = {
  slug: "cryptography",
  title: "Cryptography in practice",
  summary:
    "Choosing the right tool, storing passwords, and changing keys without an outage. Examples use Java and Spring Security.",
  roadmap: "Protect passwords, data, and keys.",
  readFirst: ["choose-the-tool", "store-passwords", "rotate-keys"],
  entries: [
    {
      id: "choose-the-tool",
      kind: "Pattern",
      title: "Encode, hash, or encrypt",
      context: "Four tools turn data into unreadable text. Only one of them hides it and can bring it back.",
      rule: "Ask who must be able to read it again. The answer picks the tool.",
      table: {
        head: ["Tool", "Can it be reversed?", "Use it for"],
        rows: [
          ["Encode, such as Base64", "By anyone", "Moving bytes through text. It protects nothing"],
          ["Hash, such as SHA-256", "No, but short values can be guessed", "Checking that a file has not changed"],
          ["HMAC", "No, and guessing needs the key", "Proving a message came from someone with the key"],
          ["Encrypt, such as AES-GCM", "Only with the key", "Data you must read again later"],
        ],
      },
      steps: [
        { title: "Never read it again", text: "For a password, use a slow password hash. For a short code, use an HMAC." },
        { title: "Read it again", text: "Encrypt with AES-GCM. It hides the data and also detects changes." },
        { title: "Use a new nonce", text: "Create 12 random bytes for every encryption, and store them beside the result." },
        { title: "Tie it to its place", text: "Pass the record ID as extra data, so a value copied to another record will not open." },
        { title: "Store the key ID", text: "Without it, you cannot change keys later." },
      ],
      code: {
        label: "FieldEncryptor.java",
        lines: [
          "byte[] nonce = new byte[12];",
          "secureRandom.nextBytes(nonce);",
          "",
          "Cipher cipher = Cipher.getInstance(\"AES/GCM/NoPadding\");",
          "cipher.init(Cipher.ENCRYPT_MODE, key, new GCMParameterSpec(128, nonce));",
          "cipher.updateAAD(recordId.getBytes(StandardCharsets.UTF_8));",
          "byte[] sealed = cipher.doFinal(plainBytes);",
          "// store keyId, nonce, and sealed",
        ],
      },
      check: "Encrypt the same value twice and expect different results. Change one byte, then try a different record ID. Both must fail to open.",
      pitfalls: [
        "Using a nonce twice with the same key breaks AES-GCM. Never use a fixed one.",
        "Cipher.getInstance(\"AES\") in Java usually means ECB mode, which shows repeated patterns. Always name the mode.",
        "Encryption does not help if the key sits in the same database.",
      ],
      links: [
        {
          label: "OWASP cryptographic storage",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html",
        },
      ],
    },
    {
      id: "store-passwords",
      kind: "Pattern",
      title: "Store passwords",
      context: "Assume the user table will leak one day. The hash decides what the thief gets.",
      rule: "Use a slow hash made for passwords, and make it slower as computers get faster.",
      steps: [
        { title: "Pick a password hash", text: "Argon2id for new systems. bcrypt is acceptable where it is already used." },
        { title: "Let it make the salt", text: "The library creates a random salt for each password and stores it inside the hash." },
        { title: "Tune the cost", text: "Measure on production hardware. Spring suggests about one second for each check." },
        { title: "Store the method", text: "Keep a prefix such as {bcrypt}, so old and new hashes can live together." },
        { title: "Upgrade at sign-in", text: "That is the only moment you have the password, so hash it again with the new settings." },
      ],
      code: {
        label: "PasswordCheck.java",
        lines: [
          "PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();",
          "",
          "if (!encoder.matches(rawPassword, user.passwordHash())) {",
          "  throw new BadCredentialsException(\"Wrong name or password\");",
          "}",
          "if (encoder.upgradeEncoding(user.passwordHash())) {",
          "  users.savePasswordHash(user.id(), encoder.encode(rawPassword));",
          "}",
        ],
      },
      check: "Give two test users the same password and expect different hashes. Then raise the cost, sign in once, and expect that user's hash to change.",
      pitfalls: [
        "SHA-256 is too fast for passwords, even with a salt.",
        "bcrypt reads at most 72 bytes, so set a maximum length.",
        "A slow hash also costs you CPU. Limit sign-in attempts, or it becomes a way to overload you.",
        "For an unknown user, check against a dummy hash. Otherwise a quick answer reveals which names exist.",
      ],
      links: [
        {
          label: "OWASP password storage",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
        },
        {
          label: "Spring Security password storage",
          href: "https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html",
        },
      ],
    },
    {
      id: "rotate-keys",
      kind: "Workflow",
      title: "Change a key without downtime",
      context: "A signing key must be replaced, but tokens signed with the old one are still in use.",
      rule: "Add the new key, switch to it, and only then remove the old one.",
      figure: {
        type: "flow",
        caption: "Both public keys are available from the first step to the last.",
        steps: [
          { label: "Publish", note: "Old and new public keys" },
          { label: "Let it spread", note: "Until caches refresh" },
          { label: "Switch", note: "Sign with the new key" },
          { label: "Let old expire", note: "Longest token lifetime" },
          { label: "Remove", note: "Take the old key away" },
        ],
      },
      steps: [
        { title: "Give every key an ID", text: "Send the ID with each signature or encrypted value, so the reader knows which key to use." },
        { title: "Publish before use", text: "Receivers must know the new public key before the first token signed with it arrives." },
        { title: "Switch the signer", text: "Only new tokens use the new key. Old ones still pass." },
        { title: "Remove the old key", text: "Wait for the longest token lifetime plus the cache time." },
        { title: "Practise it", text: "Change keys on a schedule, so an emergency is not the first time." },
      ],
      table: {
        head: ["Key", "What happens to old data"],
        rows: [
          ["Token signing key", "Nothing. Old tokens expire"],
          ["Shared HMAC key", "Accept both keys for a short, agreed time"],
          ["Data encryption key", "Keep it for reading until every old value is encrypted again"],
          ["Master key that wraps data keys", "Wrap the data keys again. The data itself does not change"],
        ],
      },
      check: "Change the signing key in staging under steady traffic. Expect no 401 responses, and expect a token signed with the removed key to fail.",
      pitfalls: [
        "If the key leaked, do not wait. Remove it at once and accept that users must sign in again.",
        "Deleting an encryption key deletes the data. Count the values that still use it first.",
      ],
      links: [
        {
          label: "OWASP key management",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html",
        },
      ],
    },
  ],
};
