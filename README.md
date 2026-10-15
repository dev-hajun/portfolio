# 정하준 포트폴리오

Figma의 White · Cobalt 시안을 React + TypeScript로 구현한 로컬 앱입니다. Paperlogy, Google Material 아이콘, 공통 헤더·푸터, PC·태블릿·모바일 레이아웃을 사용합니다.

## 실행

Node.js 22.13 이상이 필요합니다. Node 22의 내장 SQLite API를 사용합니다.

```sh
npm install
npm run dev
```

- 화면: http://127.0.0.1:5173
- API: http://127.0.0.1:3001/api
- 첫 실행 시 `content/portfolio.json`으로 `data/portfolio.sqlite`를 생성합니다.
- 서버 재시작은 SQLite의 기존 데이터를 덮어쓰지 않습니다.
- `.env.example`을 참고해 `.env`에서 포트, 호스트, DB 경로를 변경할 수 있습니다.

빌드한 앱과 API를 한 서버에서 실행하려면 개발 서버를 종료한 뒤:

```sh
npm run build
npm start
```

이때 http://127.0.0.1:3001 에서 앱과 API가 함께 제공됩니다. 외부 접근이 필요하면 실행 환경의 `HOST`를 설정합니다. 배포 및 도메인 연결은 진행하지 않았습니다. `npm run preview`는 프런트엔드 빌드 확인용이며 API 서버가 별도로 실행되어 있어야 합니다.

## 모듈 구조

```text
src/
  main.tsx               React 실행 · BrowserRouter
  App.tsx                라우트 구성 연결
  app/routes.tsx         페이지 경로 · lazy loading
  app/PortfolioProvider.tsx 홈·소개·푸터의 대표 프로젝트 데이터 공유
  config/site.ts         이름 · 소개 문구 · 메뉴 · 푸터 · 화면 문구
  config/pageCtas.ts     페이지별 푸터 위 CTA 문구 · 버튼 링크
  admin/AdminPage.tsx    관리자 화면 조합
  admin/useAdminManager.ts 관리자 세션 · 데이터 · CRUD 상태
  admin/Admin*.tsx       관리자 헤더 · 메뉴 · 목록
  admin/EntityEditor.tsx 공통 콘텐츠 편집 폼
  admin/FormField.tsx    필드 종류별 입력
  admin/form-values.ts  폼 초기값 · 저장 데이터 변환
  admin/useImageUpload.ts 이미지 업로드 상태
  admin/                로그인 · 홈 구성 · 삭제 확인 · API · 설정
  components/layout/     Header · Footer · SiteLayout · ErrorBoundary
  components/portfolio/  기록 행 · 프로젝트 카드 · 프로필 · 상세 섹션
  components/ui/         버튼 · 검색 · 페이지네이션 · 비동기 상태
  pages/                 홈 · 소개 · 기록 · 프로젝트 · 기타활동
  hooks/                 데이터 요청/취소/재시도 · URL 검색 상태
  lib/api.ts             API 접근
  styles/tokens.css      색상 · 간격 · 글꼴 · 반경
  styles/home.css        홈페이지 전용 스타일
  styles/about.css       소개 페이지 전용 스타일
  styles/                기본 스타일 · 레이아웃 · 공통 컴포넌트
shared/types.ts          프런트엔드/API 콘텐츠 타입
server/
  config.ts              서버 환경 설정
  database.ts            SQLite 연결
  schema.ts              테이블 · 인덱스 정의
  seed-content.ts        초기 콘텐츠 검증 · DB 반영
  repository.ts          조회 · 검색 · 필터 · 페이지네이션
  row-mappers.ts         DB 행 → API 타입 변환
  public-router.ts       공개 조회 API
  error-handler.ts       공통 HTTP 오류 응답
  admin-uploads.ts       이미지 검증 · 파일 저장
  app.ts                 라우터 · 미들웨어 · 정적 파일 조합
  index.ts               서버 진입점
  seed.ts                명시적인 콘텐츠 업데이트
  admin-*.ts             관리자 인증 · 검증 · CRUD · 접속 환경 설정
content/portfolio.json   초기 콘텐츠 및 업데이트 입력
public/assets/          Figma 원본 이미지 · SVG
public/fonts/           로컬 Paperlogy
```

메뉴 순서: 소개 → 교육현황 → 프로젝트 → 수상이력 → 자격증 → 대외활동 → 기타활동.
홈은 HAJUN 로고로 접근합니다. 독립 연락 페이지 없이 푸터의 기존 Instagram 링크를 사용합니다.
교육·수상·자격증·대외활동의 반복 분류 라벨은 표시하지 않습니다.

## 콘텐츠 수정

| 수정 대상                               | 위치                                                                |
| --------------------------------------- | ------------------------------------------------------------------- |
| 이름, 소개, 메뉴, 푸터 링크             | `src/config/site.ts`                                                |
| 페이지별 하단 CTA 문구, 버튼, 연결 경로 | `src/config/pageCtas.ts`                                            |
| 프로필 사진                             | `public/assets/profile.jpg` 교체 또는 `site.profileImage` 경로 변경 |
| 색상, 여백, 모서리 반경                 | `src/styles/tokens.css`                                             |
| 프로젝트/교육/수상/활동                 | SQLite 또는 `content/portfolio.json`                                |
| 페이지당 항목 수                        | `server/config.ts`의 `pageSize`                                     |
| 별도 API 주소                           | `VITE_API_BASE_URL` (해당 API의 교차 출처 설정 필요)                |

