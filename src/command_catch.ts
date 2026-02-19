import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args[0] === undefined) {
    console.log("error, argument needed to run this command");
    return;
  }
  console.log(`Throwing a Pokeball at ${args[0]}...`);
  const data = await state.pokeapi.fetchPokemon(args[0]);
  const catchRate = 50 / data.base_experience;
  const caught = Math.random() < catchRate;
  if (caught) {
    state.pokedex[data.name] = data;
    console.log(`${data.name} was caught!`);
  } else {
    console.log(`${data.name} escaped!`);
  }
}
