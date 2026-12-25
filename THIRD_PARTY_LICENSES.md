# 쓴 공개 소스

| 이름 | 쓰는 곳 | 라이선스 |
|---|---|---|
| GTCRN (Rong Xiaobin, 2024) | 더 센 잡음 줄이기 모델 `gtcrn.wasm` | MIT |
| @sapphi-red/web-noise-suppressor 0.4.2, gtcrn-wasm (翠 / green, 2022) | `gtcrn.wasm` 묶음. 고치지 않고 씀 | MIT |
| PFFFT (Julien Pommier, UCAR FFTPACK) | `gtcrn.wasm` 안의 푸리에 변환 | BSD 계열(FFTPACK) |
| @breezystack/lamejs 1.2.7 (LAME의 자바스크립트판) | MP3 저장. 고치지 않고 따로 떨어진 파일 `assets/lamejs-*.js`로 불러옴 | LGPL-3.0 |
| fflate 0.8.2 (Arjun Barrett) | ZIP 묶기 | MIT |
| 페이퍼로지(Paperlogy) | 글꼴. 눈누 배포본을 CDN에서 받음 | SIL OFL 1.1 |

- 잡음 줄이기, 소리 크기 재기, 상한 부품은 송쌤과학 비디오랩(옛 모아컷)의 코드를 커밋 `791db9f`에서 복사했습니다.
- lamejs 소스: https://github.com/shijinyu/lamejs , LAME: https://lame.sourceforge.io/ . LGPL-3.0 전문: `licenses/LGPL-3.0.txt`(이 글이 가리키는 GPL-3.0은 `licenses/GPL-3.0.txt`). 이 파일을 같은 이름의 다른 판으로 바꿔 넣을 수 있습니다.

## MIT License (GTCRN · web-noise-suppressor · fflate)

Copyright (c) 2024 Rong Xiaobin
Copyright (c) 2022 翠 / green
Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
