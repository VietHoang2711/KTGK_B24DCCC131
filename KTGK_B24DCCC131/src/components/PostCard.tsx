import type { Post } from '../models/Post'
import { Link } from 'react-router-dom'

type Props = {
  post: Post
  onDelete: (id: string) => void
}

export default function PostCard({ post, onDelete }: Props) {
  const short = post.content.slice(0, 100).trim() + (post.content.length > 100 ? '...' : '')
  const placeholder = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='400'><rect width='100%' height='100%' fill='%23efefef'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-family='Arial' font-size='24'>No Image</text></svg>"
  function resolveThumb(t: any){
    if(!t) return { type: 'img', src: placeholder }
    // if import returned object with default
    if(typeof t === 'object' && 'default' in t) t = t.default
    if(typeof t === 'string'){
      const s = t.trim()
      // inline svg string
      if(s.startsWith('<svg')) return { type: 'svg', src: s }
      return { type: 'img', src: s || placeholder }
    }
    return { type: 'img', src: String(t) }
  }

  const thumb = resolveThumb(post.thumbnail)

  return (
    <div className="post-card">
      {thumb.type === 'img' ? (
        <img
          src={thumb.src}
          alt={post.title}
          className="thumb"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = placeholder }}
        />
      ) : (
        <div className="svg-thumb" dangerouslySetInnerHTML={{ __html: thumb.src }} />
      )}
      <div className="meta">
        <h3>{post.title}</h3>
        <p className="sub">{post.author} • {new Date(post.createdAt).toLocaleDateString()}</p>
        <p className="excerpt">{short}</p>
      </div>
      <div className="actions">
        <Link to={`/posts/${post.id}`} className="btn">Xem chi tiết</Link>
        <button className="btn danger" onClick={() => {
          if (confirm('Bạn có chắc muốn xóa bài viết này?')) onDelete(post.id)
        }}>Xóa</button>
      </div>
    </div>
  )
}
