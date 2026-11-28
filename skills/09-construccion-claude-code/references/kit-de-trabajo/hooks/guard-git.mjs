#!/usr/bin/env node
// Hook de Claude Code (PreToolUse sobre Bash): frena `git add -A`, `git add --all` y `git add .`.
// Con varias sesiones o copias de trabajo, esos comandos se llevan cambios ajenos al commit.
// El mensaje sale por stderr con codigo 2: Claude lo lee y usa rutas explicitas.
//
// Regla de oro: este archivo NUNCA puede trabar a la persona por un error propio. Cualquier
// entrada rara (vacia, JSON roto, otra herramienta) termina en silencio con codigo 0.

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("error", () => process.exit(0));
process.stdin.on("end", () => {
  let command = "";
  try {
    const data = JSON.parse(input);
    if (data?.tool_name && data.tool_name !== "Bash") process.exit(0);
    command = String(data?.tool_input?.command ?? "");
  } catch {
    process.exit(0);
  }
  // `git add .`, `git add -A`, `git add --all` (con o sin opciones antes), en cualquier parte del comando.
  const risky = /(^|[;&|]\s*|\s)git\s+(-C\s+\S+\s+)?add\s+(?:(?:-[A-Za-z]+|--[a-z-]+)\s+)*(\.|-A|--all)(\s|$|[;&|])/;
  if (!risky.test(command)) process.exit(0);
  process.stderr.write(
    "Bloqueado: `git add .` / `git add -A` agrega TODO, incluso cambios de otras sesiones. " +
      "Agrega solo los archivos de esta tarea con rutas explicitas (git add ruta/archivo) y confirma la rama con `git branch --show-current`.\n",
  );
  process.exit(2);
});
