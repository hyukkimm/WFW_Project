# Lostfinder Node/EJS 제출용 프로젝트

기존 Lostfinder의 핵심 기능을 강의에서 배운 수준의 Node.js + Express + EJS 프로젝트로 리팩토링한 버전입니다.

## 주요 기능

- 회원가입
- 로그인 / 로그아웃
- JWT 쿠키 인증
- 분실물 게시글 목록/상세 조회
- 로그인 사용자 게시글 등록
- 작성자만 게시글 수정/삭제
- 카테고리 필터

## 실행 방법

```bash
npm install
copy .env .env
npm start
```

Mac/Linux는 `cp .env.example .env`를 사용하세요.

`.env` 예시:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/lostfinder
JWT_SECRET=lostfinder-secret-key
```

## 강의 내용과 연결

- Chapter 9: routes/controllers 분리, CRUD
- Chapter 10: EJS, include, public 정적 파일
- Chapter 11: form, req.body, req.params, method-override
- Chapter 12: 회원가입, User 모델, bcrypt.hash()
- Chapter 13: JWT, cookie-parser, checkLogin, next()
- Chapter 16: .env, .gitignore, Render, MongoDB Atlas 0.0.0.0/0
