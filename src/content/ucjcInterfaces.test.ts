import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { interfaceEntities } from "./ucjcInterfaces";

describe("UCJC interfaces catalog", () => {
  it("keeps the three entities and their published business areas", () => {
    assert.deepEqual(
      interfaceEntities.map((entity) => entity.id),
      ["sesi", "senai", "fiepe-iel"],
    );
    assert.deepEqual(
      interfaceEntities.map((entity) => entity.areas.length),
      [4, 4, 3],
    );
  });

  it("uses the DIT acronym on the card and its full name in the panel", () => {
    const senai = interfaceEntities.find((entity) => entity.id === "senai");
    const dit = senai?.areas.find((area) => area.id === "dit");
    assert.equal(senai?.defaultAreaId, "engenharia");
    assert.equal(dit?.cardName, "DIT");
    assert.equal(dit?.panelName, "DIT — Diretoria de Inovação e Tecnologia");
    assert.deepEqual(dit?.compliance, [
      "Due diligence de clientes",
      "Análise de conflito de interesses",
    ]);
  });

  it("does not invent recurring compliance demands where none were identified", () => {
    const sesi = interfaceEntities.find((entity) => entity.id === "sesi");
    const engenharia = sesi?.areas.find((area) => area.id === "engenharia");
    assert.deepEqual(engenharia?.compliance, []);
    assert.deepEqual(engenharia?.juridico, [
      "Termos aditivos",
      "Memorandos",
      "Consultas jurídicas",
    ]);
  });
});
