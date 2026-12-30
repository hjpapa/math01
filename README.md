# CHUNGJU DRIVE · 충주 드라이브

위성영상과 실측 지형으로 되살린 **진짜 충주**를 브라우저에서 달리는 드라이브 게임입니다.
충주호, 탄금호, 수안보, 서충주 네 코스를 봄·여름·가을·겨울, 아침·낮·노을·밤의 풍경으로 달리며
명소 16곳을 만나고, 사진을 찍어 충주를 알릴 수 있습니다.

바로 달리기 → https://hjpapa.github.io/math01/

## 코스

| 코스 | 길이 | 만나는 곳 |
| --- | --- | --- |
| 충주호 | 21.9 km | 충주댐 벚꽃길, 충주댐, 종댕이길, 마즈막재, 충주 시가지, 사과 과수원 |
| 탄금호 | 20.4 km | 조정경기장, 중앙탑, 무지개길, 탄금대, 조정지댐, 충주 고구려비 |
| 수안보 | 10.4 km | 수안보온천, 물탕공원 족욕길, 수안보 벚꽃길 |
| 서충주 | 6.3 km | 서충주도서관, 서충주신도시 |

예전의 양식화된 6 km "테마 순환"도 코스 선택 화면에 그대로 있습니다.

## 조작

| 동작 | 키보드 | 터치 | 게임패드 |
| --- | --- | --- | --- |
| 가속 / 제동·후진 / 조향 | ↑ ↓ ← → 또는 W S A D | 화면 버튼 | RT / LT / 왼쪽 스틱 |
| 앞차 추월 | 느린 차 뒤에서 ← 를 톡 | 왼쪽 버튼을 톡 | 왼쪽 스틱 |
| 경적 (앞차가 비켜 줍니다) | H | | |
| 시점 바꾸기 (따라가기 · 높은 곳 · 보닛) | C | 🔄 | |
| 자동 투어 (차가 스스로 달리고 카메라가 연출) | T | 핸들 버튼 | |
| 사진 모드 | P | 카메라 버튼 | |
| 명소 둘러보기 | F | 명소 카드 | |
| 차선 복귀 · 일시정지 | R · Esc | | |

왕복 2차로에서도 중앙선을 넘어 추월할 수 있습니다. 앞이 트여 추월하기 좋은 구간은 중앙선이 점선이고, 마주 오는 차가
있으면 화면 아래에 거리가 나옵니다. 앞차는 오른쪽으로 비켜 주고, 마주 오는 차는 상향등과 경적으로 알리며 속도를 줄입니다.
이 규칙은 모두 `src/game/flow.ts`에 있습니다.

## 충주 홍보에 쓰기

- **자동 투어**: 차가 스스로 달리며 명소를 차례로 소개하고, 한 코스를 다 보여 주면 다음 코스로 넘어갑니다.
  주소 끝에 `?tour=1`을 붙이면 메뉴 없이 바로 시작하므로 행사장 화면이나 키오스크에 띄워 두기 좋습니다.
  환경 설정에서 "명소 이야기를 음성으로 듣기"를 켜면 한국어로 읽어 줍니다.
- **풍경 링크**: 일시정지 → "이 풍경 링크 복사". 받은 사람도 같은 곳, 같은 계절에서 출발합니다. 직접 만들 수도 있습니다.
  `?place=dam&season=autumn&time=sunset` 처럼 아래 값을 조합하세요.

  | 이름 | 값 |
  | --- | --- |
  | `course` | lake · river · spa · west |
  | `place` | cherry-road · dam · jongdaengi · pass · orchard · rowing · pagoda · rainbow · tangeumdae · reregulation · goguryeo · suanbo · footbath · suanbo-cherry · west-library · new-town |
  | `season` | spring · summer · autumn · winter |
  | `time` | morning · day · sunset · night |
  | `weather` | clear · fog · rain · snow |

- **사진 모드**: 필름 6종, 비율 5종(인스타그램·쇼츠 비율 포함), 문구를 넣은 엽서 저장과 공유.
- **음악**: 가야금, 장구, 북, 꽹과리, 징에 드럼과 베이스를 얹은 네 곡이 코스마다 다르게 흐르고, 속도와 추월, 터널, 명소에
  맞춰 악기가 더해지고 빠집니다. 외부 음원 없이 모두 코드(`src/audio`)로 연주합니다.
- **명소 도감과 도장**: 지나간 명소에 도장이 찍히고, 16곳을 모두 만나면 완주 인증서를 저장할 수 있습니다.

명소 설명은 `src/game/places.ts` 한 파일에 모여 있습니다. 문구를 고치거나 명소를 추가하면 카드, 도감, 미니맵,
자동 투어에 모두 반영됩니다. 명소 사진은 `public/places/<id>.webp` 입니다.

## 개발

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build`는 배포용 파일을 `docs/`에 만들고, `npm run check`는 타입을 검사합니다.

공개 사이트는 `gh-pages` 브랜치에서 나갑니다. `docs/`를 커밋한 뒤 아래 두 명령을 차례로 실행하면
`docs/`의 내용이 `gh-pages`에 새 커밋으로 올라가고 1분쯤 뒤 사이트가 바뀝니다.

```bash
git fetch origin gh-pages
```

```bash
git push origin $(git commit-tree HEAD:docs -p origin/gh-pages -m "Publish Chungju Drive"):refs/heads/gh-pages
```

개발 서버의 `/dev.html?course=lake&at=1200&season=autumn&time=sunset`은 메뉴 없이 풍경만 띄우는 점검용 화면입니다.

| 폴더 | 내용 |
| --- | --- |
| `src/engine` | 하늘과 빛, 그림자, HDR 후처리, 품질 단계 |
| `src/world` | 지형, 숲, 물, 도로, 건물, 랜드마크, 날씨, 배와 사람 |
| `src/vehicles` | 차체 모델과 재질, 교통 차량 |
| `src/game` | 주행, 교통, 코스, 명소, 자동 투어 카메라 |
| `src/ui` | 메뉴, 계기판, 차고, 도감, 사진 모드, 인증서 |
| `src/audio` | 엔진·노면·새소리·풀벌레·경적, 상황에 반응하는 국악 퓨전 음악 (모두 코드로 합성) |
| `src/classic` | 이전 버전의 테마 순환 코스 |
| `tools` | 지도·위성영상·텍스처를 만드는 스크립트 ([설명](tools/README.md)) |

### 품질 단계

환경 설정의 "그래픽 품질"은 기본이 자동입니다. 기기에 맞는 단계를 고르고, 화면이 느려지면 해상도를 먼저 낮춥니다.
WebGL 2가 필요하며 그래픽 카드가 없는 환경에서는 매우 느립니다.

## 자료와 라이선스

도로·물길·건물은 © OpenStreetMap 기여자와 Overture Maps(ODbL), 지형은 Copernicus DEM, 계절 색은 Sentinel-2,
토지 피복은 ESA WorldCover 자료로 만들었습니다. 자세한 출처와 명소 설명의 참고 자료는
[`public/licenses.txt`](public/licenses.txt)에 있습니다.

건물 외관과 간판, 도로 폭 등은 게임용으로 다시 그린 것이며 실제 길 안내에 쓸 수 없습니다.
이 게임은 충주시의 공식 콘텐츠가 아닙니다.
