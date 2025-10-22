import type { Post } from '../models/Post'
import PostCard from './PostCard'
import { useState } from 'react'
import './PostList.css';

type Props = {
  posts: Post[]
  onDelete: (id: string) => void
}

export default function PostList({ posts, onDelete }: Props) {
  const [q, setQ] = useState('')
  const filtered = posts.filter(p => p.title.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="page">
      <div className="page-header">
        <h2>Quản lý bài viết ({filtered.length})</h2>
        <div className="controls">
          <input placeholder="Tìm kiếm theo tiêu đề..." value={q} onChange={e=>setQ(e.target.value)} />
        </div>
      </div>
      <div className="grid">
        {filtered.map(p => (
          <PostCard key={p.id} post={p} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}
