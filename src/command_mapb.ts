import { State } from "./state.js";

export async function commandMapb(state: State) {
  if (state.prevLocationsURL === null) {
    console.log("you're on the first page");
    return;
  }
  const data = await state.pokeapi.fetchLocations(
    state.prevLocationsURL ?? undefined,
  );
  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;

  data.results.forEach((location) => {
    console.log(location.name);
  });
}
