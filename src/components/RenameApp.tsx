"use client";

import { useMemo, useState } from "react";
import JSZip from "jszip";
import {
  defaultRules,
  renameFiles,
  type RenameRules,
} from "@/lib/rename";

export default function RenameApp() {
  const [files, setFiles] = useState<File[]>([]);
  const [rules, setRules] = useState<RenameRules>(defaultRules);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const preview = useMemo(
    () => renameFiles(files.map((f) => f.name), rules),
    [files, rules]
  );

  function onFilesSelected(list: FileList | null) {
    if (!list) return;
    setFiles(Array.from(list));
    setMessage(null);
  }

  async function downloadZip() {
    if (files.length === 0) {
      setMessage("先にファイルを選んでください。");
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const zip = new JSZip();
      preview.forEach((item, index) => {
        zip.file(item.newName, files[index]);
      });
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mendo-rename_${Date.now()}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage("ZIPをダウンロードしました。ファイルはサーバーに送っていません。");
    } catch {
      setMessage("ZIP作成に失敗しました。");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">PC作業自動化</p>
        <h1>めんどリネーム</h1>
        <p className="lede">
          提出前のファイル名揃えを、選ぶ→プレビュー→ZIPで終わらせます。
          処理はブラウザ内だけ。アップロード保存はしません。
        </p>
      </header>

      <section className="panel">
        <h2>1. ファイルを選ぶ</h2>
        <input
          type="file"
          multiple
          onChange={(e) => onFilesSelected(e.target.files)}
        />
        <p className="muted">{files.length} 件選択中</p>
      </section>

      <section className="panel">
        <h2>2. リネームルール</h2>
        <div className="grid">
          <label>
            プレフィックス
            <input
              value={rules.prefix}
              onChange={(e) => setRules({ ...rules, prefix: e.target.value })}
              placeholder="例: kadai1"
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={rules.useDatePrefix}
              onChange={(e) =>
                setRules({ ...rules, useDatePrefix: e.target.checked })
              }
            />
            日付を先頭に付ける（YYYYMMDD）
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={rules.useSequence}
              onChange={(e) =>
                setRules({ ...rules, useSequence: e.target.checked })
              }
            />
            連番を付ける
          </label>
          <label>
            連番の桁数
            <input
              type="number"
              min={1}
              max={6}
              value={rules.sequenceDigits}
              onChange={(e) =>
                setRules({
                  ...rules,
                  sequenceDigits: Number(e.target.value) || 3,
                })
              }
            />
          </label>
          <label>
            開始番号
            <input
              type="number"
              min={0}
              value={rules.startNumber}
              onChange={(e) =>
                setRules({
                  ...rules,
                  startNumber: Number(e.target.value) || 0,
                })
              }
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={rules.replaceSpaces}
              onChange={(e) =>
                setRules({ ...rules, replaceSpaces: e.target.checked })
              }
            />
            スペースを _ に置換
          </label>
        </div>
      </section>

      <section className="panel">
        <h2>3. プレビュー</h2>
        {preview.length === 0 ? (
          <p className="muted">ファイルを選ぶとここに表示されます。</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>変更前</th>
                <th>変更後</th>
              </tr>
            </thead>
            <tbody>
              {preview.map((row) => (
                <tr key={`${row.originalName}-${row.newName}`}>
                  <td>{row.originalName}</td>
                  <td>{row.newName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="panel">
        <h2>4. ZIPダウンロード</h2>
        <button
          type="button"
          className="btn"
          disabled={busy || files.length === 0}
          onClick={downloadZip}
        >
          {busy ? "作成中..." : "新しい名前でZIPを保存"}
        </button>
        {message && <p className="ok">{message}</p>}
      </section>
    </main>
  );
}
