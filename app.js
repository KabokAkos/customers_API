import express from "express";

const PORT = 3000;
const app = express();

app.use(express.json());

let customers = [
    { id: 1, name: "András", email: "andrasvagyok@gmail.com" },
    { id: 2, name: "Béla", email: "belavagyok@gmail.com" },
    { id: 3, name: "István", email: "istvanvagyok@gmail.com" },
    { id: 4, name: "Gusztáv", email: "gusztavvagyok@gmail.com" },
    { id: 5, name: "Dzseferzon", email: "dzseferzonvagyok@gmail.com" },
  ];
  

// GET
app.get("/customers", (req, res) => {
  res.json(customers);
});

// GET
app.get("/customers/:id", (req, res) => {
  const id = +req.params.id;
  const [customer] = customers.filter((customer) => customer.id === id);
  if (!customer) {
    return res.status(404).json({ message: "Customer not found" });
  }
  res.status(200).json(customer);
});

// POST
app.post("/customers", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const id = customers.length ? customers[customers.length - 1].id + 1 : 1;
  const customer = { id, name, email };
  customers.push(customer);
  res.status(201).json(customer);
});

// PUT
app.put("/customers/:id", (req, res) => {
  const id = +req.params.id;
  const customer = customers.find((customer) => customer.id === id);
  if (!customer) {
    return res.status(404).json({ message: "Customer not found" });
  }

  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const index = customers.indexOf(customer);
  customers[index] = { id, name, email };

  res.status(200).json(customers[index]);
});

// DELETE
app.delete("/customers/:id", (req, res) => {
  const id = +req.params.id;
  customers = customers.filter((customer) => customer.id !== id);
  res.status(200).json({ message: "Deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server runs on http://localhost:${PORT}`);
});
