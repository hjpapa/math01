# 데이터와 그림을 만드는 스크립트

게임을 고치기만 할 때는 필요 없습니다. 지도 자료를 새로 받거나 텍스처를 다시 그릴 때 씁니다.
받은 원본은 `tools/cache`에 쌓이며 저장소에는 넣지 않습니다.

## 준비

```bash
python3 -m venv .venv
```

```bash
.venv/bin/pip install -r tools/world/requirements.txt numba
```

## 월드 (`tools/world`)

| 파일 | 하는 일 | 결과 |
| --- | --- | --- |
| `fetch.py` | Overture 지도, Sentinel-2, Copernicus DEM, ESA WorldCover 내려받기 | `tools/cache` |
| `build.py [코스]` | 코스 주변 12 km의 지형·물·숲·건물·도로를 한 파일로 압축 | `public/world/<코스>/` |
| `overview.py` | 메뉴와 미니맵에 쓰는 가벼운 코스 지도 | `src/data/courses.json` |
| `corridor.py` | 도로 주변의 토지 용도와 단순화한 필지 경계 | `src/data/land` |
| `districts.py`, `survey.mjs` | 상가와 건물 대조, 간판 선별, 단지 표기와 조경 후보 | `src/data/districts` |
| `features.py` | 벡터 타일을 읽어 EPSG:5186 좌표로 바꾸는 공용 함수 | |
| `routes/*.json` | 달리는 길의 중심선, 도로 등급, 다리·터널 구간, 정류장 | |

```bash
.venv/bin/python tools/world/fetch.py
```

```bash
.venv/bin/python tools/world/build.py
```

좌표는 코스마다 정한 원점에서 동쪽(x)과 남쪽(z)으로 잰 미터입니다. 도로 경사는 지형을 따르되 도로 설계 기준을 넘지 않게
땅을 깎거나 돋웁니다. 군사 시설 등 보안 구역은 `build.py`에서 농경지로 덮어 데이터에 남기지 않습니다.

### `base.bin` 형식

zlib으로 압축되어 있습니다. 풀면 `CJ02` 네 글자, 머리말 길이(uint32), JSON 머리말, 이진 구역이 차례로 옵니다.
읽는 코드는 `src/world/pack.ts`입니다. 게임의 환경 설정에서 같은 내용을 JSON으로 받을 수 있습니다.

### 상가와 토지 자료 갱신

게임에는 가공한 JSON만 포함됩니다. 원본은 [자료 출처](../public/licenses.txt)의 버전과 일치해야 합니다.
`npm ci`로 웹 의존성을 설치한 뒤 저장소 루트에서 작업합니다.

