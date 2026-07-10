# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`めんどリネーム` — 提出前のファイル名一括変更とZIP化をブラウザ内で行うツール。  
ファイルはサーバーに保存しない。AI APIは使わない（MVP）。

AI美容コンシェルジュ（`../my-tool`）は次の課題用。混同しないこと。

## Commands

```bash
npm install
npm test
npm run dev
npm run build
```

## Architecture

- `src/lib/rename.ts` … リネームルール（単体テスト対象）
- `src/components/RenameApp.tsx` … UI（選択・プレビュー・ZIP）
- `docs/` … 課題1の壁打ち・要件・記事・提出メモ

## プロジェクト固有ルール

- コメントは日本語で書く
- テストを行って確認してから実行する
