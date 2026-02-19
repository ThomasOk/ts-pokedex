import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  if (args[0] === undefined) {
    console.log("error, argument needed to run this command");
    return;
  }
  if (!state.pokedex[args[0]]) {
    console.log("you have not caught that pokemon");
  } else {
    console.log(`Name: ${state.pokedex[args[0]].name}`);
    console.log(`Height: ${state.pokedex[args[0]].height}`);
    console.log(`Weight: ${state.pokedex[args[0]].weight}`);
    console.log("Stats:");
    state.pokedex[args[0]].stats.forEach((stat) => {
      console.log(`-${stat.stat.name}: ${stat.base_stat}`);
    });
    console.log("Types:");
    state.pokedex[args[0]].types.forEach((type) => {
      console.log(`- ${type.type.name}`);
    });
  }
}
