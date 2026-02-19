import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args[0] === undefined) {
    console.log("error, argument needed to run this command");
    return;
  }
  const data = await state.pokeapi.fetchLocationArea(args[0]);
  console.log(`Exploring ${args[0]}...`);
  console.log(`Found Pokemon:`);
  data.pokemon_encounters.forEach((encounter) => {
    console.log(` - ${encounter.pokemon.name}`);
  });
}
