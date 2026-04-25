const repo = require("./src/repository");

(async () => {
console.log(await repo.findAll());
const p = await repo.create({ name: "Test", price: 10, stock: 1, category: "misc" });
console.log("Créé :", p);
await repo.remove(p.id);
})();