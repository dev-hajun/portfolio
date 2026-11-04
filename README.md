# 정하준 포트폴리오

Next.js App Router + React + TypeScript로 구성한 프런트엔드 전용 포트폴리오입니다. 백엔드, SQLite, 관리자 페이지, 로그인 및 API 서버 없이 동작합니다. Paperlogy와 Google Material 아이콘을 사용하며 PC·태블릿·모바일 화면을 지원합니다.

## 개발과 빌드

Node.js 22.13 이상을 사용합니다. Node.js는 개발·빌드와 로컬 미리보기에만 필요합니다.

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

`npm run build` 후 **dist 안의 파일과 폴더**를 정적 웹 호스팅에 업로드합니다. ZIP 배포에서는 압축 최상위에 `index.html`, `_next/`, `assets/`와 각 페이지 폴더가 오도록 만듭니다. API 포트, DB, 환경변수와 서버 시작 스크립트는 필요하지 않습니다.

각 경로는 빌드 시 HTML로 생성됩니다. `/projects/con/` 같은 상세 주소도 직접 열거나 새로고침할 수 있습니다. SPA fallback은 사용하지 않고 없는 경로는 404를 반환합니다. Nginx 예시:

```nginx
error_page 404 /404.html;

location / {
  try_files $uri $uri/ =404;
}
```

`/admin`과 기존 관리자 경로는 일반 404 화면을 표시합니다. 이전 Node 서버의 종료와 실제 호스팅 변경은 배포 환경에서 별도로 처리합니다.

## 콘텐츠 수정

첫 화면(`/`)은 소개 페이지입니다. 헤더에는 교육현황부터 기타활동까지 표시하며, 로고와 홈으로 돌아가기 링크는 `/`로 이동합니다. 기존 `/about` 주소에서도 같은 소개 화면을 볼 수 있습니다.

소개는 인적사항, 다루는 기술, 한눈에 보기 순서로 구성합니다. 인적사항의 이름·영문 이름·출생연도·이메일·개명 전 이름은 `src/config/site.ts`에서 수정하며 빈 값은 표시하지 않습니다. 한눈에 보기의 분류별 링크는 유지합니다.

공개 데이터는 `content/` 폴더의 분류별 JSON 파일에 있습니다. JSON을 수정하고 다시 빌드·배포합니다. SQLite를 읽거나 API로 요청하지 않습니다. 로컬 DB에 있던 프로젝트·기록과 비교했으며, 기존 JSON의 날짜 구분 표기를 유지했습니다. 2026년 10월 29일 `https://hajun.dev`의 공개 콘텐츠를 받아 정적 스냅샷으로 반영했습니다. 교육 9건, 수상 9건, 자격증 6건, 대외활동 3건, 프로젝트 6건, 기타활동 5건과 홈 최근 항목 선택을 포함합니다. 이후 배포 사이트의 변경은 자동 동기화하지 않으며 각 분류의 JSON에서 관리합니다.

| 수정 대상                                        | 위치                                                                         |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| 프로젝트, 교육, 수상, 자격증, 대외활동, 기타활동 | `content/`의 분류별 JSON (아래 표 참고)                                      |
| 이름, 소개, 메뉴, 개인 링크                      | `src/config/site.ts`                                                         |
| 페이지별 하단 CTA                                | `src/config/pageCtas.ts`                                                     |
| 프로필 사진                                      | `public/assets/profile.jpg`                                                  |
| 폰트·색상·간격·모서리                            | `src/styles/tokens.css`                                                      |
| 목록당 항목 수                                   | `src/data/portfolio.ts`에서 `createPortfolioData(content, 6)`의 두 번째 인수 |

`src/styles/tokens.css`의 `:root`에서 공통 글꼴·굵기·글자 크기·줄간격·자간·색상·여백·모서리·포커스 윤곽선·그림자를 관리합니다. 모바일의 헤더 높이와 좌우 여백은 같은 파일의 미디어 쿼리에서 조정합니다. Paperlogy 파일을 등록하는 `@font-face`는 `base.css`에 유지하며, 화면별 배치는 각 CSS 파일에서 관리합니다.

