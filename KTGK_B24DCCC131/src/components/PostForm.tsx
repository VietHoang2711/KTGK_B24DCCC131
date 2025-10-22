import { useState, useEffect } from 'react'
import type { Post, Category } from '../models/Post'
import { useNavigate } from 'react-router-dom'

type Props = {
  initial?: Post
  onSubmit: (data: Omit<Post,'id'|'createdAt'> & Partial<Pick<Post,'id'|'createdAt'>>) => void
  submitLabel?: string
}

export default function PostForm({ initial, onSubmit, submitLabel = 'Đăng bài' }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [author, setAuthor] = useState(initial?.author ?? '')
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? '')
  const [content, setContent] = useState(initial?.content ?? '')
  const [category, setCategory] = useState<Category>(initial?.category ?? 'Khác')
  const navigate = useNavigate()

  useEffect(()=>{
    if(initial){
      setTitle(initial.title)
      setAuthor(initial.author)
      setThumbnail(initial.thumbnail)
      setContent(initial.content)
      setCategory(initial.category)
    }
  },[initial])

  function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    // validation
    if (title.trim().length < 10) return alert('Tiêu đề phải có ít nhất 10 ký tự.')
    if (author.trim().length < 3) return alert('Tên tác giả phải có ít nhất 3 ký tự.')
    if (content.trim().length < 50) return alert('Nội dung bài viết phải có ít nhất 50 ký tự.')

    onSubmit({
      id: initial?.id ?? (Math.random().toString(36).slice(2,9)),
      title: title.trim(),
      author: author.trim(),
      thumbnail: thumbnail.trim(),
      content: content.trim(),
      category,
      createdAt: initial?.createdAt ?? new Date().toISOString()
    })
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <label>Tiêu đề
        <input placeholder="Nhập tiêu đề (tối thiểu 10 ký tự)" value={title} onChange={e=>setTitle(e.target.value)} />
      </label>
      <label>Tác giả
        <input placeholder="Tên tác giả" value={author} onChange={e=>setAuthor(e.target.value)} />
      </label>
      <label>URL ảnh thumbnail
        <input placeholder="https://..." value={thumbnail} onChange={e=>setThumbnail(e.target.value)} />
      </label>
      <label>Thể loại
        <select value={category} onChange={e=>setCategory(e.target.value as Category)}>
          <option value="Công nghệ">Công nghệ</option>
          <option value="Du lịch">Du lịch</option>
          <option value="Ẩm thực">Ẩm thực</option>
          <option value="Đời sống">Đời sống</option>
          <option value="Khác">Khác</option>
        </select>
      </label>
      <label>Nội dung
        <textarea rows={10} placeholder="Nhập nội dung bài viết (tối thiểu 50 ký tự)" value={content} onChange={e=>setContent(e.target.value)} />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn primary">{submitLabel}</button>
        <button type="button" className="btn" onClick={()=>navigate(-1)}>Hủy</button>
      </div>
    </form>
  )
}
