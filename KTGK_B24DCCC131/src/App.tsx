import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import PostList from './components/PostList'
import PostForm from './components/PostForm'
import PostDetail from './components/PostDetail'
import type { Post } from './models/Post'
const techThumb = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format'
const travelThumb = 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?q=80&w=1000&auto=format'
const foodThumb = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format'
const lifeThumb = 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=1000&auto=format'
const webThumb = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format'
import './App.css'

const seed: Post[] = [
  {
    id: 'p1',
    title: 'Tổng quan React 19: Cải tiến hiệu năng và hướng tới tương lai',
    author: 'Nguyễn Anh',
  thumbnail: techThumb,
    content: 'Bài viết trình bày các điểm mới trong React 19, tập trung vào tối ưu hoá hiệu năng, cải thiện trải nghiệm nhà phát triển và các thực tiễn khuyến nghị khi xây dựng ứng dụng quy mô lớn. Phần nội dung bao gồm ví dụ, khuyến nghị về cấu trúc dự án và các lưu ý khi nâng cấp.'.repeat(6),
    category: 'Công nghệ',
    createdAt: new Date().toISOString()
  },
  {
    id: 'p2',
    title: 'Khám phá Đà Lạt: Lịch trình 3 ngày cho mùa hoa',
    author: 'Lê Bình',
  thumbnail: travelThumb,
    content: 'Hướng dẫn chi tiết lịch trình 3 ngày tại Đà Lạt vào mùa hoa, kèm gợi ý chỗ ở, nhà hàng địa phương và những mẹo nhỏ để có trải nghiệm trọn vẹn. Nếu bạn muốn tận hưởng không khí se lạnh và cảnh quan thơ mộng, bài viết này là điểm khởi đầu.'.repeat(6),
    category: 'Du lịch',
    createdAt: new Date(Date.now()-1000*60*60*24*5).toISOString()
  },
  {
    id: 'p3',
    title: 'Phở truyền thống: Nghệ thuật nấu nước dùng và phục vụ',
    author: 'Trần Cẩm',
  thumbnail: foodThumb,
    content: 'Bài viết phân tích cách nấu nước dùng phở truyền thống, lựa chọn nguyên liệu, và các kỹ thuật giữ vị ngọt tự nhiên từ xương. Bao gồm cả phần hướng dẫn chế biến từng bước dành cho đầu bếp gia đình.'.repeat(6),
    category: 'Ẩm thực',
    createdAt: new Date(Date.now()-1000*60*60*24*10).toISOString()
  },
  {
    id: 'p4',
    title: 'Cân bằng công việc và cuộc sống: Chiến lược thực tiễn',
    author: 'Phạm Đức',
  thumbnail: lifeThumb,
    content: 'Tổng hợp chiến lược giúp duy trì năng suất công việc mà vẫn bảo vệ sức khoẻ tinh thần. Bài viết chia sẻ phương pháp thiết lập ranh giới, quản lý thời gian và thói quen phục hồi năng lượng.'.repeat(6),
    category: 'Đời sống',
    createdAt: new Date(Date.now()-1000*60*60*24*20).toISOString()
  },
  {
    id: 'p5',
    title: 'Công nghệ Web 2025: Xu hướng, công cụ và kỹ thuật cần biết',
    author: 'Nhóm Kỹ thuật',
  thumbnail: webThumb,
    content: 'Bài phân tích dự đoán các xu hướng chủ đạo trong phát triển web năm 2025, bao gồm server-side rendering, edge computing, và các công cụ hỗ trợ tối ưu hiệu năng.'.repeat(6),
    category: 'Công nghệ',
    createdAt: new Date(Date.now()-1000*60*60*24*30).toISOString()
  }
]

function AppRouter(){
  const [posts, setPosts] = useState<Post[]>(seed)

  function handleDelete(id: string){
    setPosts(prev => prev.filter(p=>p.id!==id))
  }

  function handleCreate(post: Post){
    setPosts(prev => [post, ...prev])
    alert('Đăng bài thành công!')
  }

  function handleUpdate(updated: Post){
    setPosts(prev => prev.map(p=> p.id === updated.id ? updated : p))
    alert('Cập nhật thành công!')
  }

  // wrappers that use useParams to resolve :id
  function PostDetailWrapper({ posts, onDelete }: { posts: Post[]; onDelete: (id:string)=>void }){
    const params = useParams()
    const found = posts.find(p=>p.id === params.id)
    return <PostDetail post={found} onDelete={onDelete} />
  }

  function PostEditWrapper({ posts, onUpdate }: { posts: Post[]; onUpdate: (p:Post)=>void }){
    const params = useParams()
    const navigate = useNavigate()
    const found = posts.find(p=>p.id === params.id)
    if(!found) return <div className="page"><p>Bài viết không tồn tại</p></div>
    return <PostForm initial={found} onSubmit={(data)=>{ onUpdate(data as Post); navigate(`/posts/${(data as Post).id}`) }} submitLabel="Cập nhật" />
  }

  function CreateWrapper({ onCreate }: { onCreate: (p:Post)=>void }){
    const navigate = useNavigate()
    return <PostForm onSubmit={(data)=>{ onCreate(data as Post); navigate('/') }} submitLabel="Đăng bài" />
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={handleDelete} />} />
        <Route path="/posts" element={<PostList posts={posts} onDelete={handleDelete} />} />
  <Route path="/create" element={<CreateWrapper onCreate={(p)=>handleCreate(p)} />} />
  <Route path="/posts/create" element={<CreateWrapper onCreate={(p)=>handleCreate(p)} />} />
  <Route path="/posts/:id" element={<PostDetailWrapper posts={posts} onDelete={handleDelete} />} />
  <Route path="/posts/edit/:id" element={<PostEditWrapper posts={posts} onUpdate={handleUpdate} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default function App(){
  return <AppRouter />
}
