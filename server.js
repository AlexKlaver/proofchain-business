const express = require("express");
const { Block, Blockchain } = require("./blockchain");

const app = express();
const PORT = 5000;
const MAX_DATA_LENGTH = 2048;

const myBlockchain = new Blockchain();

app.use(express.json({ limit: "100kb" }));
app.use(express.static("public"));

// База данных пользователей (пока просто в памяти)
let users = {
  "demo-user": { balance: 500, subscription: "free" },
};

// Проверка платежа
function checkPayment(userId, cost = 100) {
  if (users[userId] && users[userId].balance >= cost) {
    users[userId].balance -= cost;
    return true;
  }
  return false;
}

app.get("/api/chain", (req, res) => {
  res.json({
    chain: myBlockchain.chain,
    length: myBlockchain.chain.length,
    difficulty: myBlockchain.difficulty,
  });
});

app.post("/api/add-block", (req, res) => {
  const { data } = req.body;

  if (!data) {
    return res.status(400).json({ error: "Data is required" });
  }

  const dataString = JSON.stringify(data);
  if (dataString.length > MAX_DATA_LENGTH) {
    return res.status(400).json({
      error: `Data too large. Maximum ${MAX_DATA_LENGTH} characters allowed.`,
    });
  }

  const newBlock = new Block(Date.now(), data);
  myBlockchain.addBlock(newBlock);

  res.json({
    message: "Block added successfully",
    block: newBlock,
    chainLength: myBlockchain.chain.length,
  });
});

app.get("/api/validate", (req, res) => {
  const isValid = myBlockchain.isChainValid();
  res.json({
    isValid,
    message: isValid ? "Blockchain is valid" : "Blockchain is invalid",
  });
});

// Платные услуги - фиксация авторства
app.post("/api/register-proof", (req, res) => {
  console.log("Received registration request:", req.body);

  const { userId, creativeWork, description } = req.body;

  if (!userId || !creativeWork) {
    return res.status(400).json({ error: "Заполните все поля" });
  }

  // Проверяем хватает ли денег (100 рублей)
  if (!checkPayment(userId, 100)) {
    return res
      .status(402)
      .json({ error: "Недостаточно средств. Пополните баланс." });
  }

  // Фиксируем в блокчейне
  const timestamp = new Date().toISOString();
  const proofData = {
    type: "copyright_proof",
    userId: userId,
    creativeWork: creativeWork,
    description: description,
    timestamp: timestamp,
    cost: 100,
  };

  console.log("Adding to blockchain:", proofData);

  // Добавляем в блокчейн
  const newBlock = new Block(Date.now(), proofData);
  myBlockchain.addBlock(newBlock);

  res.json({
    success: true,
    message: "Авторство зафиксировано в блокчейне!",
    cost: 100,
    balance: users[userId].balance,
    blockHash: myBlockchain.getLatestBlock().hash,
    timestamp: timestamp,
  });
});

// Пополнение баланса
app.post("/api/add-balance", (req, res) => {
  const { userId, amount } = req.body;

  if (!users[userId]) {
    users[userId] = { balance: 0, subscription: "free" };
  }

  users[userId].balance += parseInt(amount);

  res.json({
    success: true,
    message: `Баланс пополнен на ${amount} рублей`,
    newBalance: users[userId].balance,
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Blockchain server running on port ${PORT}`);
});