`content/portfolio.json`을 수정한 뒤 아래 명령으로 SQLite에 반영합니다.

```sh
npm run db:seed
```

이 명령은 같은 slug/id의 항목을 업데이트하고 새 항목은 추가합니다. JSON에 없는 기존 SQLite 항목을 삭제하지 않습니다. 삭제가 필요하면 DB에서 해당 항목을 삭제합니다. 명시적인 시드 업데이트는 동일 ID의 DB 수정값을 덮어쓰므로 업데이트 전 DB를 백업하세요.

프로젝트 예시 스키마:

```json
{
  "slug": "project-slug",
  "title": "프로젝트명",
  "summary": "한 줄 설명",
  "role": "R&R",
  "image": "/assets/project.png",
  "featuredOrder": null,
  "period": "진행 기간",
  "stack": ["React", "TypeScript"],
  "description": "상세 설명",
  "responsibilities": "담당 역할과 기여"
}
```

`featuredOrder`가 있는 항목 중 앞의 3개를 홈·소개·푸터에 함께 표시합니다. `null`은 전체 프로젝트 목록에서만 표시합니다. 프로젝트 목록은 기본 페이지당 6개, 검색어는 URL의 `q`, 페이지는 `page`로 관리합니다. 상세 URL은 `/projects/{slug}`입니다.

교육/수상/자격증/대외활동은 `records` 배열에서 `kind`를 `education`, `awards`, `certifications`, `activities` 중 선택합니다. 각 항목은 `id, kind, period, title, description, sortOrder` 필드를 가집니다.

기타활동은 `otherActivities` 배열에 아래 구조로 추가합니다.

```json
{
  "slug": "activity-slug",
  "title": "활동명",
  "summary": "한 줄 설명",
  "period": "활동 기간",
  "category": "학습·스터디",
  "role": "담당 역할",
  "content": "활동 내용",
  "outcomes": "배운 점과 결과",
  "sortOrder": 0
}
```

기타활동은 검색, 유형 필터, 페이지네이션과 `/other-activities/{slug}` 상세 조회를 지원합니다. 공개 API는 조회 전용이며, 수정 API는 관리자 로그인과 CSRF 인증을 요구합니다.

## 관리자

`npm run admin:setup`으로 서버 전용 `.env`에 관리자 설정을 생성합니다. 기존 설정은 유지하고, 비밀번호는 무작위로 생성하며 터미널에 출력하지 않습니다.

- `ADMIN_PATH`: 관리자 접속 경로. 기본값 `/admin`, 변경 후 서버를 재시작합니다.
- `ADMIN_USERNAME`, `ADMIN_PASSWORD`: 로그인 정보. 비밀번호는 8자 이상으로 설정합니다.
- `ADMIN_SESSION_HOURS`: 로그인 유지 시간. 기본 8시간입니다.
- `ADMIN_COOKIE_SECURE`: HTTPS 운영 환경에서는 `true`로 설정합니다. 프록시는 원래 Host 헤더를 전달해야 합니다.
- `UPLOADS_PATH`: 이미지 저장 경로. 기본 `data/uploads`입니다.

개발 주소는 `http://127.0.0.1:5173` 뒤에 `ADMIN_PATH` 값을 붙입니다. 공개 메뉴에는 관리자 링크를 표시하지 않습니다. 관리자는 홈의 주요 프로젝트 3개 선택·순서, 최근 교육·활동·수상 선택·숨김, 전체 분류의 추가·수정·삭제와 프로젝트 이미지 업로드를 지원합니다.

환경변수를 변경한 후에는 서버를 재시작합니다. 다른 컴퓨터나 배포 환경에서도 `admin:setup`을 실행하거나 해당 환경의 `.env`에 접속 정보를 설정합니다.

PNG/JPG/WebP 이미지는 최대 4MB까지 업로드할 수 있습니다. 저장하면 SQLite에 바로 반영되며, 이미 열어둔 공개 페이지는 새로고침해 확인합니다. 관리자에서 수정한 데이터를 유지하려면 배포 시 `data/`를 영구 저장하고, DB와 업로드 이미지를 함께 백업합니다.

`.env`, SQLite, 업로드 파일은 Git에서 제외됩니다. 관리자 설정에는 `VITE_` 접두사를 붙이지 않습니다. 로그인은 HttpOnly/SameSite 쿠키와 서버 세션을 사용하며 비밀번호를 브라우저 저장소에 보관하지 않습니다. 로그아웃·만료·로그인 정보 변경 시 세션이 무효화됩니다.

## 현재 데이터

