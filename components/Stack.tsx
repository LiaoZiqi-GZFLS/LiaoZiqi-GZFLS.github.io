import type { LocaleProps } from '@/config/profile';

export function Stack({ en }: LocaleProps) {
  return (
    <section id="stack" className="wrap blockSpace">
      <div className="sectionTitle">
        <h2>{en ? 'Focus areas' : '研究与实践'}</h2>
      </div>
      <div className="areas">
        {[
          ['处理器微架构', 'CPU architecture', 'FPGA · SpinalHDL · Verilog'],
          ['科学计算', 'Scientific computing', 'MPI · OpenMP · CUDA · Triton'],
          ['桌面智能体', 'Desktop agents', 'Python · OCR · UI Automation'],
          ['创意编程', 'Creative coding', 'WebGL2 · GLSL · Canvas2D'],
        ].map(([zh, eng, tools]) => (
          <div key={eng}>
            <h3>{en ? eng : zh}</h3>
            <p>{tools}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
