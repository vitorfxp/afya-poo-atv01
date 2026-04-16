class CofreDigital {
  #dono;
  #senha;
  #estaAberto;
  #numeroTentativasErradas;

  constructor(dono, senhaInicial) {
    if (!dono || !senhaInicial)
      throw new Error("O dono e a senha inicial são obrigatórias.");

    this.#dono = dono;
    this.#senha = senhaInicial;
    this.#estaAberto = false;
    this.#numeroTentativasErradas = 0;
  }

  get dono() {
    return this.#dono;
  }
  get senha() {
    return this.#senha;
  }
  get estaAberto() {
    return this.#estaAberto ? "Aberto" : "Fechado";
  }
  get numeroTentativasErradas() {
    return this.#numeroTentativasErradas;
  }

  abrir(senhaInformada) {
    if (this.#numeroTentativasErradas === 3) {
      throw new Error("Cofre está bloqueado. Acesso negado.");
    }
    if (senhaInformada === this.#senha) {
      this.#numeroTentativasErradas = 0;
      this.#estaAberto = true;
      console.log("Cofre aberto");
    } else if (senhaInformada !== this.#senha) {
      this.#numeroTentativasErradas += 1;
      console.log(
        `Você errou, suas tentativas atuais: ${this.#numeroTentativasErradas}, Lembre-se que você só tem 3 `,
      );
      if (this.#numeroTentativasErradas === 3) {
        throw new Error(
          "Número de tentativas de erro atingidas, o cofre está bloqueado",
        );
      }
    }
  }

  resetCofre(senhaAdmin) {
    if (senhaAdmin) {
      this.#numeroTentativasErradas = 0;
      console.log(`O cofre do dono ${this.#dono} foi desbloqueado`);
    }
  }

  fechar() {
    this.#estaAberto = false;
  }

  alterarSenha(senhaAntiga, novaSenha) {
    if (this.#estaAberto === true && this.#senha === senhaAntiga) {
      this.#senha = novaSenha;
      console.log(`A senha foi alterada com sucesso para: ${novaSenha}`);
    } else {
      return { sucesso: false, mensagem: "O cofre está fechado." };
    }
  }
}

const cofre = new CofreDigital("JV LINDAO", "12345678");

console.log(
  cofre.dono,
  cofre.estaAberto,
  cofre.numeroTentativasErradas,
  cofre.senha,
);
for (let i = 0; i < 5; i++) {
  try {
    cofre.abrir(12345678);
  } catch (e) {
    console.log(e.message);
  }
}
cofre.resetCofre("aborgue");
console.log(cofre.numeroTentativasErradas);
cofre.fechar();
console.log(cofre.estaAberto);

cofre.alterarSenha(12345678, "dois");
cofre.abrir("12345678");
cofre.alterarSenha("12345678", "dois");
