const { fetchUser } = require("../userService");

describe("Testes de UserService", () => {
  test("retorna usuário existente", async () => {
    const user = await fetchUser(1);
    expect(user).toEqual({ id: 1, name: "Alice" });
  });

  test("lança erro para usuário inexistente", async () => {
    await expect(fetchUser(99)).rejects.toThrow("Usuário não encontrado");
  });
});