- 확인된 프로젝트 CON, CCK IDE, CCK Docker 3개를 입력했습니다. 약 20개의 나머지 프로젝트는 임의로 만들지 않았습니다.
- 교육 6개, 수상 6개, 대외활동 4개는 Figma 원본의 기간·문구를 유지했습니다. 수상/대외활동에는 같은 기간이 반복되고 2024 행사와 2026 기간이 함께 쓰이는 원본 값이 있어 실제 공개 전 확인이 필요합니다.
- 실제 자격증·기타활동 자료가 없으므로 빈 상태를 표시합니다. Figma의 입력용 필드 카드는 실제 이력으로 저장하지 않았습니다.
- 실제 프로필 사진이 없어 시안의 원형 슬롯을 유지했습니다.
- 프로젝트 진행 기간이 제공되지 않은 항목은 ‘—’로 표시합니다.

## 검증

```sh
npm test
npm run build
```

SQLite/API 테스트는 검색과 SQL 바인딩, 23개 프로젝트 페이지네이션, 기타활동 필터·상세, 데이터 재시작 보존, 시드 롤백, 404/잘못된 쿼리를 확인합니다. 테스트는 임시/메모리 DB를 사용하며 실제 콘텐츠 DB를 수정하지 않습니다.

관리자 테스트는 인증·세션 만료·CSRF·로그인 시도 제한, 전체 분류 CRUD, 주요 프로젝트·최근 현황 변경, 이미지 형식과 업로드를 확인합니다. 관리자 화면도 1440/1024/390/320px에서 점검했습니다.

브라우저에서 1440/1024/390/320px의 9개 경로(36개 조합)를 확인했고 가로 넘침이 없었습니다. 모바일 메뉴/ESC, 검색/빈 상태, 상세 이동, 페이지 이동과 검색 시 첫 페이지 복귀, 오류 재시도도 확인했습니다.

## 에셋과 참고

- Figma: https://www.figma.com/design/CxN3X6UpzjFAQz05rcr95y
- 프로젝트 이미지와 SVG는 해당 Figma 시안의 원본을 로컬로 저장했습니다. 임시 Figma 다운로드 URL은 런타임에서 사용하지 않습니다.
- Google Material 아이콘: Apache-2.0. 기존 시안의 공식 SVG를 재사용합니다.
- Paperlogy: 사용자 환경에 설치된 폰트를 로컬 에셋으로 사용합니다. 참고: https://github.com/Freesentation/Paperlogy
- SQLite: https://nodejs.org/download/release/latest-jod/docs/api/sqlite.html
- Vite: https://vite.dev/guide/

## 코드 포맷

HTML, TypeScript, TSX, CSS, JSON은 Prettier로 정리합니다. 들여쓰기 2칸, 코드 문자열은 작은따옴표, 줄 길이는 100자를 기준으로 합니다. 환경변수·DB·업로드·외부 에셋·빌드 결과는 포맷 대상에서 제외합니다.

```sh
npm run format        # 전체 소스 정리
npm run format:check  # 저장된 포맷 검사
npm run build         # 타입 검사 · 프로덕션 빌드
npm test              # API · 인증 · CRUD · DB 회귀 테스트
```

페이지는 화면 조합에 집중하고, 데이터 요청과 상태는 훅, 입력 정의는 설정, 변환은 별도 함수로 관리합니다. 서버는 앱 조합, 공개/관리자 라우터, 인증, 입력 검증, 저장소, DB 스키마를 나눕니다.

## 검색 · 링크 공유 정보

`index.html`의 `<head>`에서 제목, 설명, 작성자, 키워드, Open Graph와 Twitter/X 카드 정보를 관리합니다. React 실행 전에 읽을 수 있도록 정적 HTML에 포함했습니다.

- 기본 공유 주소: `https://hajun.dev/`
- 공유 이미지: `public/assets/og-portfolio.png` (1200 × 630, Paperlogy)
- 이미지 편집 원본: `public/assets/og-portfolio.svg`
- 도메인을 변경하면 `og:url`, `og:image`, `twitter:image`의 절대 URL도 함께 변경합니다.

공유 이미지는 기본 포트폴리오 카드로 모든 경로에서 사용합니다. 공개 서비스에 새 빌드와 이미지를 배포하면 공유 서비스에서 접근할 수 있습니다.

## 화면 전환 · 스크롤 모션

공통 헤더는 상단에 고정되며 스크롤 중에도 메뉴에 접근할 수 있습니다. 공개 페이지는 경로가 바뀔 때 짧게 페이드인하고, 데이터 대기는 텍스트 대신 스켈레톤으로 표시합니다.

`src/hooks/useScrollReveal.ts`는 `data-reveal` 요소가 화면에 들어오면 한 번만 표시합니다. `crew-console.com`과 같은 블러 8px, 세로 이동 20px, 0.99 배율에서 시작하고 `data-reveal-order`로 48ms 간격을 줍니다. API 응답 뒤 추가된 목록도 관찰하며, 키보드로 초점을 받은 요소는 즉시 표시합니다.

모션 스타일과 속도는 `src/styles/motion.css`에서 조정합니다. 운영체제의 애니메이션 감소 설정이 켜져 있거나 IntersectionObserver를 사용할 수 없으면 콘텐츠를 숨기지 않습니다.
