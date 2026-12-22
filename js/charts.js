/**
 * 轻量级高清晰度 SVG 统计图表引擎（零外部依赖，自适应五套皮肤配色）
 */
window.ChartKit = {
  getPalette(skinId) {
    if (skinId === "heytea") {
      return ["#26221E", "#9C6644", "#B94A3E", "#C69C6D", "#5E6B5C", "#7A6A5F", "#D9A86C", "#8C7A6B"];
    }
    if (skinId === "retro") {
      return ["#8E3147", "#C67B88", "#A3623A", "#D9A59B", "#6B4A53", "#C7926A", "#9E5E73", "#B98A82"];
    }
    if (skinId === "bear") {
      return ["#6B4226", "#F4C65D", "#E89AA6", "#D6A15C", "#7B4E32", "#C9853B", "#B88A64", "#E5C694"];
    }
    if (skinId === "crayon") {
      return ["#E5483F", "#4DA6DE", "#FFD24C", "#2B2623", "#EB8A5E", "#7C93D6", "#F28BB2", "#A47B5B"];
    }
    // Apple Graphite：克制高级灰阶 + 暖琥珀/ slate 点缀（绝不用大片绿色）
    return ["#2C3038", "#5A6270", "#8B93A1", "#C48A47", "#48556A", "#A8B0BD", "#76695D", "#3B4252"];
  },

  renderDonut(items, total, skinId) {
    const palette = this.getPalette(skinId);
    if (!items.length || total <= 0) {
      return `<div class="chart-empty">本月暂无支出记录</div>`;
    }
    const r = 58;
    const cx = 74;
    const cy = 74;
    const circ = 2 * Math.PI * r;
    let acc = 0;

    const segs = items.slice(0, 7).map((it, idx) => {
      const pct = it.value / total;
      const len = Math.max(2, pct * circ);
      const dashOffset = -acc * circ;
      acc += pct;
      const color = palette[idx % palette.length];
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" />`;
    }).join("");

    const legend = items.slice(0, 6).map((it, idx) => {
      const pct = Math.round((it.value / total) * 100);
      const color = palette[idx % palette.length];
      return `
        <div class="donut-legend-row">
          <span class="donut-dot" style="background:${color}"></span>
          <span class="donut-name">${this.esc(it.label)}</span>
          <span class="donut-pct">${pct}%</span>
          <span class="donut-val">¥${it.value.toFixed(0)}</span>
        </div>
      `;
    }).join("");

    return `
      <div class="donut-wrap">
        <div class="donut-svg-box">
          <svg viewBox="0 0 148 148" width="148" height="148" aria-label="支出占比环形图">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-subtle)" stroke-width="18" />
            ${segs}
          </svg>
          <div class="donut-center">
            <div class="donut-center-label">合计</div>
            <div class="donut-center-val">¥${total.toFixed(0)}</div>
          </div>
        </div>
        <div class="donut-legend">${legend}</div>
      </div>
    `;
  },

  renderBarChart(bars, unit = "¥", skinId = "apple") {
    const maxVal = Math.max(1, ...bars.map((b) => b.value));
    const palette = this.getPalette(skinId);
    const barColor = palette[0];
    const mutedColor = "var(--surface-muted)";
    const cols = bars.map((b) => {
      const hPct = b.value > 0 ? Math.max(10, Math.round((b.value / maxVal) * 100)) : 4;
      const fill = b.active ? palette[2] : (b.value > 0 ? barColor : mutedColor);
      const valText = b.value > 0 ? (b.value >= 1000 ? `${(b.value / 1000).toFixed(1)}k` : Math.round(b.value)) : "";
      return `
        <div class="bar-col ${b.active ? "is-active" : ""}">
          <div class="bar-val">${valText}</div>
          <div class="bar-track">
            <div class="bar-fill" style="height:${hPct}%;background:${fill}"></div>
          </div>
          <div class="bar-label">${this.esc(b.label)}</div>
        </div>
      `;
    }).join("");
    return `<div class="bar-chart" role="img" aria-label="柱状统计图">${cols}</div>`;
  },

  esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
};
