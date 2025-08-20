import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    // state = Java의 인스턴스 변수 같은 개념
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate(); // 페이지 이동용

    // 로그인 처리 함수
    const handleLogin = async (e) => {
        e.preventDefault(); // 폼 제출 기본 동작 방지
        setLoading(true);
        setError('');

        try {
            // Spring Boot API 호출
            const response = await axios.post('http://localhost:8080/api/auth/signin', {
                username,
                password
            });

            // 토큰 저장 (localStorage = 브라우저 저장소)
            localStorage.setItem('token', response.data.accessToken);
            localStorage.setItem('user', JSON.stringify(response.data));

            // 게시판 목록으로 이동
            navigate('/boards');

        } catch (error) {
            setError('로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>로그인</h2>
            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label>사용자명:</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>비밀번호:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {error && <div className="error">{error}</div>}

                <button type="submit" disabled={loading}>
                    {loading ? '로그인 중...' : '로그인'}
                </button>
            </form>

            <p>
                계정이 없으신가요? <a href="/register">회원가입</a>
            </p>
        </div>
    );
}

export default Login;