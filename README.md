# 👨‍💻 개발자 포트폴리오 웹사이트

개인 경력과 기술을 소개하는 **반응형 포트폴리오 웹사이트**입니다.
깔끔하고 전문적인 디자인으로 자신의 경력을 효과적으로 표현할 수 있습니다.

## ✨ 주요 특징

- 🎨 **현대적인 디자인** - Tailwind CSS로 구현한 세련된 UI
- 📱 **완벽한 반응형** - 모바일, 태블릿, 데스크톱 모두 최적화
- ⚡ **빠른 로딩** - 프레임워크 없이 순수 JavaScript만 사용
- 🎯 **자연스러운 애니메이션** - 스크롤 기반 페이드인 효과
- ♿ **접근성** - 웹 표준 준수 및 키보드 네비게이션 지원
- 🌙 **다크모드** - CSS 미디어 쿼리로 자동 다크모드 지원

## 📁 프로젝트 구조

```
portfolio/
├── index.html              # 메인 HTML 파일
├── css/
│   └── custom.css          # 커스텀 CSS 및 애니메이션
├── js/
│   ├── main.js             # 네비게이션, 스무스 스크롤
│   └── scroll-animation.js # 스크롤 애니메이션
├── assets/
│   └── projects/           # 프로젝트 이미지 폴더
├── README.md               # 이 파일
├── CLAUDE.md               # Claude Code 설정
└── ROADMAP.md              # 개발 로드맵
```

## 🚀 빠른 시작

### 방법 1: 직접 파일 열기 (가장 간단)
```bash
# 1. index.html을 브라우저에서 엽니다
# - 파일 탐색기에서 index.html 더블클릭
# - 또는 브라우저에 파일 경로 입력

# 완료!
```

### 방법 2: Python 간단 서버
```bash
# Python 3.x 필수
python -m http.server 8000

# 브라우저에서 http://localhost:8000 접속
```

### 방법 3: Node.js 간단 서버
```bash
# http-server 설치
npm install -g http-server

# 서버 실행
http-server .

# 브라우저에서 http://localhost:8080 접속
```

## 🎯 주요 섹션

### 1. 네비게이션 바
- 고정식 상단 네비게이션
- 데스크톱: 수평 메뉴
- 모바일: 햄버거 메뉴 (토글)

### 2. 히어로 섹션
- 프로필 사진 (이모지 사용)
- 한 줄 소개
- 액션 버튼 (연락하기, 포트폴리오 보기)

### 3. About 섹션
- 개인 소개
- 경력 요약
- 소셜 링크 (GitHub, LinkedIn)

### 4. Experience 섹션
- 경력 사항 (회사명, 직급, 기간)
- 주요 업무 설명
- 카드 형식 표현

### 5. Skills 섹션
- 프로그래밍 언어
- 프레임워크 및 라이브러리
- 도구 및 플랫폼
- 카테고리별 분류

### 6. Projects 섹션
- 프로젝트 카드 (2x2 그리드)
- 프로젝트 설명
- 기술 스택 태그
- 자세히 보기 링크

### 7. Contact 섹션
- 이메일
- 전화
- SNS 링크
- 부드러운 배경 효과

## 🎨 디자인 시스템

### 색상
```
Primary Blue:    #3b82f6 (버튼, 강조)
Secondary Gray:  #6b7280 (텍스트)
Light Gray:      #f3f4f6 (섹션 배경)
Dark:            #1f2937 (다크모드)
White:           #ffffff (메인 배경)
```

### 타이포그래피
```
Heading (H1): 48-56px, Bold (900)
Heading (H2): 32-36px, Bold (700)
Heading (H3): 20-24px, SemiBold (600)
Body:         16px, Regular (400)
Caption:      14px, Regular (400)
```

### 간격
```
섹션: 80px (py-20)
컴포넌트: 32px (gap-8)
내부: 16px (p-6)
```

## 🎬 애니메이션

### 기본 애니메이션
- **fadeIn**: 0.8초 ease-out
- **slideInLeft**: 0.8초 ease-out (왼쪽에서)
- **slideInRight**: 0.8초 ease-out (오른쪽에서)
- **slideInUp**: 0.8초 ease-out (아래에서)

### 인터랙션 효과
- **네비게이션 호버**: 밑줄 애니메이션
- **버튼 클릭**: 물결 효과 (ripple)
- **카드 호버**: 위로 올라오기 + 그림자 강화
- **스크롤**: Intersection Observer로 요소별 애니메이션

## 📱 반응형 디자인 분기점

```
Mobile:  < 640px   (sm)
Tablet:  640-1024px (md)
Desktop: > 1024px  (lg)
```

