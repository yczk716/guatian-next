import './globals.css';
export const metadata = { title: '瓜田 · 每一段故事，都有下文', description: '收集聊天片段，记录故事进展，分享每一次更新。' };
export default function Layout({children}: {children: React.ReactNode}) { return <html lang="zh-CN"><body>{children}</body></html> }
