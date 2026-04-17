// 4. Personagem de RPG (Complexo)

// Foco: Sobrecarga de métodos, lógica de vida/morte e interação entre atributos.

//     Atributos: Nome, classe (Guerreiro, Mago), nível (1 a 99), vida atual e vida máxima.

//     Construtor: Recebe nome e classe.

//         Se for Guerreiro: Vida Máxima = 150.

//         Se for Mago: Vida Máxima = 80.

//         O personagem começa no nível 1, com a vida atual cheia.

//     Métodos:

//         receberDano(pontos): Diminui a vida atual. A vida nunca pode ser menor que 0.

//         curar(pontos): Aumenta a vida atual, mas nunca pode ultrapassar a Vida Máxima.

//         subirNível(): Aumenta o nível em 1. A cada nível, a Vida Máxima aumenta em 10% e a vida atual é restaurada completamente.

//         ToString(): Retorna um resumo: "[Nome] ([Classe]) - Lvl [Nível] - HP: [Vida]/[Máxima]".

//     Regra de Ouro: Se a vida chegar a 0, o método subirNível ou curar não deve funcionar (o personagem está morto). A única forma de "ressuscitar" seria um método específico que reinicia a vida, mas mantém o nível.



const Classes = Object.freeze({
  GUERREIRO: { vida: 150 },
  MAGO: { vida: 80 },
});

class Rpg {
  #nome;
  #classe;
  #nivel;
  #vidaAtual;
  #vidaMax;

  constructor(nome, classe) {
    if (!nome || !classe) {
      throw new Error("Nome e classe são obrigatórios");
    }

    const classeNormalizada = classe.trim().toUpperCase();
    const config = Classes[classeNormalizada];

    if (!config) {
      throw new Error("Classe inválida");
    }

    this.#nome = nome;
    this.#classe = classeNormalizada;
    this.#nivel = 1;
    this.#vidaMax = config.vida;
    this.#vidaAtual = config.vida;
  }

  receberDano(pontos) {
    if (pontos <= 0) return;

    this.#vidaAtual -= pontos;

    if (this.#vidaAtual < 0) {
      this.#vidaAtual = 0;
    }
  }

  curar(pontos) {
    if (this.#vidaAtual === 0) {
      console.log("Personagem morto. Não pode ser curado.");
      return;
    }

    if (pontos <= 0) return;

    this.#vidaAtual += pontos;

    if (this.#vidaAtual > this.#vidaMax) {
      this.#vidaAtual = this.#vidaMax;
    }
  }

  subirNivel() {
    if (this.#vidaAtual === 0) {
      console.log("Personagem morto. Não pode subir de nível.");
      return;
    }

    if (this.#nivel >= 99) return;

    this.#nivel++;

    this.#vidaMax = Math.floor(this.#vidaMax * 1.1);
    this.#vidaAtual = this.#vidaMax;
  }

  ressuscitar() {
    if (this.#vidaAtual > 0) {
      console.log("Personagem ainda está vivo.");
      return;
    }

    this.#vidaAtual = this.#vidaMax;
  }

  toString() {
    return `${this.#nome} (${this.#classe}) - Lvl ${this.#nivel} - HP: ${this.#vidaAtual}/${this.#vidaMax}`;
  }
}

const conta_aluno = new Rpg( 2627981,"Jv bunitu");
