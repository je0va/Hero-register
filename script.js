class Hero {
  constructor(nome, claseRPG, vidaMaxima) {
    this.nome = nome;
    this.classeRPG = claseRPG;
    this.vidaMaxima = Number(vidaMaxima);
    this.nivel = 1;
    this.estado = this.vidaMaxima < 1 ? "desmaiado" : "ok";
    const mapeamento = {
      guerreiro: "Golpeou com a espada",
      mago: "Lançou magia",
      arqueiro: "Lançou uma flecha",
    };
    this.ataque = mapeamento[this.classeRPG] || "Ataque genérico";
  }
  exibirStatus(e) {
    return this;
  }
  treinar() {
    this.vidaMaxima += 20;
    this.nivel++;
    this.estado = this.vidaMaxima < 1 ? "desmaiado" : "ok";
  }
  atacar() {
    return this.ataque;
  }
  tomarDano(quantidade) {
    this.vidaMaxima -= Number(quantidade);
    this.estado = this.vidaMaxima < 1 ? "desmaiado" : "ok";
  }
}
