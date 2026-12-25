# 송쌤과학 레코드랩

마이크로 내 목소리를 녹음하고, 잡음을 줄여 영상에 알맞은 소리로 저장하는 웹 도구입니다.
녹음과 다듬기는 모두 브라우저 안에서 하고, 서버로 보내지 않습니다.

열기: https://songsamscience.github.io/record-lab/

## 할 수 있는 것
- **녹음**: 마이크 고르기, 소리 막대와 dB, 3초 세기, 잠깐 멈춤과 이어 녹음, 한 번에 30분까지. 브라우저의 자동 소리 조절과 잡음 제거를 끄고 손실 없이 담습니다.
- **다듬기**: 그대로 / 깨끗하게 / 또렷하게 가운데 하나를 고릅니다. 세부 조절에서 잡음 줄이기 세기, 낮은 소리, 쇳소리, 고르게, 말 사이 조용하게, 크기 맞추기, 앞뒤 자르기를 따로 바꿀 수 있습니다.
- **비교**: 원본과 다듬은 소리를 같은 크기로 번갈아 듣습니다.
- **고치기**: 파형에서 고른 곳만 다시 녹음하거나 잘라 냅니다. 원본은 지워지지 않습니다.
- **대본 보며 읽기**, **문장마다 나눠 저장**, **원본도 함께 저장**.
- **저장**: WAV(48 kHz, 16-bit)와 MP3(192 kbps).
- **보내기**: 비디오랩(소리 줄에 넣기)과 사운드랩(열기).

## 개발
```
npm install
npm run dev      # http://127.0.0.1:9080
npm test         # 소리 엔진 단위 시험
npm run build    # dist/
node tests/e2e/basic.mjs   # 크롬 가짜 마이크로 녹음부터 저장까지
```
시험 소리는 `python3 tools/make-test-media.py`로 만듭니다(맥). 시험은 가짜 마이크만 씁니다.

## 짜임
| 파일 | 하는 일 |
|---|---|
| `src/engine/track.worker.ts` | 마이크 트랙을 바로 읽기(크롬, 엣지) |
| `public/rl-capture.js` | 마이크 소리를 받는 AudioWorklet(그 밖의 브라우저) |
| `src/engine/mic.ts` | 마이크 열기와 닫기, 자동 조절이 꺼졌는지 확인 |
| `src/store.ts` | 녹음 보관(IndexedDB), 구간 목록 |
| `src/engine/chain.ts` | 다듬기 순서와 세 단계 값 |
| `src/engine/strong.ts` | 더 센 잡음 줄이기 |
| `src/engine/render.worker.ts` | 다듬기와 파일 만들기 |
| `src/host.ts` | 설치판 연결 지점 |

쓴 공개 소스는 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)에 적었습니다.
