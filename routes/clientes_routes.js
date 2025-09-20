import { Router } from "express";
import {
  listarClientes,
  criarCliente,
} from "../controller/clientes_controller.js";
const router = Router();

router.get("/", async (req, res) => {
  const cliente = await listarClientes();
  res.json(cliente);
});

router.post("/", async (req, res) => {
  const cliente = req.body;
  await criarCliente(cliente);
  res.send(`Cliente ${cliente.nome} adicionado com sucesso!`);
});

export default router;
