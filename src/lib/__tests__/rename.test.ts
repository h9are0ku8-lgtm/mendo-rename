import assert from "node:assert/strict";
import test from "node:test";
import { applyRenameRules, defaultRules, renameFiles } from "../rename";

test("日付・連番・プレフィックスを付けられる", () => {
  const name = applyRenameRules(
    "report final.pdf",
    {
      ...defaultRules,
      prefix: "kadai",
      useDatePrefix: true,
      useSequence: true,
      sequenceDigits: 3,
      replaceSpaces: true,
      startNumber: 1,
    },
    0,
    new Date("2026-07-10T00:00:00")
  );
  assert.equal(name, "20260710_kadai_001_report_final.pdf");
});

test("スペース置換だけもできる", () => {
  const name = applyRenameRules(
    "私の ファイル.txt",
    {
      prefix: "",
      useDatePrefix: false,
      useSequence: false,
      sequenceDigits: 3,
      replaceSpaces: true,
      startNumber: 1,
    },
    0
  );
  assert.equal(name, "私の_ファイル.txt");
});

test("同名衝突時は末尾番号で回避する", () => {
  const result = renameFiles(
    ["a.txt", "a.txt"],
    {
      prefix: "x",
      useDatePrefix: false,
      useSequence: false,
      sequenceDigits: 3,
      replaceSpaces: false,
      startNumber: 1,
    }
  );
  assert.equal(result[0].newName, "x_a.txt");
  assert.equal(result[1].newName, "x_a_2.txt");
});
