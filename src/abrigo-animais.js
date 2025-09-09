class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex:   { tipo: 'cão',     brinquedos: ['RATO','BOLA'] },
      Mimi:  { tipo: 'gato',    brinquedos: ['BOLA','LASER'] },
      Fofo:  { tipo: 'gato',    brinquedos: ['BOLA','RATO','LASER'] },
      Zero:  { tipo: 'gato',    brinquedos: ['RATO','BOLA'] },
      Bola:  { tipo: 'cão',     brinquedos: ['CAIXA','NOVELO'] },
      Bebe:  { tipo: 'cão',     brinquedos: ['LASER','RATO','BOLA'] },
      Loco:  { tipo: 'jabuti',  brinquedos: ['SKATE','RATO'] }
    };

    this.brinquedosValidos = ['RATO','BOLA','LASER','CAIXA','NOVELO','SKATE'];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const lista1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const lista2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const ordem = ordemAnimais.split(',').map(a => a.trim());

    // valida duplicados
    if (new Set(ordem).size !== ordem.length || !ordem.every(a => this.animais[a])) {
      return { erro: 'Animal inválido' };
    }
    if (new Set(lista1).size !== lista1.length || new Set(lista2).size !== lista2.length) {
      return { erro: 'Brinquedo inválido' };
    }
    if (![...lista1, ...lista2].every(b => this.brinquedosValidos.includes(b))) {
      return { erro: 'Brinquedo inválido' };
    }

    let adotados = { 1: [], 2: [] };
    let resultado = {};

    const subsequencia = (necessarios, lista) => {
      let i = 0;
      for (let b of lista) {
        if (b === necessarios[i]) i++;
        if (i === necessarios.length) return true;
      }
      return false;
    };

    for (let animalNome of ordem) {
      const { tipo, brinquedos } = this.animais[animalNome];
      let pessoa1Ok = tipo === 'jabuti'
        ? brinquedos.every(b => lista1.includes(b))
        : subsequencia(brinquedos, lista1);
      let pessoa2Ok = tipo === 'jabuti'
        ? brinquedos.every(b => lista2.includes(b))
        : subsequencia(brinquedos, lista2);

      let escolhido = 'abrigo';

      if (pessoa1Ok && !pessoa2Ok && adotados[1].length < 3) escolhido = 'pessoa 1';
      else if (pessoa2Ok && !pessoa1Ok && adotados[2].length < 3) escolhido = 'pessoa 2';
      else if (pessoa1Ok && pessoa2Ok) {
        if (tipo === 'gato') escolhido = 'abrigo';
        else escolhido = 'abrigo'; // regra 4
      }

      resultado[animalNome] = escolhido;
      if (escolhido === 'pessoa 1') adotados[1].push(animalNome);
      if (escolhido === 'pessoa 2') adotados[2].push(animalNome);
    }

    if (resultado['Loco'] && resultado['Loco'] !== 'abrigo') {
      let dono = resultado['Loco'];
      let companheiro = Object.values(resultado).some((v, idx) => idx !== 'Loco' && v === dono);
      if (!companheiro) resultado['Loco'] = 'abrigo';
    }

    return {
      lista: Object.keys(resultado)
        .sort()
        .map(nome => `${nome} - ${resultado[nome]}`)
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };

