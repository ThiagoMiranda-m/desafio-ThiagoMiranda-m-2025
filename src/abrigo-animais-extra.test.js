import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais - Casos extras', () => {

  test('Gato deve ir para o abrigo se as duas pessoas conseguirem', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', 'BOLA,LASER', 'Mimi'
    );
    expect(resultado.lista).toEqual(['Mimi - abrigo']);
    expect(resultado.erro).toBeFalsy();
  });

  test('Cão deve ir para o abrigo se as duas pessoas conseguirem', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,BOLA', 'Rex'
    );
    expect(resultado.lista).toEqual(['Rex - abrigo']);
    expect(resultado.erro).toBeFalsy();
  });

  test('Pessoa não pode adotar mais de três animais (teste correto do limite)', () => {
    // aqui apenas a pessoa 1 tem todos os brinquedos; pessoa 2 só tem NOVELO então não consegue adotar.
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,CAIXA,NOVELO', // pessoa 1: pode adotar
      'NOVELO',                       // pessoa 2: não consegue adotar a maioria
      'Rex,Mimi,Bola,Bebe,Zero,Fofo'  // ordem de consideração
    );

    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Mimi - pessoa 1');
    expect(resultado.lista).toContain('Bola - pessoa 1');

  
    expect(resultado.lista).toContain('Bebe - abrigo');
    expect(resultado.lista).toContain('Fofo - abrigo');
    expect(resultado.lista).toContain('Zero - abrigo');

    expect(resultado.erro).toBeFalsy();
  });

  test('Loco deve ficar no abrigo se não tiver companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', 'SKATE,RATO', 'Loco'
    );
    expect(resultado.lista).toEqual(['Loco - abrigo']);
    expect(resultado.erro).toBeFalsy();
  });

  test('Loco pode sair do abrigo se tiver outro animal junto', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO,BOLA', 'NOVELO', 'Loco,Rex'
    );
    expect(resultado.lista).toContain('Loco - pessoa 1');
    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.erro).toBeFalsy();
  });

});
