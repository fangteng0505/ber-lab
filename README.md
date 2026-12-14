# BER Lab · 数字通信误码率仿真

**[在线使用 / Open in browser](https://fangteng0505.github.io/ber-lab/)** · 无需安装，计算在本机浏览器完成。

[![Tests](https://github.com/fangteng0505/ber-lab/actions/workflows/check.yml/badge.svg)](https://github.com/fangteng0505/ber-lab/actions/workflows/check.yml) · [下载离线版 / Download HTML](https://github.com/fangteng0505/ber-lab/releases/latest/download/ber-lab.html) · [MIT](LICENSE)

Compare coherent binary signaling over AWGN and independent Rayleigh fading. The seeded simulation samples the decision statistic directly. Zero-error trials report an exact one-sided 95% upper bound.

## 快速开始

在相同平均比特能量下，对比理论曲线与随机试验。 点击上方在线入口，或下载 HTML 文件，用现代浏览器直接打开。也可以下载本仓库并双击 `index.html`。无需安装依赖或启动服务器。数据与计算都留在浏览器中。

选择 AWGN，读数位置设为 0 dB。理论 BPSK 误码率约为 0.07865。切换到 Rayleigh 后，同一位置约为 0.14645。保持种子不变，将每点比特数从 1 万改为 20 万，比较高信噪比时的统计上限。

CSV 中 observed_fraction 为原始错误比例。仅当 errors 为零时填写 zero_error_upper95。各点独立统计，不模拟载波同步、编码或时间相关多径。

参考 [MathWorks 的 AWGN 理论误码率说明](https://www.mathworks.com/help/comm/ref/berawgn.html) 与 [衰落信道理论说明](https://www.mathworks.com/help/comm/ref/berfading.html)。

## 计算说明

等概比特，相干判决，接收机已知信道。令 γ = 10^(dB/10)，BPSK 取 k=2，正交 BFSK 与 OOK 取 k=1。按平均比特能量比较时，后两者的判决距离相同，合并为一条曲线。
AWGN 理论值为 Q(√(kγ))。Rayleigh 情况下功率增益 g 服从均值为 1 的指数分布，平均误码率为 (1−√(kγ/(2+kγ)))/2。
试验直接抽取标准正态判决噪声 Z，若 Z &lt; −√(kγg) 则记一次错误。AWGN 取 g=1。未观察到错误时，显示单点单侧 95% 置信上限 1−0.05^(1/N)。

## Development

Use the [live app](https://fangteng0505.github.io/ber-lab/) or open `index.html` in a modern browser. The interface is in Simplified Chinese. There are no build steps, CDNs or runtime dependencies. Use Node.js 22+ for tests.

```sh
node --test test.mjs
```

Tests exercise the same inline JavaScript as the standalone file. For a reproducible issue, include browser version, input parameters and expected vs. observed results. Use synthetic data in public reports.
