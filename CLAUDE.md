# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션

이 프로젝트는 한국어를 기본 언어로 합니다:

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

## 프로젝트 개요

**개발자 포트폴리오 웹사이트**
- 개인 경력과 기술을 소개하는 반응형 웹사이트
- 전문성 있고 현대적인 디자인
- 모든 디바이스에 최적화

## 기술 스택

| 계층 | 기술 |
|------|------|
| **마크업** | HTML5 |
| **스타일링** | Tailwind CSS CDN + Custom CSS |
| **인터랙션** | Vanilla JavaScript (ES6+) |

## 개발 명령어

### 프로젝트 실행
```bash
# 방법 1: 브라우저에서 직접 열기 (가장 간단)
# index.html 더블클릭

# 방법 2: Python 간단 서버
python -m http.server 8000
# 브라우저: http://localhost:8000

# 방법 3: Node.js
npx http-server .
# 브라우저: http://localhost:8080
```

## 아키텍처 개요

### 3계층 구조

```
┌─────────────────────────────────┐
│   Presentation (index.html)     │
│   - 시맨틱 HTML5 마크업         │
│   - Tailwind CSS 클래스         │
│   - 섹션별 ID 기반 네비게이션   │
└──────────────┬──────────────────┘
               ↓
┌─────────────────────────────────┐
│   Styling (css/custom.css)      │
│   - @keyframes 애니메이션       │
│   - 호버 효과, 전환             │
│   - 반응형 미디어 쿼리          │
│   - 다크모드 지원               │
└──────────────┬──────────────────┘
               ↓
┌─────────────────────────────────┐
│   Interaction (js/)             │
│   - main.js: 네비게이션, 메뉴   │
│   - scroll-animation.js: 옵저버 │
└─────────────────────────────────┘
```

### 주요 파일

| 파일 | 역할 |
|------|------|
| `index.html` | 전체 페이지 구조 & 콘텐츠 |
| `css/custom.css` | 애니메이션 & 커스텀 스타일 |
| `js/main.js` | 네비게이션, 메뉴 토글, 활성 링크 |
| `js/scroll-animation.js` | Intersection Observer 기반 스크롤 애니메이션 |

## 핵심 기능

### 네비게이션 (main.js)
- 고정식 상단 바: `position: fixed` (z-index 50)
- 모바일 메뉴: `id="mobileMenuBtn"` 클릭 시 `#mobileMenu` 토글
- 활성 링크: 스크롤 위치에 따라 `.text-blue-600` 적용

### 애니메이션 (custom.css & scroll-animation.js)
- **slideIn**: 페이지 로드 시 요소에 즉시 적용 (클래스 추가)
- **Intersection Observer**: 스크롤 시 뷰포트 진입하면 `visible` 클래스로 애니메이션 재개시

관련 요소: `.fade-in`, `.fade-in-left`, `.fade-in-right`, `.fade-in-up`

## 색상 팔레트

- **Primary**: `#3b82f6` (파란색 - 버튼, 강조)
- **Secondary**: `#6b7280` (회색 - 텍스트)
- **Background**: `#ffffff` (흰색)
- **Light**: `#f3f4f6` (밝은 회색 - 섹션 배경)

## 개발 패턴

### HTML 작성
- 시맨틱 HTML5: `<section id="about">`, `<nav>`, `<article>`
- 네비게이션 링크: `href="#section-id"`로 스크롤 가능하게
- Tailwind 클래스: `class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg"`

### CSS 확장
`custom.css`는 Tailwind 보완용:
- **애니메이션**: `@keyframes fadeIn`, `slideInLeft` 등
- **호버 효과**: 수동 `:hover` 스타일 (Tailwind 클래스로 불충분한 경우)
- **반응형**: `@media (max-width: 768px)` (Tailwind 클래스로 표현 불가능한 경우)
- **다크모드**: `@media (prefers-color-scheme: dark)` 블록

### JavaScript 패턴
**main.js**:
```javascript
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();  // 함수별 초기화
    initSmoothScroll();
    initActiveNavigation();
});
```

**scroll-animation.js**:
```javascript
const observer = new IntersectionObserver(callback, options);
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
```

- DOMContentLoaded 후에만 DOM 조작
- 한국어 함수명 및 주석 (예: `// 모바일 메뉴 토글`)
- 이벤트 위임 최소화 (직접 선택자에 리스너 등록)

### 반응형 브레이크포인트
Tailwind 기본값 사용: `sm: 640px`, `md: 768px`, `lg: 1024px`

네비게이션 예:
```html
<div class="hidden md:flex">...</div>  <!-- 768px 이상 표시 -->
<button class="md:hidden">☰</button>    <!-- 768px 미만에서 표시 -->
```

## 주요 고려사항

### 정적 사이트 제약
- 빌드 단계 없음 (Tailwind CDN 직접 사용)
- 서버 사이드 로직 불가능
- 배포: GitHub Pages, Netlify, Vercel 등 정적 호스팅만 가능

### 다크모드 준비
`custom.css`에 `@media (prefers-color-scheme: dark)` 블록이 준비됨
필요 시 `.dark` 클래스 토글 기능을 JavaScript로 추가 가능

### 확장성
새 섹션 추가 시:
1. `index.html`에 `<section id="section-name">` 추가
2. 네비게이션에 `<a href="#section-name">` 링크 추가
3. 필요 시 `custom.css`에 애니메이션 추가
4. 자동으로 `main.js`의 스크롤 감시에 포함됨

## 배포
상세 가이드는 README.md 참고. 주요 옵션:
- GitHub Pages (완전 무료)
- Netlify (자동 배포, CDN)
- Vercel (빠른 성능)
