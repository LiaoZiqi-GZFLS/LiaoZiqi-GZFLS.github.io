import { projects, ProjectId } from './projects';

export const paths: Record<ProjectId, string> = {
  cpu: 'loongarch',
  mumax: 'mumax3-opt',
  wrf: 'wrf',
  agent: 'agent-view',
  remote: 'remote-skill',
  film: 'afterimage',
};
export const caseParams = () => projects.map((p) => ({ slug: paths[p.id] }));
export const labIds = ['cpu', 'mumax', 'wrf', 'agent', 'film'] as const;
export type LabId = (typeof labIds)[number];
export const labNames: Record<LabId, string[]> = {
  cpu: ['乱序流水线', 'CPU pipeline'],
  mumax: ['微磁畴壁', 'Magnetic domains'],
  wrf: ['性能对比', 'Benchmarks'],
  agent: ['屏幕定位', 'Agent vision'],
  film: ['生成艺术', 'Creative coding'],
};
export const upstream = [
  [
    'OpenCV · opencv_contrib',
    '4325',
    'opencv/opencv_contrib',
    '提出基于 YuNet 候选框、神经网络角点与解码器的 ArUco 流程。',
    'Proposed an ArUco pipeline with YuNet proposals, neural corners and decoding.',
    'Open',
  ],
  [
    'AIRI',
    '1812',
    'moeru-ai/airi',
    '修复 Electron 客户端重启后语言设置丢失的问题。',
    'Fixed language preferences reverting on a full Electron restart.',
    'Merged',
  ],
  [
    'dntb',
    '11',
    'unnameduser5000/dntb',
    '为全屏地图添加平移与缩放。',
    'Added pan and zoom to the full-screen map.',
    'Merged',
  ],
];
export const events = [
  [
    '2026.12',
    'OpenCV · aruco_nn',
    '提交神经网络 ArUco 检测模块提案与 PR。',
    'Submitted the neural ArUco proposal and pull request.',
    'https://github.com/opencv/opencv_contrib/pull/4325',
  ],
  [
    '2026.10',
    'AFTERIMAGE + remote-skill',
    '建立代码短片与远程工作区仓库。',
    'Created repositories for the film and remote workspace.',
    'film',
  ],
  [
    '2026.09',
    'mumax3-opt + WRF',
    '建立批量微磁求解与 WRF 调优仓库。',
    'Created the GPU solver and WRF optimization repositories.',
    'mumax',
  ],
  [
    '2026.08',
    'LA32R',
    '归档龙芯杯团队设计的公开镜像。',
    'Created the mirror of our team’s competition design.',
    'cpu',
  ],
  [
    '2026.07',
    'Agent-View',
    '建立桌面感知与交互 SDK 仓库。',
    'Created the repository for the desktop perception SDK.',
    'agent',
  ],
  [
    '2026.05',
    'AIRI',
    '语言偏好修复合入上游。',
    'Upstream merged the language preference fix.',
    'https://github.com/moeru-ai/airi/pull/1812',
  ],
] as const;
export const cases: Record<
  ProjectId,
  {
    flow: string[];
    challenge: string[];
    method: string[];
    check: string[];
    source: string;
  }
