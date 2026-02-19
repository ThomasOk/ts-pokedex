import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(" ")
    .filter((el) => el !== "");
}

export function startREPL(state: State) {
  state.rl.prompt();
  state.rl.on("line", async (line) => {
    const commands = state.commands;
    const input = cleanInput(line);
    if (input.length === 0) {
      state.rl.prompt();
      return;
    } else {
      if (commands[input[0]]) {
        try {
          await commands[input[0]].callback(state, ...input.slice(1));
        } catch (e) {
          if (e instanceof Error) {
            console.log(e.message);
          }
        }
      } else {
        console.log("Unknown command");
      }
      state.rl.prompt();
    }
  });
}
