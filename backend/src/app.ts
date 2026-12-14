import express from "express";
import cors from "cors"
import chatRoutes from "./routes/chat.routes.js";

const app = express();


//Permitimos a traves de CORS acceso desde :5173 que es vite
app.use(cors({
    origin:'https://chatbotgian.netlify.app'
}))

// Permite recibir JSON en el body de las solicitudes
app.use(express.json());

// Registramos las rutas del chat
app.use("/api/chat", chatRoutes);

// Ruta sencilla para comprobar que el servidor funciona
app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

export default app;