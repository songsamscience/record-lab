/* 송쌤과학 레코드랩 — 마이크 소리를 손대지 않고 받아 오는 AudioWorklet.
 * 0.05초(2400 표본)마다 모노 Float32 한 덩어리를 본 화면으로 보낸다. 녹음 중이 아닐 때도 보낸다(소리 막대 · 방 소리).
 * 한 틀도 빠지지 않았는지 currentFrame 으로 지켜보고, 빠진 틀 수(gaps)를 함께 알린다.
 */
class RLCapture extends AudioWorkletProcessor {
  constructor() {
    super()
    this.N = 2400
    this.buf = new Float32Array(this.N)
    this.n = 0
    this.pk = 0
    this.rec = false
    this.seq = 0
    this.frames = 0
    this.gaps = 0
    this.next = -1
    // 0 = 두 채널 섞기, 1 = 왼쪽만, 2 = 오른쪽만 (한쪽에만 마이크가 꽂힌 장치는 섞으면 반으로 작아진다)
    this.mode = 0
    this.eL = 0
    this.eR = 0
    this.port.onmessage = (e) => {
      const c = e.data && e.data.cmd
      if (c === 'start' || c === 'resume') {
        this.flush(false)
        if (c === 'start') {
          this.seq = 0
          this.frames = 0
          this.gaps = 0
          const hi = Math.max(this.eL, this.eR)
          this.mode = hi > 1e-9 && this.eR < this.eL * 1e-3 ? 1 : hi > 1e-9 && this.eL < this.eR * 1e-3 ? 2 : 0
        }
        this.next = -1
        this.rec = true
        this.port.postMessage({ t: 'state', rec: true, mode: this.mode, at: this.frames })
      } else if (c === 'stop' || c === 'pause') {
        this.flush(true)
        this.rec = false
        this.port.postMessage({ t: 'state', rec: false, final: c === 'stop', frames: this.frames, gaps: this.gaps })
      }
    }
  }
  flush(final) {
    if (this.n > 0) {
      const out = this.buf.slice(0, this.n)
      if (this.rec) this.frames += out.length
      this.port.postMessage({ t: 'pcm', rec: this.rec, seq: this.rec ? this.seq++ : -1, pcm: out, pk: this.pk, final: !!final }, [out.buffer])
      this.n = 0
      this.pk = 0
    }
  }
  process(inputs) {
    const inp = inputs[0]
    if (!inp || !inp.length) return true
    const L = inp[0]
    const R = inp.length > 1 ? inp[1] : null
    const len = L.length
    if (this.rec) {
      // eslint-disable-next-line no-undef
      const now = currentFrame
      if (this.next >= 0 && now !== this.next) this.gaps += Math.max(0, now - this.next)
      this.next = now + len
    }
    let eL = 0
    let eR = 0
    const buf = this.buf
    const mode = R ? this.mode : 1
    for (let i = 0; i < len; i++) {
      const l = L[i]
      const r = R ? R[i] : l
      eL += l * l
      eR += r * r
      const v = mode === 1 ? l : mode === 2 ? r : (l + r) * 0.5
      const a = v < 0 ? -v : v
      if (a > this.pk) this.pk = a
      buf[this.n++] = v
      if (this.n === this.N) {
        const out = buf.slice()
        if (this.rec) this.frames += out.length
        this.port.postMessage({ t: 'pcm', rec: this.rec, seq: this.rec ? this.seq++ : -1, pcm: out, pk: this.pk, final: false }, [out.buffer])
        this.n = 0
        this.pk = 0
      }
    }
    if (!this.rec && R) {
      // 느린 평균(약 2초): 어느 채널에 소리가 들어오는지
      const k = len / 96000
      this.eL += (eL / len - this.eL) * k
      this.eR += (eR / len - this.eR) * k
    }
    return true
  }
}
registerProcessor('rl-capture', RLCapture)