1. Gorani의 [충주 자료](https://github.com/969flash/gorani-data/releases/download/kr/43130_site.db.xz)를 풀어 `tools/cache/43130_site.db`로 둡니다. 사용한 DB의 SHA-256은 `1eb8dd05d69fa675a0c7120a4d3bf03adafff31baaa5162e1c456c40196a9bbc`입니다.
2. 소상공인시장진흥공단 충북 상가 자료(2026년 6월, UTF-8 CSV)와 충주시 단지 정보(2026년 12월, JSON)를 각각 `tools/cache/shops.csv`, `tools/cache/apt.json`에 둡니다.
3. 다음 순서로 생성합니다. `districts.py`는 토지 도형을 읽어 보도와 진입로를 피해 조경 후보를 정합니다.

```bash
.venv/bin/python tools/world/corridor.py tools/cache/43130_site.db
.venv/bin/python tools/world/districts.py tools/cache/shops.csv tools/cache/apt.json tools/cache/43130_site.db
npm test
```

- `survey.mjs`가 게임과 동일한 디코더로 CJ02 건물과 도로를 읽습니다. `base.bin`을 교체하면 건물 순서와 수동 보정 대상을 다시 확인하세요. `districts.py`의 건물 개수 검사와 `district.ts`의 중심점 대조가 잘못된 지도에 덧씌우는 일을 막습니다.
- EPSG:5186으로 바꾼 상가 주소점을 가까운 건물과 대조하고, 접한 도로와 외벽 길이에 맞춰 상호를 고릅니다. `frontage.x/z`는 주소점입니다. 건물 중심, 점포 출입문과 차이가 있을 수 있습니다. `inferred`는 주소와 부지에서 추정한 건물입니다.
- `land`의 도형 좌표 한 단위는 0.5 m입니다. 농경지 형태와 평지 여부를 남기며 필지 번호와 가격은 저장하지 않습니다. `districts`의 좌표와 길이는 m, 각도는 라디안입니다.
- `npm test`가 실제 자료의 간판 메시, 시설 위치, 부지 모서리와 도로 사이 여유 공간을 확인합니다. 테스트 후에도 새로 추가한 지점의 각도와 간판을 `dev.html?stage=1&course=west&at=120&car=lx3` 등으로 점검하세요.

### 서충주 원앙길

`routes/west.json`에는 기업도시로에서 원앙길을 거쳐 원앙4길로 나가는 구간의 중심선이 들어 있습니다. 코스의 5,480~6,140 m에서 표준노드링크의 두 진행 방향 사이와 도로 필지 중앙을 따라가도록 5 m 간격으로 점을 놓고 회전부를 완화했습니다. 국토교통부 표준노드링크의 2025-05-12 자료에서 아래 링크의 차로 수와 제한속도(30 km/h)를 확인했습니다.

| 구간 | 편도 차로 수 | 대조한 링크 ID |
| --- | --- | --- |
| 원앙길 진입부 | 2 | 2720321400, 2720321401, 2720322100 |
| 상가 앞 | 1 | 2720321500, 2720321501, 2720321600, 2720322000, 2720321901, 2720321900 |
| 원앙4길 | 2 | 2720316100, 2720317800 |

차로별 폭과 경사, 옆길의 끝, 제한속도 표지 위치는 게임용 추정치입니다. `src/world/side-streets.ts`는 분기점에서 갈라지는 10개 길의 포장면과 횡단보도, 지형 절개에 같은 높이를 적용합니다. `wonang-parking.ts`는 원앙길 15 맞은편 주차 필지의 오각형을 따라 경사면 하나에 주차선과 차량을 배치합니다.

`wonang.py`의 `BLOCKS`는 중앙탑면 도로명주소와 상호 접두어를 짝지어 충북 CSV에서 점포를 찾습니다. 표기에서 `/` 뒤는 간판용 약칭입니다. 층이 있는 점포의 `tenants` 항목은 네 번째 값이 1입니다. 층 정보가 없으면 화면에 그릴 층만 추정하고 주변 지도에는 층수를 적지 않습니다. `finish`는 재질 구분이고 `outlines`는 보도와 이웃 필지로 넘어간 윤곽의 보정값입니다.

`TOWERS`는 이수타워 등 9곳의 건물명을 같은 주소의 상가정보 ‘건물명’ 열과 대조합니다. 표기가 여러 개이면 가장 많이 쓰인 이름을 사용했습니다. 이름이 일치하지 않으면 새 자료의 주소와 건물명을 검토할 수 있도록 생성을 중단합니다. 건물 이름표의 크기와 배치 위치는 추정입니다.

서충주 자료만 다시 생성하려면 앞의 `districts.py` 명령에 `--course west`를 추가하세요. `npm test`는 차로의 폭이 급변하는지, 도로와 건물이 겹치는지, 상호와 층수가 맞는지 검사합니다. `?course=west&at=5661`에서 출발하면 상가와 주차장이 함께 보입니다.

## 그림 (`tools/sky`, `tools/textures`)

| 파일 | 결과 |
| --- | --- |
| `sky/clouds.py` | 시간대별 구름 파노라마 `public/sky/*.webp` |
| `textures/bake.py` | 흙·풀·바위·아스팔트·콘크리트와 요철 |
| `textures/plants.py` | 잎과 꽃, 풀, 나무껍질 (잎 사진 일부는 [ez-tree](https://github.com/dgreenheck/ez-tree)) |
| `textures/water.py` | 잔물결 |
| `textures/facades.mjs` | 아파트·빌라·상가·공장 외벽과 한글 간판 (Playwright 필요) |