> = {
  cpu: {
    flow: ['COMMIT', 'Redirect', 'Register', 'FETCH'],
    challenge: [
      '提交段输出的重定向信号一路影响取指地址。频率提高后，这条跨阶段路径的建立时间裕量变为负值，即使功能测试通过，设计也没有满足时钟约束。',
      'The redirect signal ran from commit to the fetch address. At the higher clock target, setup slack became negative even though functional tests passed.',
    ],
    method: [
      '把关键路径切开后，必须核对重定向的时机。我的工作集中在 S3v2 前端的 42 行网表改动，团队处理器基于 NOP-Core。',
      'Breaking the path changes where the redirect is held. I focused on 42 lines of S3v2 front-end netlist changes in our team’s NOP-Core-based design.',
    ],
    check: [
      '时序报告中的 setup WNS 从 −0.098 ns 变为 +0.035 ns。逐拍等价性检查用于发现功能偏差，整核成绩属于团队。',
      'Setup WNS moved from −0.098 ns to +0.035 ns. Cycle-by-cycle equivalence checks guarded behavior. Full-core results belong to the team.',
    ],
    source:
      'https://github.com/LiaoZiqi-GZFLS/nscscc2026-loongarch-cpu/blob/showcase/design.pdf',
  },
  mumax: {
    flow: ['Sample', 'Batch', 'Heun', 'Validate'],
    challenge: [
      '大量微磁轨迹共享离散网格和算子，却需要彼此独立的热噪声。逐条启动程序使固定开销反复出现，合批又可能引入随机序列耦合。',
      'Many trajectories share a grid and operators but need independent thermal noise. Per-trajectory launches repeat fixed costs. Batching adds the risk of correlated randomness.',
    ],
    method: [
      '将状态组织成 (B, 3, NX, NY) 张量，复用算子并按成员生成 Philox 噪声。在多卡上按预计耗时从大到小分配工作，减少最慢分片的等待时间。',
      'The state is a (B, 3, NX, NY) tensor with shared operators and per-member Philox noise. Assigning the longest jobs first reduces the wait for the slowest GPU shard.',
    ],
    check: [
      '固定步长 Heun 对照采用 96 条轨迹。验证包含逐点角度、系综统计、故障注入和 µMAG SP4。8.8× 只描述步进吞吐，不能用于推算任意三维算例。',
      'The fixed-step Heun comparison used 96 trajectories. Checks include angular error, ensemble statistics, injected defects and µMAG SP4. The 8.8× figure covers stepping within the tested domain, with no claim for arbitrary 3D cases.',
    ],
    source:
      'https://github.com/LiaoZiqi-GZFLS/mumax3-opt/blob/main/docs/verification_report.md',
  },
  wrf: {
    flow: ['Freeze inputs', 'MPI × OMP', 'Run', 'Check output'],
    challenge: [
      '基线耗时 443 秒。多个 MPI 进程分别创建 OpenMP 线程，实际并发超过资源容量。直接比较编译器会掩盖这个更大的配置问题。',
      'The first run took 443 seconds. MPI ranks each spawned OpenMP threads and oversubscribed the machine. Comparing compilers first would obscure this larger problem.',
    ],
    method: [
      '每个进程限制为一个 OpenMP 线程后耗时降到 85 秒。加入 PGO 后为 55.3 秒，经典 I/O 为 43 秒，最后用全程序 LTO 得到 37 秒。',
      'One OpenMP thread per rank brought the run to 85 s. PGO reduced it to 55.3 s, classic I/O to 43 s and whole-program LTO to 37 s.',
    ],
    check: [
      '初始配置到最终配置约 12×，从 85 秒算则是 2.30×。切换输出格式或编译选项时，还要用同一输入与精度门槛核对结果。',
      'The overall ratio is about 12×. From the 85 s baseline it is 2.30×. Check output against the same input and accuracy thresholds after changing formats or compiler flags.',
    ],
    source:
      'https://github.com/LiaoZiqi-GZFLS/wrf-hpc-optimizer/blob/main/docs/TEST_MATRIX.md',
  },
  agent: {
    flow: ['Screen', 'Elements', 'Text IDs', 'Coordinates'],
    challenge: [
      '纯文本模型无法直接观察桌面。同名控件、屏幕缩放和窗口移动都会让一组绝对坐标失效。',
      'A text model cannot see the desktop directly. Duplicate labels, scaling and window motion make absolute coordinates brittle.',
    ],
    method: [
      '检测结果按阅读顺序排序，按类型分配编号。模型可以返回 btn_1 一类的引用。解析器优先匹配 ID，再检查坐标、完整文本与部分文本。',
      'Controls receive type-specific IDs in reading order. The resolver tries IDs such as btn_1, coordinates, exact text and finally substring matches.',
    ],
    check: [
      '在 Ryzen 9 7945HX 上，1,000 个合成控件的编号与文本生成中位耗时为 1.057 ms，按 9 组、每组 100 次测量。截图、OCR、模型推理和实际点击均未计入。',
      'On a Ryzen 9 7945HX, ID assignment and markup for 1,000 synthetic controls took 1.057 ms per screen at the median of nine 100-run batches. Capture, OCR, inference and input were excluded.',
    ],
    source:
      'https://github.com/LiaoZiqi-GZFLS/Agent-View/blob/main/scripts/bench_representation.py',
  },
  remote: {
    flow: ['Client', 'SSH', 'Keeper', 'Terminal'],
    challenge: [
      '长时间任务常常比一次连接活得更久。若终端跟随客户端退出，重连后就失去了正在运行的进程和上下文。',
      'A long experiment can outlive its connection. If the terminal exits with the client, reconnecting loses both process and context.',
    ],
    method: [
      '把会话生命周期放在服务端 keeper 中。客户端通过 SSH 操作远程工作区，命令、文件传输和端口转发共享同一个工作目标。',
      'The server-side keeper owns the session. Commands, file transfers and tunnels operate on the same remote workspace over SSH.',
    ],
    check: [
      '可以用短任务检查重连行为，记录会话名和输出，断开客户端后再接入同一会话。主机重启或 keeper 退出会破坏这个前提。',
      'To check recovery, record the session name and output of a short job, disconnect the client and reattach. Host reboots and keeper termination fall outside that guarantee.',
    ],
    source: 'https://github.com/LiaoZiqi-GZFLS/remote-skill',
  },
  film: {
    flow: ['Time t', 'Scene', 'WebGL2', 'Canvas2D'],
    challenge: [
      '短片需要精确对齐时间。假如每一帧都依赖上一帧，单独修改一个镜头也要从头播放才能检查。',
      'Timing must be reproducible. If a frame depends on the previous one, even a small cut requires replaying the entire film.',
    ],
    method: [
      '把每帧表示为 render(t)，用绝对时间选取章节与镜头、计算参数并合成图层。可直接跳到指定时刻做离线渲染。',
      'The renderer takes absolute time, selects a chapter and shot, evaluates parameters and composites layers. Any timestamp can be rendered offline.',
    ],
    check: [
      '固定渲染环境后可比对同一时间点的像素。公开仓库以代码为主，实验室提供独立的原创波形练习，不包含原片音轨。',
      'With a fixed rendering environment, frames at the same timestamp can be compared pixel by pixel. The lab offers an independent wave sketch without the film soundtrack.',
    ],
    source: 'https://github.com/LiaoZiqi-GZFLS/MikuDisappear',
  },
};