프로젝트의 `featuredOrder`를 1, 2, 3으로 설정하면 홈·소개·푸터에 해당 순서로 표시됩니다. `null`이면 전체 목록에만 표시됩니다.

교육현황·수상이력·자격증은 `period`의 첫 날짜를 기준으로 최신순으로 정렬합니다. 교육의 종료일은 정렬에 영향을 주지 않습니다. 날짜가 없거나 유효하지 않으면 마지막에 표시됩니다. 대외활동·기타활동은 `sortOrder`를 사용합니다.

홈의 최근 기록은 기본적으로 각 분류의 첫 기록입니다. 직접 지정하거나 숨기려면 `content/home.json`의 `recent` 설정을 수정합니다. ID를 지정하면 해당 기록, `null`이면 숨김, 설정을 생략하면 첫 기록을 사용합니다.

```json
{
  "recent": {
    "education": "education-1",
    "awards": null,
    "activities": "activities-1"
  }
}
```

프로젝트 상세 주소는 `/projects/{slug}`, 교육은 `/education/{id}`, 대외활동은 `/activities/{id}`, 기타활동은 `/other-activities/{slug}`입니다. 자격증은 별도 상세페이지 없이 목록의 ‘증빙 보기’ 버튼으로 모달을 열어 문서를 미리 보거나 다운로드합니다. 기존 `/certifications/{id}/` 주소도 정적으로 생성하며 자격증 목록으로 이동합니다.

### JSON 파일 분류

각 파일에는 해당 분류의 항목 배열(`[{...}, {...}]`)을 직접 저장합니다. 항목별 `kind`는 필요하지 않습니다. `src/data/portfolio.ts`에서 파일을 불러와 공통 조회 코드에 연결합니다.

| 메뉴     | 파일                          |
| -------- | ----------------------------- |
| 교육현황 | `content/education.json`      |
| 프로젝트 | `content/project.json`        |
| 수상이력 | `content/award.json`          |
| 자격증   | `content/certification.json`  |
| 대외활동 | `content/activity.json`       |
| 기타활동 | `content/other-activity.json` |

홈의 최근 항목 선택은 `content/home.json`의 `recent` 객체에서 관리합니다.

### 상세 내용과 공식 안내

교육·대외활동은 `period`, `content`, `organizations`, `officialLink`, `retrospective`를 사용합니다. `organizations`의 `host`는 주최, `organizer`는 주관, `sponsors`는 후원, `supporters`는 지원 기관입니다. 각 값은 문자열 배열이며 확인되지 않은 역할은 빈 배열로 두면 화면에서 숨깁니다. 지원 기관을 후원 기관으로 간주하지 않습니다.

`officialLink`는 `{ "label": "교육·프로그램 안내", "url": "https://accelerator.postech.ac.kr/" }` 형태로 공식 공고나 기관 안내에 연결합니다. 기관 역할은 KISIA 공식 사업 설명, 해당 교육원·교육청의 안내 등 확인 가능한 자료를 기준으로 입력했습니다. 연도별 공고에서 확인되지 않은 기관 역할과 후원 정보는 임의로 추가하지 않았습니다.

개인 회고는 페이지 본문에 표시하지 않고 Notion 링크로 연결합니다. 각 항목의 `retrospective.url`에 공개 Notion URL을 입력하면 ‘개인 회고’ 버튼이 표시되고 새 탭에서 열립니다. URL이 빈 문자열, 공백 또는 `null`이거나 없으면 버튼을 숨깁니다. 기존 `retrospective.content`는 보관만 하며 화면에 출력하지 않습니다. 별도 회고 페이지도 생성하지 않습니다.

