
import type { ChatResponse } from "../interfaces/ChatResponse";

export async function sendMessage(message: string): Promise<ChatResponse> {

    const data = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
    });

    if (!data.ok) {
        throw new Error("Error al enviar el mensaje");
    }

    const res: ChatResponse = await data.json();

    return res;
}