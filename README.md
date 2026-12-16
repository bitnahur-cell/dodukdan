# 도둑단 출석부 (뱀피르 · 다미르3)

클랜 컨텐츠를 마친 뒤 체크하는 주간 출석부 웹페이지입니다. GitHub Pages로 무료로 올릴 수 있습니다.

- 주간 달력: 수~화, 매일 게헨나 13·17·21시, 클랜 컨텐츠, 2주마다 셔플(쟁탈전)
- 출석 체크: 요일별 게헨나(13·21시)와 클랜 컨텐츠 체크
- 게헨나 보스: 요일·보스·시간대별 체크
- 주간 현황: 출석률, 카톡 공유용 요약 복사
- 멤버 관리: 닉네임 추가/삭제

## 파일

| 파일 | 설명 |
|---|---|
| `index.html` | 웹페이지 전체 (이 파일 하나로 동작) |
| `Code.gs` | 클랜원끼리 데이터를 공유하기 위한 Google Apps Script 저장소 |
| `.nojekyll` | GitHub Pages의 Jekyll 빌드를 끄는 빈 파일 |

## 1. 공유 저장소 만들기 (Google Apps Script)

GitHub Pages는 정적 파일만 올릴 수 있어서, 체크 데이터는 구글 시트에 저장합니다.
이 단계를 건너뛰면 각자 자기 브라우저에만 저장되어 서로 보이지 않습니다.

1. 구글 시트 「도둑단 출석부」를 엽니다.
2. 메뉴 **확장 프로그램 > Apps Script**를 누릅니다.
3. 기본 코드를 지우고 `Code.gs` 내용을 붙여넣은 뒤 저장합니다.
4. 오른쪽 위 **배포 > 새 배포**를 누르고, 유형을 **웹 앱**으로 고릅니다.
5. **실행 계정: 나**, **액세스 권한: 모든 사용자**로 설정하고 배포합니다. (처음 한 번 권한 승인이 필요합니다.)
6. 나오는 **웹 앱 URL**(`https://script.google.com/macros/s/.../exec`)을 복사합니다.
7. `index.html`에서 아래 줄을 찾아 따옴표 안에 URL을 넣습니다.

```js
const CONFIG={SCRIPT_URL:''};
```

데이터는 시트에 「웹데이터」 탭으로 자동 생성됩니다. 코드를 고쳐 다시 배포할 때는 **배포 관리 > 수정 > 새 버전**으로 하면 URL이 바뀌지 않습니다.

## 2. GitHub Pages에 올리기

1. GitHub에서 **New repository**로 새 리포지토리를 만듭니다. (예: `dodukdan-attendance`) 무료 계정은 **Public**이어야 Pages를 쓸 수 있습니다.
2. **Add file > Upload files**로 `index.html`, `.nojekyll`, `README.md`를 올리고 커밋합니다. (`Code.gs`는 올리지 않아도 됩니다.)
3. **Settings > Pages**에서 Source를 **Deploy from a branch**, 브랜치 `main`, 폴더 `/ (root)`로 저장합니다.
4. 몇 분 뒤(최대 10분) `https://<GitHub아이디>.github.io/dodukdan-attendance/` 주소로 열립니다. 이 링크를 카톡방에 공유하면 됩니다.

## 주의

- Public 리포지토리와 Pages 사이트는 누구나 볼 수 있습니다. 링크를 아는 사람은 누구나 체크·멤버 수정이 가능하니 링크는 클랜 안에서만 공유하세요.
- 개인정보(실명, 연락처 등)는 넣지 마세요. 닉네임만 사용합니다.
- 셔플(쟁탈전) 주간 기준일은 `index.html`의 `SHUFFLE_BASE`(2026-12-23)입니다. 일정이 바뀌면 이 날짜만 고치면 됩니다.

## 명령어로 올리기 (git)

이 폴더는 이미 git 저장소로 초기화되어 있습니다. GitHub에서 빈 리포지토리를 만든 뒤 아래를 실행하세요.

```bash
cd dodukdan-attendance
git remote add origin https://github.com/<GitHub아이디>/dodukdan-attendance.git
git push -u origin main
```
