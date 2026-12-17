/**
 * RFC 5545 标准 .ics 日历提醒导出（iOS / Android / 鸿蒙系统日历原生识别）
 */
window.ICSExporter = {
  pad(n) {
    return String(n).padStart(2, "0");
  },
  escapeText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  },
  build(item) {
    const appName = (window.APP_CONFIG && window.APP_CONFIG.name) || "今日小记";
    const [y, m, d] = (item.date || "").split("-").map(Number);
    const dtStart = `${y}${this.pad(m)}${this.pad(d)}T090000`;
    const dtEnd = `${y}${this.pad(m)}${this.pad(d)}T100000`;
    const now = new Date();
    const dtStamp = `${now.getUTCFullYear()}${this.pad(now.getUTCMonth() + 1)}${this.pad(now.getUTCDate())}T${this.pad(now.getUTCHours())}${this.pad(now.getUTCMinutes())}${this.pad(now.getUTCSeconds())}Z`;
    const uid = `countdown-${item.id || Date.now()}@jinrixiaoji.local`;
    const summary = this.escapeText(`${item.title}（${item.type || "倒数日"}）`);
    const desc = this.escapeText(
      (item.note ? `${item.note}\n` : "") + `由「${appName}」导出的日程提醒，准时通知不漏掉。`
    );

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      `PRODID:-//${this.escapeText(appName)}//Countdown Reminder//ZH`,
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${summary} 今天到了`,
      "END:VALARM",
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      `DESCRIPTION:明天就是 ${summary}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    return lines.join("\r\n") + "\r\n";
  },
  download(item) {
    const content = this.build(item);
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeTitle = String(item.title || "倒数日").replace(/[\\/:*?"<>|]/g, "_");
    a.download = `${safeTitle}-${item.date}.ics`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 200);
    return { filename: a.download, content };
  }
};
