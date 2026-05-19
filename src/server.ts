import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

// =========================
// THE LAST OF US THEME
// =========================

const factions = [
  { id: 1, name: "Fireflies", base: "Salt Lake City" },
  { id: 2, name: "FEDRA", base: "Boston QZ" },
  { id: 3, name: "Jackson Survivors", base: "Jackson" },
  { id: 4, name: "WLF", base: "Seattle" },
  { id: 5, name: "Seraphites", base: "Seraphite Island" },
];

const characters = [
  { id: 1, name: "Joel", faction: "Jackson Survivors" },
  { id: 2, name: "Ellie", faction: "Jackson Survivors" },
  { id: 3, name: "Abby", faction: "WLF" },
];

server.get("/", async () => {
  return { message: "The Last Of Us API running!" };
});

server.get("/factions", async (request, response) => {
  response.type("application/json").code(200);
  return { factions };
});

server.get("/characters", async (request, response) => {
  response.type("application/json").code(200);
  return { characters };
});

interface CharacterParams {
  id: string;
}

server.get<{ Params: CharacterParams }>(
  "/characters/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);

    const character = characters.find((c) => c.id === id);

    if (!character) {
      response.type("application/json").code(404);

      return { message: "Character Not Found" };
    }

    response.type("application/json").code(200);

    return { character };
  }
);

server.listen({ port: 3333 }, () => {
  console.log("THE LAST OF US SERVER INIT");
});