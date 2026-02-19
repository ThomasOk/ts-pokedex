import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type LocationArea = {
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(5 * 60 * 1000);
  }

  async fetchLocations(pageURL?: string) {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const entry = this.#cache.get<ShallowLocations>(url);
    if (entry) {
      return entry;
    }

    const response = await fetch(url);
    const result = await response.json();
    this.#cache.add(url, result);
    return result as ShallowLocations;
  }

  async fetchLocationArea(locationName: string) {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const entry = this.#cache.get<LocationArea>(url);
    if (entry) {
      return entry;
    }

    const response = await fetch(url);
    const result = await response.json();
    this.#cache.add(url, result);
    return result as LocationArea;
  }

  async fetchPokemon(pokemonName: string) {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const entry = this.#cache.get<Pokemon>(url);
    if (entry) {
      return entry;
    }

    const response = await fetch(url);
    const result = await response.json();
    this.#cache.add(url, result);
    return result as Pokemon;
  }
}
