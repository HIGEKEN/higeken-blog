# BLOG_Astro_Netlify構築

Astro + Netlify でブログを公開するための最小構成。

## 目的

- Obsidian 側で作った記事を Astro の `src/content/blog/` に移して公開する
- Netlify の Git 連携で自動ビルドする
- 公開前に `02_ブログ運用/00_運用ルール/publish_checklist.md` を確認する

## 初回セットアップ

```powershell
npm install
npm run dev
```

ローカル確認:

```text
http://localhost:4321
```

## Netlify 設定

Netlify 側の設定値:

```text
Build command: npm run build
Publish directory: dist
Node version: 22
```

## GitHub push 手順

GitHub repository 名:

```text
higeken-blog
```

GitHub で `higeken-blog` repository を作成した後、このフォルダを repository として push する。

```powershell
git init
git add .
git commit -m "Initial Astro Netlify blog"
git branch -M main
git remote add origin https://github.com/<GitHubユーザー名>/higeken-blog.git
git push -u origin main
```

`<GitHubユーザー名>` は実際の GitHub アカウント名に置き換える。

## Netlify Import 手順

1. GitHub へ push する
2. Netlify で `Import a Git repository` を選ぶ
3. Provider として GitHub を選ぶ
4. 対象 repository として `higeken-blog` を選ぶ
5. build command と publish directory を確認する
6. Deploy する

Netlify 設定:

```text
Build command: npm run build
Publish directory: dist
Node version: 22
```

このリポジトリには `netlify.toml` を置いてあるため、通常は Netlify が自動で読み取る。

## 記事の置き場所

```text
src/content/blog/
```

記事ファイルは Markdown で作成する。

例:

```markdown
---
title: "記事タイトル"
description: "記事概要"
pubDate: 2026-05-20
tags: ["Astro", "Netlify"]
draft: false
---

本文を書く。
```

## 公開前チェック

- `draft: false` になっているか
- タイトルが誇張されていないか
- 数字・引用・出典が必要な箇所は FactCheck 済みか
- `02_ブログ運用/00_運用ルール/publish_checklist.md` を通過したか
