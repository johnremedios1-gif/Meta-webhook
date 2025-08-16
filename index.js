import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Cambia este token por el que usarás en Meta
const VERIFY_TOKEN = "TOKEN_DE_VERIFICACION";

// ✅ Ruta para verificación inicial de Meta
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("✅ Webhook verificado correctamente");
    res.status(200).send(challenge); // devuelve el hub.challenge exacto
  } else {
    console.log("❌ Falló la verificación del webhook");
    res.sendStatus(403);
  }
});

// ✅ Ruta para recibir mensajes (opcional)
app.post("/webhook", (req, res) => {
  console.log("📩 Mensaje recibido:", JSON.stringify(req.body, null, 2));
  res.sendStatus(200); // responde a Meta que se recibió
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});