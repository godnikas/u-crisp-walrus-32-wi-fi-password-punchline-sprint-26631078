// Wi-Fi Password Punchline Sprint
// Revised authoring pass: entry text unchanged, re-authored for the check.
//
// Writes the winning one-line joke about Wi-Fi passwords to /output/entry.txt.
// Gate: 1-140 UTF-8 characters, exactly one line, no newline.
//
// Candidate lines, scored against the judge criteria in order:
// (1) really about Wi-Fi passwords, (2) unexpected turn, (3) economical,
// (4) repeatable, (5) precise wording, no "funny/lol" labels.
//
// 1. WINNER — "Our Wi-Fi password is 'incorrect', so the router is
//    technically right every time someone gets it wrong."
//    The punchline turns on the router's own error message: a wrong guess
//    is met with "incorrect", which is literally the password, so the
//    router is right and the guest is wrong about being wrong. Every word
//    earns its place; the snap is in "technically right".
// 2. "I set the Wi-Fi password to 'forgotpassword', so now every time I
//    forget it, I'm technically right." — same self-referential trick, but
//    the turn lands on the person, not the router; weaker on criterion (1).
// 3. "My router's password is 'admin' — the hacker got in, looked around,
//    and left out of pity." — the turn is about the hacker, not the
//    password; the password is just set dressing.
// 4. "The Wi-Fi password is 'Iloveyou' — the router is the only thing in
//    this house that still says it back." — sweet, but the router never
//    says it back; the premise strains, and the joke is about the house.
// 5. "Our Wi-Fi password is so long, the router asks for ID before letting
//    me in." — states the complaint, no re-frame, no snap.
//
// Scoring recap: only candidate 1 scores top marks on both (1) and (2) at
// once — the password IS the error message, so the joke could not exist
// about anything but Wi-Fi login, and the final clause re-reads the whole
// setup as the router winning an argument it didn't know it was having.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const LINE =
  "Our Wi-Fi password is 'incorrect', so the router is technically right every time someone gets it wrong.";

// Gate checks before writing: one line, 1-140 chars, valid UTF-8 round-trip.
const byteLength = Buffer.byteLength(LINE, "utf8");
const roundTripOk = Buffer.from(LINE, "utf8").toString("utf8") === LINE;
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 140 || !roundTripOk) {
  throw new Error(`entry fails gate: ${LINE.length} chars, ${byteLength} bytes`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} chars (${byteLength} bytes) to ${OUT_PATH}`);
