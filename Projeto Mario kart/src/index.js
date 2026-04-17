const player01 = {
  NOME: "Mendrake",
  VELOCIDADE: 6,
  MANOBRABILIDADE: 6,
  PODER: 7,
  PONTOS: 0,
};

const player02 = {
  NOME: "Pedrux",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 5,
  PODER: 6,
  PONTOS: 0,
};

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.33:
      result = "RETA";
      break;
    case random < 0.66:
      result = "CURVA";
      break;
    default:
      result = "CONFRONTO";
  }

  return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${
      diceResult + attribute
    }`
  );
}

async function playRaceEngine(character01, character02) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}`);

    // sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    // rolar os dados
    let diceResult01 = await rollDice();
    let diceResult02 = await rollDice();

    //teste de habilidade
    let totalTestSkill01 = 0;
    let totalTestSkill02 = 0;

    if (block === "RETA") {
      totalTestSkill01 = diceResult01 + character01.VELOCIDADE;
      totalTestSkill02 = diceResult02 + character02.VELOCIDADE;

      await logRollResult(
        character01.NOME,
        "velocidade",
        diceResult01,
        character01.VELOCIDADE
      );

      await logRollResult(
        character02.NOME,
        "velocidade",
        diceResult02,
        character02.VELOCIDADE
      );
    }

    if (block === "CURVA") {
      totalTestSkill01 = diceResult01 + character01.MANOBRABILIDADE;
      totalTestSkill02 = diceResult02 + character02.MANOBRABILIDADE;

      await logRollResult(
        character01.NOME,
        "manobrabilidade",
        diceResult01,
        character01.MANOBRABILIDADE
      );

      await logRollResult(
        character02.NOME,
        "manobrabilidade",
        diceResult02,
        character02.MANOBRABILIDADE
      );
    }

    if (block === "CONFRONTO") {
      let powerResult01 = diceResult01 + character01.PODER;
      let powerResult02 = diceResult02 + character02.PODER;

      console.log(`${character01.NOME} confrontou com ${character02.NOME}! 🥊`);

      await logRollResult(
        character01.NOME,
        "poder",
        diceResult01,
        character01.PODER
      );

      await logRollResult(
        character02.NOME,
        "poder",
        diceResult02,
        character02.PODER
      );

      if (powerResult01 > powerResult02 && character02.PONTOS > 0) {
        console.log(
          `${character01.NOME} venceu o confronto! ${character02.NOME} perdeu 1 ponto 🐢`
        );
        character02.PONTOS--;
      }

      if (powerResult02 > powerResult01 && character01.PONTOS > 0) {
        console.log(
          `${character02.NOME} venceu o confronto! ${character01.NOME} perdeu 1 ponto 🐢`
        );
        character01.PONTOS--;
      }

      console.log(
        powerResult02 === powerResult01
          ? "Confronto empatado! Nenhum ponto foi perdido"
          : ""
      );
    }

    // verificando o vencedor
    if (totalTestSkill01 > totalTestSkill02) {
      console.log(`${character01.NOME} marcou um ponto!`);
      character01.PONTOS++;
    } else if (totalTestSkill02 > totalTestSkill01) {
      console.log(`${character02.NOME} marcou um ponto!`);
      character02.PONTOS++;
    }

    console.log("-----------------------------");
  }
}

async function declareWinner(character01, character02) {
  console.log("Resultado final:");
  console.log(`${character01.NOME}: ${character01.PONTOS} ponto(s)`);
  console.log(`${character02.NOME}: ${character02.PONTOS} ponto(s)`);

  if (character01.PONTOS > character02.PONTOS)
    console.log(`\n${character01.NOME} venceu a corrida! Parabéns Squad! 🏆`);
  else if (character02.PONTOS > character01.PONTOS)
    console.log(`\n${character02.NOME} venceu a corrida! Parabéns Squad! 🏆`);
  else console.log("A corrida terminou em empate");
}

(async function main() {
  console.log(
    `🏁🚨 Corrida entre ${player01.NOME} e ${player02.NOME} começando...\n`
  );

  await playRaceEngine(player01, player02);
  await declareWinner(player01, player02);
})();
