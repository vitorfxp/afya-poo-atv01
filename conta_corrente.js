class ContaCorrente {
    #numConta;
    #titular;
    #saldo;
    #limCheque;
    
     constructor( numConta,titular) {
    if (!titular || !numConta)
      throw new Error("O titular e o número da conta são necessários")
    
    this.#numConta = numConta;
    this.#titular = titular;
    this.#saldo = 0;
    this.#limCheque = 500;
  }

  get saldoTotal(){
    return this.#saldo + this.#limCheque
  }
  get statusConta(){
    return this.#saldo < 0  ? "Negativo" : 'Positivo'
  }
  get numConta() {
  return this.#numConta;
    }
    get saldo() {
  return this.#saldo;
    }
  get titular() {
  return this.#titular;
}
    set titular(novoTitular) {
  if (!novoTitular) {
    throw new Error("Titular inválido");
  }
  this.#titular = novoTitular;
}
  
  depositar(valor){
    if (valor <= 0) {
  throw new Error("Valor inválido");
    }
    else{
       const saldo_atualizado = this.#saldo += valor
        console.log(`Seu novo saldo é: ${saldo_atualizado}`)
    }
  }

  sacar(valor) {
  if (valor <= 0) {
    throw new Error("Valor inválido");
  }

  if (valor > this.saldoTotal) {
    throw new Error("Saldo insuficiente");
  }

  this.#saldo -= valor;

  return this.#saldo;
}

toString() {
    return `Conta: ${this.#numConta} | Titular: ${this.#titular} | Saldo: ${this.#saldo} | Limite: ${this.#limCheque}`;
  }
}

const conta_aluno = new ContaCorrente( 2627981,"Jv bunitu");


console.log(conta_aluno.saldoTotal);
console.log(conta_aluno.statusConta);

// conta_aluno.depositar(-1);
conta_aluno.depositar(1);
console.log(conta_aluno.saldoTotal);

conta_aluno.sacar(1)
conta_aluno.sacar(400)


console.log(conta_aluno.toString())
console.log(conta_aluno.statusConta);