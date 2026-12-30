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

## 그림 (`tools/sky`, `tools/textures`)

| 파일 | 결과 |
| --- | --- |
| `sky/clouds.py` | 시간대별 구름 파노라마 `public/sky/*.webp` |
| `textures/bake.py` | 흙·풀·바위·아스팔트·콘크리트와 요철 |
| `textures/plants.py` | 잎과 꽃, 풀, 나무껍질 (잎 사진 일부는 [ez-tree](https://github.com/dgreenheck/ez-tree)) |
| `textures/water.py` | 잔물결 |
| `textures/facades.mjs` | 아파트·빌라·상가·공장 외벽과 한글 간판 (Playwright 필요) |
