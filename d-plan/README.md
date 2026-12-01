# VISIT 메인 리뉴얼 D안 — 쇼룸

밝은 갤러리형 쇼룸을 옆으로 걸어가며 보는 홈페이지 시안입니다. 홈페이지의 7개 섹션이 부스 7개로 이어져 있습니다.

## 여는 방법

빌드 없이 `index.html` 하나로 동작합니다. 폴더를 정적 서버로 띄워서 엽니다.

```
python3 -m http.server 8768 --directory visit-renewal-d
# http://localhost:8768/
```

- `?s=1` ~ `?s=7` : 해당 부스에서 시작 (예: `?s=4` 는 Tech)
- `?accent=RRGGBB` : 포인트 색 바꿔 보기 (예: `?accent=0057FF`)

## 조작

- 이동: 좌우 화살표 버튼, 하단 전시 안내도, 키보드 ←/→, 마우스 휠(한 번에 한 부스), 홀을 옆으로 드래그, 모바일에서는 좌우 스와이프
- 빨간 점 라벨을 누르면 전시물 설명 카드가 열립니다. Esc 또는 × 로 닫습니다.
- 960px 이하에서는 홀이 위, 본문이 아래로 쌓이고 헤더는 로고와 전체 메뉴 버튼만 남습니다.

## 구성

| 부스 | 전시물 | 사용한 이미지 |
| --- | --- | --- |
| 01 Lobby | 로고 벽면, 360 파노라마 액자, 좌대 위 360 구 | `logo.png`, `camping.jpg`, `gym.jpg` |
| 02 Business | 지도 액자(직접 그린 SVG), 360 공간 뷰 액자, 좌대 위 블록 모형 | `roundpic_7.jpg` |
| 03 Service | 선반 위 라운드픽 앱 화면, 국가 명판 3개 | `roundpic_1.png`, `roundpic_6_1.png`, `roundpic_6_2.png` |
| 04 Tech | 특허 액자 28개(CSS로 그림), 태그 기술 액자, 좌대 | `adtag.jpg` |
| 05 Growth | 수치 4개 벽면 레터링, 상승 화살표 1개 | 없음 |
| 06 News | 포스터 액자 3개 | `news_69.jpg`, `news_68.jpg` (세 번째 기사는 원본 썸네일이 없어 글자 포스터) |
| 07 Contact | 메일 주소 레터링, 오피스 명판 3개, 안내 데스크 | `logo.png` |

문구, 수치, 뉴스, 주소는 C안(`visit-renewal-c`)과 같은 내용입니다.

## 알아둘 점

- 디자인 시안입니다. 링크는 연결되어 있지 않습니다.
- 폰트(Pretendard, Poppins)는 CDN에서 불러옵니다. 오프라인에서는 시스템 글꼴로 보입니다.
- 3D는 CSS transform 만 사용합니다. 외부 JS 라이브러리는 없습니다.
- 모바일에서는 전시물 라벨이 빨간 점으로만 보입니다(글자는 스크린리더용으로 남아 있음).

## 모바일 버전

- `mobile.html`: PC에서는 폰 틀(390×844) 안에 시안을 보여주고, 폰에서는 화면 전체로 엽니다.
- 공개 주소: https://seungjujang-visit.github.io/visit-renewal-3d/d-plan/mobile.html
