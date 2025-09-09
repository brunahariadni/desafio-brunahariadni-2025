class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    this.brinquedosValidos = new Set([
      'RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'
    ]);
  }

  validaBrinquedos(brinquedos) {
    const brinquedosArray = brinquedos.split(',').map(b => b.trim());
    const brinquedosSet = new Set(brinquedosArray);

    if (brinquedosSet.size !== brinquedosArray.length) {
      return false;
    }

    return brinquedosArray.every(b => this.brinquedosValidos.has(b));
  }

  temBrinquedosNaOrdem(brinquedosPessoa, brinquedosAnimal) {
    const brinquedos = brinquedosPessoa.split(',').map(b => b.trim());
    let posicaoAtual = 0;

    for (const brinquedo of brinquedos) {
      if (brinquedo === brinquedosAnimal[posicaoAtual]) {
        posicaoAtual++;
        if (posicaoAtual === brinquedosAnimal.length) {
          return true;
        }
      }
    }
    return false;
  }

  podeAdotarLoco(pessoa, animaisAdotados) {
    const brinquedos = pessoa.split(',').map(b => b.trim());
    const brinquedosLoco = new Set(this.animais.Loco.brinquedos);
    return animaisAdotados.length > 0 && brinquedos.some(b => brinquedosLoco.has(b));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    if (!this.validaBrinquedos(brinquedosPessoa1) || !this.validaBrinquedos(brinquedosPessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());
    const animaisSet = new Set(animaisOrdem);

    if (animaisSet.size !== animaisOrdem.length || 
        !animaisOrdem.every(a => this.animais[a])) {
      return { erro: 'Animal inválido' };
    }

    const resultado = [];
    const animaisAdotadosPessoa1 = [];
    const animaisAdotadosPessoa2 = [];

    for (const nomeAnimal of animaisOrdem) {
      const animal = this.animais[nomeAnimal];
      let podeIrPessoa1 = false;
      let podeIrPessoa2 = false;

      if (nomeAnimal === 'Loco') {
        podeIrPessoa1 = this.podeAdotarLoco(brinquedosPessoa1, animaisAdotadosPessoa1);
        podeIrPessoa2 = this.podeAdotarLoco(brinquedosPessoa2, animaisAdotadosPessoa2);
      } else {
        podeIrPessoa1 = this.temBrinquedosNaOrdem(brinquedosPessoa1, animal.brinquedos);
        podeIrPessoa2 = this.temBrinquedosNaOrdem(brinquedosPessoa2, animal.brinquedos);
      }

      if (animaisAdotadosPessoa1.length >= 3) podeIrPessoa1 = false;
      if (animaisAdotadosPessoa2.length >= 3) podeIrPessoa2 = false;

      let destino = '- abrigo';
      if (podeIrPessoa1 && !podeIrPessoa2) {
        destino = '- pessoa 1';
        animaisAdotadosPessoa1.push(nomeAnimal);
      } else if (!podeIrPessoa1 && podeIrPessoa2) {
        destino = '- pessoa 2';
        animaisAdotadosPessoa2.push(nomeAnimal);
      }

      resultado.push(`${nomeAnimal} ${destino}`);
    }

    return { lista: resultado.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
