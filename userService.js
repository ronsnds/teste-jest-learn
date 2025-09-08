function fetchUser(id) {
  const fakeDB = {
    1: { id: 1, name: "Alice" },
    2: { id: 2, name: "Bob" },
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fakeDB[id]) resolve(fakeDB[id]);
      else reject(new Error("Usuário não encontrado"));
    }, 300);
  });
}

module.exports = { fetchUser };