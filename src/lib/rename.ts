export type RenameRules = {
  prefix: string;
  useDatePrefix: boolean;
  useSequence: boolean;
  sequenceDigits: number;
  replaceSpaces: boolean;
  startNumber: number;
};

export type RenameItem = {
  originalName: string;
  newName: string;
};

function todayStamp(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

function splitName(filename: string): { stem: string; ext: string } {
  const lastDot = filename.lastIndexOf(".");
  if (lastDot <= 0) {
    return { stem: filename, ext: "" };
  }
  return {
    stem: filename.slice(0, lastDot),
    ext: filename.slice(lastDot),
  };
}

/**
 * 1つのファイル名にルールを適用して新しい名前を返す
 */
export function applyRenameRules(
  originalName: string,
  rules: RenameRules,
  index: number,
  date = new Date()
): string {
  let { stem, ext } = splitName(originalName);

  if (rules.replaceSpaces) {
    // 半角・全角スペースをアンダースコアに
    stem = stem.replace(/[ \u3000]+/g, "_");
  }

  const parts: string[] = [];

  if (rules.useDatePrefix) {
    parts.push(todayStamp(date));
  }

  const cleanedPrefix = rules.prefix.trim();
  if (cleanedPrefix) {
    parts.push(cleanedPrefix);
  }

  if (rules.useSequence) {
    const digits = Math.max(1, Math.min(6, rules.sequenceDigits || 3));
    const num = Math.max(0, rules.startNumber) + index;
    parts.push(String(num).padStart(digits, "0"));
  }

  parts.push(stem);

  return `${parts.join("_")}${ext}`;
}

/**
 * 複数ファイルへ一括適用（衝突時は末尾に連番を足して回避）
 */
export function renameFiles(
  originalNames: string[],
  rules: RenameRules,
  date = new Date()
): RenameItem[] {
  const used = new Map<string, number>();
  return originalNames.map((originalName, index) => {
    let newName = applyRenameRules(originalName, rules, index, date);
    const key = newName.toLowerCase();
    const count = used.get(key) ?? 0;
    used.set(key, count + 1);
    if (count > 0) {
      const { stem, ext } = splitName(newName);
      newName = `${stem}_${count + 1}${ext}`;
    }
    return { originalName, newName };
  });
}

export const defaultRules: RenameRules = {
  prefix: "",
  useDatePrefix: true,
  useSequence: true,
  sequenceDigits: 3,
  replaceSpaces: true,
  startNumber: 1,
};