```json
{
  "retrospective": {
    "url": ""
  }
}
```

문자열이 `""`, 공백뿐인 문자열, `null`이거나 값이 없는 경우 해당 내용·라벨·섹션을 표시하지 않습니다. 주최·주관·후원·기술 스택의 빈 배열과 빈 항목도 숨깁니다. 빈 값 대신 ‘미기재’, ‘—’, ‘준비 중’ 같은 대체 문구는 넣지 않습니다. 공식 안내 버튼은 URL과 라벨이 모두 있어야 표시하며, 증빙 버튼은 실제 PDF 파일이 있을 때만 표시합니다. `featuredOrder`의 `0`처럼 숫자 설정은 빈 문자열과 구분합니다.

프로젝트 상단은 담당 역할을 요약합니다. ‘기여 내용’은 `content/project.json`의 `contributions` 배열로 관리합니다. 각 그룹의 `title`은 큰 제목, `description`은 선택 설명입니다. `items`에는 작은 제목과 설명, 연결할 자료를 추가합니다. 그룹이나 항목에 설명이 없어도 제목은 표시됩니다.

```json
{
  "contributions": [
    {
      "title": "프런트엔드 개발",
      "description": "",
      "items": [
        {
          "title": "화면 구현",
          "description": "",
          "link": {
            "title": "커밋 보기",
            "url": ""
          }
        }
      ]
    }
  ]
}
```

작은 항목 오른쪽에는 검은 윤곽선 링크 버튼을 표시합니다. 버튼 왼쪽에는 `link.title`, 오른쪽에는 URL로 판별한 서비스 로고가 들어갑니다. GitHub 저장소·PR·커밋 URL은 GitHub, Figma 디자인·프로토타입 URL은 Figma, `notion.so`·`notion.site`·`notion.com` 및 해당 하위 도메인은 Notion 로고를 사용합니다. 아이콘을 선택하는 JSON 필드는 필요 없습니다. 버튼 제목을 생략하면 서비스 이름을 사용하며, URL이 비어 있거나 유효하지 않으면 버튼을 숨깁니다. 그 외의 HTTP(S) URL은 일반 외부 링크 아이콘을 사용합니다. 실제 저장소·커밋 주소는 임의로 채우지 않았습니다.

GitHub는 푸터와 같은 로컬 공식 SVG를 사용합니다. Figma·Notion은 각 서비스 공식 사이트의 아이콘 URL에서 불러오며, 불러오지 못하면 일반 외부 링크 아이콘을 표시합니다. GitHub·Figma·Notion 주소 판별은 브라우저에서 처리하며 저장소나 커밋 API를 요청하지 않습니다.

기존 `responsibilities`와 `githubUrl`은 사용하지 않습니다. 항목을 추가하려면 `items`에 객체를 추가합니다.

이미지는 원래 비율을 유지하며 화면 높이에 맞춰 크기를 줄이고 중앙 정렬합니다. 고정 16:9 프레임, 레터박스, 확대 버튼·이미지 팝업은 사용하지 않습니다.

### 상장·자격증·수료증 PDF

- 상장 폴더: `public/documents/awards/`
- 합격증명서 폴더: `public/documents/certifications/`
- 수료증·교육 증빙 폴더: `public/documents/education/`
- 대외활동 증빙 폴더: `public/documents/activities/`
- 기타활동 증빙 폴더: `public/documents/other-activities/`
- 항목별 파일명 안내: `public/documents/README.md`

각 기록의 `pdf` 경로와 같은 이름으로 파일을 추가하고 다시 빌드하면 ‘증빙 보기’ 버튼 하나가 표시됩니다. PDF 미리보기와 다운로드는 해당 버튼으로 여는 모달 안에서 제공합니다. 예를 들어 `public/documents/education/apple-training.pdf`를 추가한 뒤 해당 교육 항목의 `pdf`를 `/documents/education/apple-training.pdf`로 설정합니다. 파일이 없는 항목은 버튼을 숨기며 존재하지 않는 문서를 요청하지 않습니다.

