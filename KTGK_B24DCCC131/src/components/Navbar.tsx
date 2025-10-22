import { NavLink, useNavigate } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const navigate = useNavigate()
  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => navigate('/')}> 
        <div className="logo">BlogManager</div>
        <div className="tagline">Quản lý & xuất bản nội dung</div>
      </div>
      <div className="nav-links">
        <NavLink to="/" end className={({isActive})=> isActive? 'active' : ''}>
          Trang chủ
        </NavLink>
        <NavLink to="/create" className={({isActive})=> isActive? 'active' : ''}>
          Tạo bài viết
        </NavLink>
      </div>
    </nav>
  )
}
