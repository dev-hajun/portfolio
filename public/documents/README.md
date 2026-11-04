# PDF 문서 등록

아래 파일명을 그대로 사용하거나 `content/award.json`(상장), `content/certification.json`(합격증명서)의 `pdf` 경로를 수정하세요. 파일을 추가한 뒤 다시 빌드하면 ‘증빙 보기’ 버튼 하나가 표시됩니다. PDF 미리보기와 다운로드는 모달 안에서 제공합니다. 등록 전에는 버튼을 숨기며, 가짜 증명서는 포함하지 않습니다.

## 수료증·활동 증빙

`education/codeit-sprint-full-stack-16-test.pdf`는 코드잇 스프린트 Full-stack 16기에 연결한 A4 2페이지 기능 테스트용 문서입니다. 실제 수료증이 아닙니다. 한글 표시, 모달 페이지 이동과 다운로드를 확인할 수 있습니다. 실제 문서를 등록할 때는 `content/education.json`의 해당 항목 `pdf` 경로를 교체하고 이 테스트 PDF를 삭제하세요.

- `education/` — 교육 수료증·합격증명서 (`content/education.json`)
- `activities/` — 대외활동 증명서 (`content/activity.json`)
- `other-activities/` — 기타활동 증빙 (`content/other-activity.json`)

실제 PDF를 넣고 해당 JSON 항목의 `pdf`를 웹 경로로 지정합니다. 파일명은 자유롭게 정할 수 있으며, `.pdf`와 `.PDF` 확장자를 지원합니다.

```json
{
  "pdf": "/documents/education/apple-training.pdf"
}
```

위 예시에서는 `public/documents/education/apple-training.pdf`를 추가하면 됩니다. 빈 문자열이면 버튼을 숨깁니다. 변경한 뒤 다시 빌드·배포해야 적용됩니다. ‘증빙 보기’ 버튼으로 여는 모달에서 페이지를 이동하며 문서를 보고 원본 PDF를 다운로드할 수 있습니다.

## 수상이력

- `awards/2025-12-06-hacking-mail-excellence.pdf` — 해킹 메일 아이디어 경진대회 고등부 우수상
- `awards/2024-08-17-ict-information-silver.pdf` — 정보처리전문가 은상
- `awards/2024-02-08-school-information-citation.pdf` — 정보과학 부문 표창장
- `awards/2024-02-03-gifted-academic-excellence.pdf` — 영재교육원 학업 우수상
- `awards/2023-08-12-c-algorithm-encouragement.pdf` — C언어 알고리즘 마스터 장려상
- `awards/2023-08-09-ict-information-bronze.pdf` — 정보처리전문가 동상
- `awards/mobility-cart-excellence.pdf` — 교통약자 실내 자율주행 이동카트 최우수상
- `awards/mobility-cart-grand-prize.pdf` — 교통약자 실내 자율주행 이동카트 대상
- `awards/2022-08-24-junior-coding-encouragement.pdf` — 주니어코딩마스터 장려상

## 자격증

- `certifications/aice-basic.pdf` — AICE Basic (준비중)
- `certifications/pcce.pdf` — PCCE
- `certifications/itq-internet.pdf` — ITQ 인터넷 A등급
- `certifications/itq-hangul.pdf` — ITQ 아래한글 A등급
- `certifications/itq-excel.pdf` — ITQ 한글엑셀 A등급
- `certifications/itq-powerpoint.pdf` — ITQ 한글파워포인트 A등급

## 이번에 연결한 교육 증빙

- `education/2026-09-22-kosme-smart-manufacturing.pdf` — 중소벤처기업진흥공단 연수
- `education/2025-12-06-daegu-security-gifted-completion.pdf` — 대구대학교 정보보호영재교육원
- `education/2026-08-03-cyber-guardians-completion.pdf` — 사이버 가디언즈 보안캠프

바탕화면 상장 폴더의 17개 문서를 대조해 날짜·부문이 확인된 10개만 연결했습니다. 보류한 7개와 대조 근거는 프로젝트 루트의 `document-import-review.md`에 정리했습니다. 보류 문서에 맞추어 JSON의 날짜나 수상 내용을 변경하지 않았습니다.