교육·수상·자격증·대외활동 목록과 교육·대외활동·기타활동 상세에서 문서를 열 수 있습니다. 목록의 상세 이동 링크와 증빙 보기 버튼은 별도로 동작합니다. 홈의 간단한 최근 이력에는 증빙 보기 버튼을 표시하지 않습니다. PDF.js는 증빙 보기를 누를 때만 불러오며, 브라우저에서 A4 세로·가로 문서를 원래 비율로 렌더링합니다. 여러 페이지 이동, 모달 안의 다운로드, ESC·닫기 버튼·배경 클릭 닫기와 모바일 화면을 지원합니다. 파일 확장자는 `.pdf`, `.PDF` 모두 사용할 수 있습니다.

`npm run dev`와 `npm run build`는 `scripts/prepare-static-assets.mjs`로 PDF.js 워커·한글 문자표·기본 폰트·스캔 이미지 디코더를 `public/pdfjs/`에 준비합니다. 이 폴더는 자동 생성되므로 Git에서 제외되며 `dist/`에는 포함됩니다. 서버나 외부 CDN은 필요하지 않습니다. 실제 PDF 목록도 `src/data/document-files.json`에 자동 생성하며 파일이 없는 증빙 버튼은 숨깁니다. 이 목록은 Git에서 제외합니다.

## 구조

```text
content/                   분류별 공개 콘텐츠 JSON과 홈 설정
src/
  app/                     Next.js 경로·메타데이터·루트 레이아웃
  data/                    정적 데이터 조회·검색·정렬·페이지네이션
  types/portfolio.ts       공개 콘텐츠 타입
  config/                  소개·메뉴·푸터·CTA 설정
  views/                   공개 목록과 상세 화면
  components/              공통 레이아웃·콘텐츠·UI
  hooks/                   화면 상태·메뉴·모션·복사 기능
  styles/                  반응형 레이아웃과 모션
public/                    로컬 이미지·아이콘·Paperlogy
```

검색어·페이지·필터는 URL에 보관하고 브라우저에서 처리합니다. 모션은 운영체제의 애니메이션 감소 설정을 따릅니다. GitHub는 `hajwin110118`, Instagram과 X는 개인 계정으로 연결하며 Discord는 `dev.hajun`을 복사합니다. 모바일 소개에서는 교육 안내를 숨기고 프로필과 소개 문구를 표시합니다.

## 검증

```sh
npm run build
npm run typecheck
npm run format:check
```

## 에셋

- Paperlogy: `public/fonts/OFL-license.txt`
- Google Material 아이콘: `public/assets/Material-Icons-LICENSE.txt`
- 소개 기술 로고: 각 공식 사이트의 원본을 `public/assets/technologies/`에 저장했습니다. 출처와 Git 로고 저작자 표시는 같은 폴더의 `NOTICE.txt`에 있습니다. 공식 로고가 없는 보안 분야명은 텍스트로 표시합니다.
- PDF 미리보기: Mozilla [PDF.js](https://mozilla.github.io/pdf.js/), Apache-2.0. 로컬 지원 파일의 라이선스는 빌드 시 `public/pdfjs/LICENSE`와 하위 폴더에 함께 복사합니다.
- 프로필·프로젝트 이미지는 기존 포트폴리오의 로컬 에셋입니다.
- 공유 제목·설명·이미지는 `src/lib/metadata.ts`, favicon·네이버 사이트 인증·실제 도메인은 `src/app/layout.tsx`에서 관리합니다. 각 목록과 상세 경로에도 고유 제목·설명·canonical을 생성합니다.
- 푸터 GitHub 아이콘: GitHub Octicons의 공식 mark-github, MIT. 출처와 라이선스는 `public/assets/GitHub-Octicons-LICENSE.txt`에 있습니다.
