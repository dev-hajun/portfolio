# 정하준 포트폴리오

React + TypeScript + Vite로 구성한 프런트엔드 전용 포트폴리오입니다. 백엔드, SQLite, 관리자 페이지, 로그인 및 API 서버 없이 동작합니다. Paperlogy와 Google Material 아이콘을 사용하며 PC·태블릿·모바일 화면을 지원합니다.

## 개발과 빌드

Node.js 22.13 이상을 사용합니다. Node.js는 개발·빌드·테스트에만 필요합니다.

```sh
npm ci
npm run dev
```

개발 주소는 터미널에 표시됩니다. 기본 주소는 http://127.0.0.1:5173 입니다.

```sh
npm run build
npm run preview
```

`dist/`가 정적 배포 결과입니다. `preview`는 빌드 결과 확인용입니다.

## 정적 배포

`npm run build` 후 **dist 안의 파일과 폴더**를 정적 웹 호스팅에 업로드합니다. ZIP 배포에서는 압축 최상위에 `index.html`과 `assets/`가 오도록 만듭니다. API 포트, DB, 환경변수와 서버 시작 스크립트는 필요하지 않습니다.

직접 `/projects/con` 같은 상세 주소를 열거나 새로고침할 수 있도록 호스팅에서 SPA fallback을 설정해야 합니다. 파일이 없는 경로에는 `index.html`을 반환하도록 설정합니다. Nginx 예시:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

`/admin`과 기존 관리자 경로는 일반 404 화면을 표시합니다. 이전 Node 서버의 종료와 실제 호스팅 변경은 배포 환경에서 별도로 처리합니다.

## 콘텐츠 수정

공개 데이터는 `content/portfolio.json`에 있습니다. JSON을 수정하고 다시 빌드·배포합니다. SQLite를 읽거나 API로 요청하지 않습니다. 로컬 DB에 있던 프로젝트·기록과 비교했으며, 기존 JSON의 날짜 구분 표기를 유지했습니다. 2026년 10월 29일 `https://hajun.dev`의 공개 콘텐츠를 받아 정적 스냅샷으로 반영했습니다. 교육 9건, 수상 9건, 자격증 6건, 대외활동 3건, 프로젝트 6건, 기타활동 5건과 홈 최근 항목 선택을 포함합니다. 이후 배포 사이트의 변경은 자동 동기화하지 않으며 이 JSON에서 관리합니다.

| 수정 대상                                        | 위치                                                                         |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| 프로젝트, 교육, 수상, 자격증, 대외활동, 기타활동 | `content/portfolio.json`                                                     |
| 이름, 소개, 메뉴, 개인 링크                      | `src/config/site.ts`                                                         |
| 페이지별 하단 CTA                                | `src/config/pageCtas.ts`                                                     |
| 프로필 사진                                      | `public/assets/profile.jpg`                                                  |
| 색상과 간격                                      | `src/styles/tokens.css`                                                      |
| 목록당 항목 수                                   | `src/data/portfolio.ts`에서 `createPortfolioData(content, 6)`의 두 번째 인수 |

프로젝트의 `featuredOrder`를 1, 2, 3으로 설정하면 홈·소개·푸터에 해당 순서로 표시됩니다. `null`이면 전체 목록에만 표시됩니다.

교육현황·수상이력·자격증은 `period`의 첫 날짜를 기준으로 최신순으로 정렬합니다. 교육의 종료일은 정렬에 영향을 주지 않습니다. 날짜가 없거나 유효하지 않으면 마지막에 표시됩니다. 대외활동·기타활동은 `sortOrder`를 사용합니다.

홈의 최근 기록은 기본적으로 각 분류의 첫 기록입니다. 직접 지정하거나 숨기려면 JSON 최상위에 아래 설정을 추가합니다. ID를 지정하면 해당 기록, `null`이면 숨김, 설정을 생략하면 첫 기록을 사용합니다.

```json
{
  "home": {
    "recent": {
      "education": "education-1",
      "awards": null,
      "activities": "activities-1"
    }
  }
}
```

프로젝트 상세 주소는 `/projects/{slug}`, 교육은 `/education/{id}`, 자격증은 `/certifications/{id}`, 기타활동은 `/other-activities/{slug}`입니다. 교육·자격증에 `image`와 `content`를 입력하면 증빙 이미지와 상세 설명이 표시됩니다. 이미지는 `public/assets/`에 추가하고 `/assets/파일명.png`로 지정합니다. 프로젝트 이미지는 16:9, 교육·자격증은 A4 세로 비율로 표시하며 확대·원본 보기를 지원합니다.

## 구조

```text
content/portfolio.json      공개 콘텐츠
src/
  main.tsx                 React와 BrowserRouter 실행
  App.tsx                  라우트 연결
  app/                     페이지 경로와 공통 데이터
  data/                    정적 데이터 조회·검색·정렬·페이지네이션
  types/portfolio.ts       공개 콘텐츠 타입
  config/                  소개·메뉴·푸터·CTA 설정
  pages/                   공개 목록과 상세 페이지
  components/              공통 레이아웃·콘텐츠·UI
  hooks/                   화면 상태·메뉴·모션·복사 기능
  styles/                  반응형 레이아웃과 모션
public/                    로컬 이미지·아이콘·Paperlogy
```

검색어·페이지·필터는 URL에 보관하고 브라우저에서 처리합니다. 모션은 운영체제의 애니메이션 감소 설정을 따릅니다. Instagram과 X는 개인 계정으로 연결하며 Discord는 `dev.hajun`을 복사합니다. 모바일 소개에서는 교육 안내를 숨기고 프로필과 소개 문구를 표시합니다.

## 검증

```sh
npm run build
npm run format:check
```

## 에셋

- Paperlogy: `public/fonts/OFL-license.txt`
- Google Material 아이콘: `public/assets/Material-Icons-LICENSE.txt`
- 프로필·프로젝트 이미지는 기존 포트폴리오의 로컬 에셋입니다.
- 공유 제목·설명·이미지와 favicon, 네이버 사이트 인증 메타 태그는 `index.html`에서 관리합니다. 실제 도메인을 변경하면 공유 URL도 함께 수정합니다.
