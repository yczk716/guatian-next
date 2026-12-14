# Guatian Next — Lightweight Next.js + SQLite Story & Content Board

[English](#overview) | [中文说明](#中文说明)

## Overview

**Guatian Next** is a modern full-stack web application built with **Next.js 16**, **React 19**, **TypeScript**, and **SQLite** for publishing, browsing, and organizing lightweight story boards and media entries.

### Tech Stack
- Next.js `16.3` (App Router) + React `19.2` + TypeScript `5.9`
- Lucide Icons + local SQLite persistence (`data/stories.sqlite`, gitignored)

### Quick Start

```bash
npm install
cp .env.example .env
npm run build
npm run start
```

### 中文说明

**Guatian Next** 是基于 Next.js 16 + React 19 + TypeScript + SQLite 构建的轻量内容与故事展示站，支持独立子路径反代部署，运行时数据库文件存放在 `data/` 目录（已通过 `.gitignore` 排除）。

## License

MIT License — see [LICENSE](./LICENSE).
