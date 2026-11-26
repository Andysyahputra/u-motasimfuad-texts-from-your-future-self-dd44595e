import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hey, it's you from 2036. Stop buying courses. You never open them. Also: the plant died. It was the only thing I asked you to keep alive.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-200
// characters that is not only whitespace. Fail loudly instead of
// silently writing an entry the judge would never see.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(
    `entry length ${charCount} characters is outside the 1-200 gate`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace and would fail the gate");
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
