# GitHub 및 Vercel 업로드 가이드

## A. GitHub 웹사이트에서 업로드

1. 이 프로젝트 ZIP을 다운로드하고 압축을 풉니다.
2. GitHub 저장소 `yunsuujang/Yunsu`를 엽니다.
3. 빈 저장소 화면에서 **uploading an existing file**을 누릅니다.
4. 압축을 푼 `yunsu-portfolio` 폴더 안의 모든 파일과 폴더를 업로드 영역으로 드래그합니다.
   - 바깥쪽 `yunsu-portfolio` 폴더 자체가 아니라, 그 안의 `app`, `components`, `data`, `public`, `package.json` 등을 올립니다.
5. Commit message에 `Add initial portfolio website`를 입력합니다.
6. **Commit changes**를 누릅니다.

## B. Vercel에서 배포

1. Vercel의 **New Project** 화면으로 돌아갑니다.
2. GitHub 저장소 목록을 새로고침합니다.
3. `Yunsu` 저장소에서 **Import**를 누릅니다.
4. 설정은 다음과 같이 둡니다.
   - Framework Preset: `Next.js` 자동 감지
   - Root Directory: `./`
   - Build Command: 기본값
   - Output Directory: 기본값
5. **Deploy**를 누릅니다.

## C. 첫 배포 직후 수정

Vercel이 제공한 실제 주소를 복사한 뒤 `data/site.ts`의 아래 값을 교체합니다.

```ts
siteUrl: "https://실제-주소.vercel.app",
```

수정 내용을 GitHub에 저장하면 Vercel이 자동으로 다시 배포합니다.

## D. 가장 먼저 수정할 파일

- `data/site.ts`: 소개, 이메일, LinkedIn, 교육, 경력, 기술
- `data/projects.ts`: 프로젝트 설명, 수치, 도구, 결과
- `app/globals.css`: 색상과 전체 디자인
- `public/*.svg`: 프로젝트 대표 이미지

더 자세한 내용은 `CUSTOMIZE_ME.md`를 확인합니다.
