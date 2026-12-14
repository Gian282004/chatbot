import { useRef, useState } from "react";
import "./App.css";
import type { Messages } from "./interfaces/Messages";
import { sendMessage } from "./services/chatbot";
import { useScrollDown } from "./hooks/useScrollDown";

function App() {
    const [messages, setMessages] = useState<Messages[]>([]);
    const [toast, setToast] = useState(false);
    const [input, setInput] = useState("");
    const [Loading, setLoading] = useState(false)
    const messagesContainer = useRef<HTMLDivElement>(null)
    const { showArrow, scrollToBottom } =
        useScrollDown(messagesContainer, messages);

    function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            event.currentTarget.form?.requestSubmit()
        }

    }


    const textareaRef = useRef<HTMLTextAreaElement>(null);

    function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setInput(e.target.value);
        const textarea = textareaRef.current;
        if (!textarea) return;
        textarea.style.height = "auto";
        textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;

        textarea.style.overflowY =
            textarea.scrollHeight > 200 ? 'auto' : 'hidden'

    }



    async function updateList(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!input.trim()) return;

        const message = input;
        setLoading(true)

        setMessages(prev => [
            ...prev,
            { role: "user", content: message }
        ]);

        setInput("");

        try {
            const res = await sendMessage(message);
            if (res.contextReset) {
                setToast(true)
                setMessages([
                    { role: "user", content: message },
                    { role: "assistant", content: res.response }
                ]);
                setTimeout(() => {
                    setToast(false)
                }
                    , 3000)
            }
            else{
                setMessages(prev => [
                ...prev,
                { role: "assistant", content: res.response }
            ]);
            }

          
        } catch (error) {
            console.error("Error al enviar el mensaje:", error);
        }
        setLoading(false)
    }

    return (
        <main className="page">
            <div className="chat-container">


                <div className="messages" ref={messagesContainer}>
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`message-row ${message.role}`}
                        >
                            <div className={`message-bubble ${message.role}`}>
                                <span className="message-role">
                                    {message.role === "user" ? "Vos" : "Asistente"}
                                </span>
                                <p>{message.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <form className="chat-form" onSubmit={updateList}>
                    <textarea
                        disabled={Loading}
                        onKeyDown={handleKeyDown}
                        ref={textareaRef}
                        value={input}
                        onChange={handleInput}
                        placeholder="Escribí tu mensaje..."
                    />

                </form>
                {showArrow && (
                    <button
                        type="button"
                        onClick={scrollToBottom}
                        className="scroll-down-button"
                    >
                        ↓
                    </button>
                )}
            </div>
            {toast && (
                <div className="toast-message">
                    Se reinició el contexto y los mensajes para optimizar los costos de la demo.
                </div>
            )}
        </main>
    );
}

export default App;