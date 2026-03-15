import "./style.css";

// Псевдо-консоль СНАЧАЛА
const originalLog = console.log;
const logs: string[] = [];

console.log = (...args: unknown[]) => {
  originalLog(...args);
  logs.push(args.map(String).join(" "));
  renderConsole();
};

function renderConsole() {
  const consoleBody = document.querySelector(".console-body");
  if (!consoleBody) return;
  consoleBody.innerHTML = logs
    .map(
      (log, i) => `
    <div class="console-line">
      <span class="line-num">${i + 1}</span>
      <span class="line-text">&gt; ${log}</span>
    </div>
  `,
    )
    .join("");
}

// HTML сначала рендерим
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <section class="main-section">
    <div class="hero">
      <h1 class="neon-title">TypeScript <span>Tasks</span></h1>
      <p class="neon-subtitle">Homework — Ivan Vodzianovskyi</p>
      <div class="neon-line"></div>
    </div>
    <div class="console-box">
      <div class="console-header">
        <span class="dot red"></span>
        <span class="dot yellow"></span>
        <span class="dot green"></span>
        <span class="console-title">console output</span>
      </div>
      <div class="console-body"></div>
    </div>
  </section>
`;

// ПОТОМ импортируем таски динамически
await import("./task-1");
await import("./task-2");
await import("./task-3");
await import("./task-4");
await import("./task-5");
await import("./task-6");
await import("./task-7");
await import("./task-8");
