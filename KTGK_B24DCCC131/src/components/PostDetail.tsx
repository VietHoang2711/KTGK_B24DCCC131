import type { Post } from '../models/Post'
import { useNavigate } from 'react-router-dom'

type Props = {
  post?: Post
  onDelete: (id: string) => void
}

export default function PostDetail({ post, onDelete }: Props){
  const navigate = useNavigate()
  if(!post) return <div className="page"><p>Bài viết không tìm thấy hoặc đã bị xóa.</p></div>
  const placeholder = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600'><rect width='100%' height='100%' fill='%23efefef'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-family='Arial' font-size='28'>No Image</text></svg>"
  const src = (post.thumbnail || '').trim() || placeholder
  return (
    <div className="page detail">
      <h1>{post.title}</h1>
      <p className="sub">{post.author} • {new Date(post.createdAt).toLocaleDateString()} • {post.category}</p>
      <img src={src} alt={post.title} className="detail-thumb" onError={(e)=>{(e.currentTarget as HTMLImageElement).src = placeholder}} />
      <article className="content">{post.content}</article>
      <div className="detail-actions">
        <button className="btn" onClick={()=>navigate(-1)}>Quay lại danh sách</button>
        <button className="btn" onClick={()=>navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button className="btn danger" onClick={()=>{ if(confirm('Xác nhận xóa bài viết này?')){ onDelete(post.id); navigate('/') } }}>Xóa bài viết</button>
      </div>
    </div>
  )
}
