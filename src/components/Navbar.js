import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    // 로그인 상태 체크
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    // 로그아웃 처리
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/boards" className="nav-brand">
                    게시판
                </Link>

                <div className="nav-links">
                    <Link to="/boards">게시글</Link>

                    {token ? (
                        <>
                            <Link to="/write">글쓰기</Link>
                            <span>안녕하세요, {user.nickname}님</span>
                            <button onClick={handleLogout}>로그아웃</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">로그인</Link>
                            <Link to="/register">회원가입</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;