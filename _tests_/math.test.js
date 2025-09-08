const { soma, subtrai, multiplica, divide } = require("../math");

describe("Testes de funções matemáticas", () => {
  test("soma 2 + 3 = 5", () => {
    expect(soma(2, 3)).toBe(5);
  });

  test("subtrai 10 - 4 = 6", () => {
    expect(subtrai(10, 4)).toBe(6);
  });

  test("multiplica 3 * 7 = 21", () => {
    expect(multiplica(3, 7)).toBe(21);
  });

  test("divide 20 / 4 = 5", () => {
    expect(divide(20, 4)).toBe(5);
  });

  test("lança erro ao dividir por zero", () => {
    expect(() => divide(10, 0)).toThrow("Divisão por zero não permitida");
  });
});