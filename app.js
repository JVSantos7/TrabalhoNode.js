import express from "express";
import clientesRoutes from "./routes/clientes_routes.js";

const app = express();
const PORT = 3000;
app.use(express.json());

app.use("/clientes", clientesRoutes);

app.listen(PORT, () => {
  console.log(`Server na porta ${PORT}`);
});


