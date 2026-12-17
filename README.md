# 톤핏 (ToneFit) - AI 퍼스널 컬러 패션 웹앱

얼굴 사진을 올리면 AI가 퍼스널 컬러(봄 웜 / 여름 쿨 / 가을 웜 / 겨울 쿨)를 분석하고,
어울리는 색, 메이크업 제품, 헤어 컬러, 코디, **오늘 날씨에 맞는 옷차림**까지 추천해 주는 웹 서비스입니다.

- 사용 기술: HTML, CSS, JavaScript, Google Teachable Machine, TensorFlow.js, Open-Meteo API

## 1. 서비스 기획

**문제**
퍼스널 컬러 진단은 보통 유료 컨설팅(수만 원)을 받아야 하고, 결과를 받아도
"그래서 오늘 무엇을 입고, 무엇을 사야 하지?"까지는 스스로 찾아야 합니다.

**해결**
사진 한 장으로 진단하고, 결과를 바로 행동으로 연결합니다.
진단 > 어울리는 색 > 실제 제품과 코디 > 오늘 날씨에 맞는 옷 > 쇼핑리스트 저장

**대상**
퍼스널 컬러를 모르는 대학생, 화장품이나 옷을 살 때 색 선택이 어려운 사람

## 2. 주요 기능

| 기능 | 설명 |

| AI 퍼스널 컬러 분석 | 사진 업로드(또는 끌어다 놓기) 후 4개 계절의 확률 표시 |
| 결과 3페이지 | 컬러 / 메이크업·헤어 / 코디·쇼핑 (화살표로 이동) |
| 메이크업 추천 | 계절별 립·블러셔 실제 제품(롬앤)과 색상 이름, 제품 사진, 상품 링크 |
| 헤어 컬러 | 색과 머리카락 질감을 canvas로 직접 그려서 표시 |
| 오늘의 날씨 코디 | 날씨 API로 기온을 가져와 내 계절 색에 맞는 옷 추천 |
| 코디 상세 보기 | 코디 사진을 누르면 창이 열리고, 아이템을 쇼핑리스트에 담기 |
| 찜 | 마음에 드는 코디 저장 |
| 쇼핑리스트 | 추천 아이템 담기 + 직접 입력, 완료 체크, 삭제 |
| 진단 기록 | 최근 20개 결과 저장, 누르면 다시 보기 |
| 결과 카드 | 결과를 이미지(PNG)로 만들어 저장 |

## 3. AI 활용

- **도구**: Google Teachable Machine (이미지 프로젝트)
- **클래스**: 봄 웜, 여름 쿨, 가을 웜, 겨울 쿨 (4개)
- **데이터**: Roboflow Universe의 personal color 데이터셋을 내려받아,
  제공된 라벨 파일을 기준으로 4개 클래스 폴더로 분류했습니다.
- **웹앱 연동**: TensorFlow.js와 `@teachablemachine/image` 라이브러리로 모델(model.json)을 불러와
  업로드한 사진을 `model.predict()`로 분석하고, 4개 클래스의 확률을 결과 화면에 사용합니다.
- **AI 결과의 활용**: 가장 높은 계절에 따라 색 팔레트, 메이크업, 코디, 날씨 옷차림,
  화면 전체 색상 테마가 바뀝니다. 진단 결과는 `localStorage`에 기록됩니다.

## 4. 수업에서 배운 JavaScript 활용

| 기술 | 사용한 곳 |
| DOM 조작 | 결과 화면, 팔레트, 제품 카드, 날씨 카드 표시 (`innerHTML`, `textContent`, `classList`) |
| 요소 생성/삭제 | 쇼핑리스트 항목, 코디 카드, 기록 목록 추가/삭제, 모달 |
| 이벤트 처리 | 클릭, 파일 선택, 끌어다 놓기(drag & drop), 폼 제출, 키보드(Esc), 스크롤 |
| localStorage | 찜, 쇼핑리스트, 진단 기록, 선택한 도시 저장 후 새로고침해도 복원 |
| API 연동 | Open-Meteo 날씨 API를 `fetch`와 `async/await`로 호출 (오류 처리, 시간 제한, 다시 시도) |

**사용한 API**: [Open-Meteo](https://open-meteo.com/) (API 키 없이 사용 가능, 비상업 목적)
`https://api.open-meteo.com/v1/forecast` 에서 현재 기온, 체감 기온, 날씨 코드,
오늘 최저/최고 기온, 강수 확률을 가져옵니다.

## 5. 파일 구성

```
index.html   화면 구조
style.css    디자인
script.js    기능 (첫 줄 MODEL_URL에 Teachable Machine 모델 링크)
README.md    설명
```

## 6. 실행 방법

1. `script.js` 첫 줄의 `MODEL_URL`에 Teachable Machine 모델 링크를 넣습니다.
2. `index.html`을 열거나 GitHub Pages 주소로 접속합니다.
3. 얼굴 사진을 올리면 자동으로 분석됩니다.


- 데이터셋: Roboflow Universe, personal color (CC BY 4.0). 학습용으로만 사용했으며 저장소에는 포함하지 않았습니다.
- 제품 사진: rom&nd (sukoshi.com), 코디 사진: Unsplash, Pexels, Pinterest
- 날씨: Open-Meteo
