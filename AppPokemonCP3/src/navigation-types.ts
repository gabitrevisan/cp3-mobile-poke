// src/navigation-types.ts
export type RootStackParamList = {
  Home: undefined; // Nova tela inicial
  Login: undefined; // Nova tela de login
  About: undefined; // Nova tela Sobre
  PokemonList: undefined; // Sua tela de lista (agora é protegida)
  PokemonDetail: { pokemonUrl: string }; // Sua tela de detalhes
};