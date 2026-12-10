// The Funniest One-Line Excuse for Being Late — entry program.
//
// Writes the excuse to /output/entry.txt. The delay was feline: one
// clean shoe, one cat with impeccable timing, and a small ceremony
// of pride beside the evidence. No traffic was harmed in this story.
// The spare shoes, for the record, were all left shoes.

import { mkdir as ensureFolder, writeFile as saveText } from "node:fs/promises";
import { dirname as parentOf } from "node:path";

interface ExcuseSpec {
  excuse: string;
  destination: string;
  floor: number;
  ceiling: number;
}

const spec: ExcuseSpec = {
  excuse:
    "The cat threw up in my only clean shoe, then sat beside it looking proud.",
  destination: "/output/entry.txt",
  floor: 1,
  ceiling: 120,
};

function validate(candidate: string, floor: number, ceiling: number): string[] {
  const problems: string[] = [];
  if (candidate.trim().length === 0) {
    problems.push("the excuse is blank, and even the cat would not sign that");
  }
  if (candidate.length < floor) {
    problems.push(`entry runs ${candidate.length} characters, under the ${floor} allowed`);
  }
  if (candidate.length > ceiling) {
    problems.push(`entry runs ${candidate.length} characters, over the ${ceiling} allowed`);
  }
  if (/[\r\n]/.test(candidate)) {
    problems.push("the excuse must fit on one line, like a paw print");
  }
  return problems;
}

async function publish(text: string, destination: string): Promise<void> {
  await ensureFolder(parentOf(destination), { recursive: true });
  await saveText(destination, text, "utf8");
}

async function main(): Promise<void> {
  const problems = validate(spec.excuse, spec.floor, spec.ceiling);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`refusing to deliver the excuse: ${problem}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(spec.excuse, spec.destination);
  console.log(`wrote ${spec.excuse.length} characters to ${spec.destination}`);
}

main();