## 🔧 커스터마이징 가이드

### 이름 및 정보 변경
`index.html`에서 다음을 수정하세요:
```html
<!-- 헤더 로고 변경 -->
<div class="text-2xl font-bold text-blue-600">
    <a href="#home">YourName</a>  <!-- 여기 수정 -->
</div>

<!-- 개인정보 수정 -->
<h1>안녕하세요, [이름]입니다</h1>
<p>전문분야 설명</p>

<!-- 이메일, 전화 등 수정 -->
<a href="mailto:your-email@example.com">your-email@example.com</a>
<a href="tel:01012345678">010-1234-5678</a>
```

### 프로필 이미지 추가
```html
<!-- 이모지 대신 이미지 사용 -->
<img src="assets/profile.jpg" alt="프로필" class="w-32 h-32 rounded-full object-cover">
```

### 경력 정보 추가/수정
```html
<div class="bg-white p-8 rounded-lg shadow-md">
    <h3>직급</h3>
    <p class="text-lg text-blue-600">회사명</p>
    <span>기간</span>
    <ul>
        <li>업무 설명</li>
    </ul>
</div>
```

### 프로젝트 추가
```html
<div class="bg-white rounded-lg overflow-hidden shadow-md">
    <div class="bg-gradient-to-r from-blue-400 to-blue-600 h-40">
        프로젝트 이미지
    </div>
    <div class="p-6">
        <h3>프로젝트 제목</h3>
        <p>프로젝트 설명</p>
        <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm">
            기술 태그
        </span>
    </div>
</div>
```

## 📊 성능 최적화

- ✅ Tailwind CSS CDN으로 빌드 단계 제거
- ✅ Vanilla JavaScript (프레임워크 없음)
- ✅ 이모지로 이미지 로드 최소화
- ✅ Intersection Observer로 효율적인 스크롤 감시
- ✅ 번들링/최소화 없이도 빠른 로드

## 🌐 배포 가이드

### GitHub Pages
```bash
# 1. GitHub에 저장소 생성 (username.github.io)
# 2. 파일 푸시
# 3. GitHub Settings → Pages → 배포 완료

# URL: https://username.github.io
```

### Netlify (권장)
```bash
# 1. Netlify 가입 (github.com 연동)
# 2. "Add new site" → GitHub 저장소 선택
# 3. 자동 배포 설정

# 이점: 자동 배포, 커스텀 도메인, CDN
```

### Vercel
```bash
# 1. Vercel 가입
# 2. GitHub 저장소 임포트
# 3. 배포 완료

# URL: https://portfolio-username.vercel.app
```

## ✅ 체크리스트

개인정보 수정 후 배포 전 확인사항:

- [ ] 이름 및 제목 수정
- [ ] 경력 정보 입력
- [ ] 기술 스택 업데이트
- [ ] 프로젝트 4개 이상 추가
- [ ] 이메일 및 전화번호 수정
- [ ] SNS 링크 업데이트
- [ ] 모바일에서 테스트
- [ ] 모든 링크 확인
- [ ] Google Analytics 추가 (선택)
- [ ] 배포

## 🔗 유용한 리소스

- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Can I Use](https://caniuse.com/) - 브라우저 호환성
- [Google Fonts](https://fonts.google.com/) - 폰트
- [Heroicons](https://heroicons.com/) - 아이콘

## 🐛 문제 해결

### 스타일이 적용되지 않음
- Tailwind CSS CDN이 로드되었는지 확인
- 브라우저 캐시 삭제 (Ctrl+Shift+Delete)
- 개발자 도구에서 네트워크 탭 확인

### 자바스크립트가 작동하지 않음
- 콘솔 오류 확인 (F12 → Console)
- 파일 경로 확인 (`js/main.js` vs `./js/main.js`)
- 브라우저 호환성 확인

### 모바일에서 메뉴가 안 보임
- 모바일 메뉴 요소가 `hidden` 클래스 있는지 확인
- `md:` 클래스 적용 확인

## 📈 다음 단계

- [ ] 이미지 최적화 및 로컬 호스팅
- [ ] 다크모드 토글 버튼 추가
- [ ] 연락 폼 기능
- [ ] PDF 다운로드 기능
- [ ] 블로그 섹션 추가
- [ ] 국제화 (한영문 전환)

## 📄 라이센스

개인 포트폴리오 - 자유롭게 수정 및 배포 가능

---

**Made with ❤️ using HTML, CSS, JavaScript & Tailwind CSS**

Questions? Issues? 언제든지 수정하세요! 🚀
