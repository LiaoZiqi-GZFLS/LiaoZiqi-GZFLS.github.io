import { profile } from './profile';

const solver = profile.social.github + '/mumax3-opt/blob/main/docs/';
export const projects = [
  {
    id: 'cpu',
    repo: 'nscscc2026-loongarch-cpu',
    title: ['LA32R 三发射乱序核', 'LA32R out-of-order CPU'],
    tags: 'SpinalHDL · FPGA',
    summary: [
      '在龙芯杯团队的 NOP-Core 设计上，我重构了 S3v2 前端，切断从提交段到取指地址的组合路径，并逐拍验证等价性。',
      'I retimed the S3v2 front end of our NOP-Core design, breaking the path from commit to fetch and checking cycle-by-cycle equivalence.',
    ],
    result: [
      '团队主频 105.887 MHz，功能测试通过 58/58。',
      'Our team reached 105.887 MHz and passed 58/58 functional tests.',
    ],
    article:
      'https://www.sustlzq.cn/blog/ba-kai-yuan-luan-xu-he-tui-dao-105-mhz-yi-ci-kua-jie-duan-zu-he-qiao-de-liu-shui-hua-zhong-gou/',
  },
  {
    id: 'mumax',
    repo: 'mumax3-opt',
    title: ['mumax3-opt 微磁求解器', 'mumax3-opt GPU solver'],
    tags: 'PyTorch · Triton',
    summary: [
      '把独立热噪声轨迹组成批次，复用磁场算子。在 H100 的 96 条轨迹测试中，推进吞吐达到固定步长 mumax³ 基线的 8.8 倍。',
      'I batched independent thermal trajectories to share field operators. On 96 trajectories on H100, stepping throughput reached 8.8× the fixed-step mumax³ baseline.',
    ],
    result: [
      '与进一步调优的基线相比，推进吞吐为 7.4 倍。',
      'Against the further tuned baseline, the same comparison gives 7.4×.',
    ],
    docs: solver,
  },
  {
    id: 'wrf',
    repo: 'wrf-hpc-optimizer',
    title: ['WRF 高性能计算优化', 'WRF HPC Optimizer'],
    tags: 'MPI · OpenMP',
    summary: [
      '在 128 核 Xeon 集群上，我逐项调整 MPI 进程和 OpenMP 线程配比、编译参数与文件读写，分别测量它们对天气模拟耗时的影响。',
      'I varied the MPI rank and OpenMP thread counts, compiler settings and I/O on a 128-core Xeon cluster to measure their effects on weather simulation runtime.',
    ],
    result: [
      '同一竞赛算例从 443 秒缩短至 37 秒，约快 12 倍。',
      'The competition case went from 443 s to 37 s, a roughly 12× speedup.',
    ],
    article:
      'https://www.sustlzq.cn/blog/cong-443-miao-dao-37-miao-yi-ci-wrf-zai-128-he-ji-qun-shang-de-xing-neng-you-hua/',
  },
  {
    id: 'agent',
    repo: 'Agent-View',
    title: ['Agent-View', 'Agent-View'],
    tags: 'OCR · UI Automation',
    summary: [
      '如何让纯文本模型点击正确的按钮？我把桌面控件整理成有编号的文本，再把模型选中的编号还原成屏幕坐标。',
      'How can a text-only model click the right button? I turn desktop controls into numbered text and map the selected ID back to screen coordinates.',
    ],
    result: [
      '结合 OCR、元素检测与系统控件信息，按需调用视觉模型。',
      'OCR, detection and accessibility data come first. Vision models handle ambiguous cases.',
    ],
    article:
      'https://www.sustlzq.cn/blog/ba-ping-mu-fan-yi-cheng-llm-neng-du-de-wen-ben-agent-view-de-zhuo-mian-gan-zhi-ceng-she-ji/',
  },
  {
    id: 'remote',
    repo: 'remote-skill',
    title: ['remote-skill', 'remote-skill'],
    tags: 'Go · SSH',
    summary: [
      '网络断开后，远程实验还在跑吗？我让服务端进程持有终端会话。客户端重连后，人与智能体都能回到同一个工作区。',
      'A server-side process owns the terminal so a dropped connection does not end a job. People and agents can rejoin the same workspace.',
    ],
    result: [
      '支持 Windows、文件传输与端口转发。',
      'Includes Windows support, file transfers and port forwarding.',
    ],
    article:
      'https://www.sustlzq.cn/blog/ba-ssh-bian-cheng-ke-bian-cheng-gong-zuo-qu-rsk-de-keeper-hui-hua-jia-gou/',
  },
  {
    id: 'film',
    repo: 'MikuDisappear',
    title: ['残像 / AFTERIMAGE', 'AFTERIMAGE / 残像'],
    tags: 'WebGL2 · Canvas2D',
    summary: [
      '我把一支音乐短片写成时间的函数。给定任意时刻，render(t) 都能重绘对应画面，也能逐像素比较两版代码。',
      'I wrote a music film as a function of time. Given a timestamp, render(t) recreates the frame for offline rendering or pixel-by-pixel comparisons.',
    ],
    result: [
      '全片 4 分 55 秒，分为 18 章、54 个镜头。',
      '4 minutes 55 seconds, 18 chapters and 54 shots.',
    ],
    article:
      'https://www.sustlzq.cn/blog/mei-you-su-cai-ye-mei-you-jian-ji-yong-webgl2-zhu-zhen-sheng-cheng-yi-zhi-chu-yin-wei-lai-mv/',
  },
] as const;
export type ProjectId = (typeof projects)[number]['id'];
