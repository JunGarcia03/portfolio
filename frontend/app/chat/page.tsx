"use client";

import { useState, useEffect } from "react";

export default function ChatPage() {
    const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId, setSessionId] = useState("");
    const [showContact, setShowContact] = useState(false);
    useEffect(() => {
    let id = localStorage.getItem("chat_session_id");
    if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem("chat_session_id", id);
    }
    setSessionId(id);
    }, []);

    useEffect(() => {
        if (!sessionId) return;
        (async () => {
            try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history?session_id=${sessionId}`);
            if (!res.ok) return;
            const data = await res.json() as { messages: { role: "user" | "assistant"; content: string }[] };
            setMessages(data.messages);
            } catch {
            // silently ignore
            }
        })();
    }, [sessionId]);
  
    async function handleSend() {
        if (!input.trim() || isLoading) return;

        const userMessage = input;
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setInput("");
        setIsLoading(true);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: userMessage, session_id: sessionId }),
            });

            if (!res.ok) throw new Error(`Request failed: ${res.status}`);

            const data = await res.json();
            setMessages((prev) => [...prev, { role: "assistant", content: data.answer }]);
            setShowContact(data.show_contact ?? false);
        } catch (err) {
            setMessages((prev) => [
            ...prev,
            { role: "assistant", content: "Something went wrong — try again in a moment." },
            ]);
        } finally {
            setIsLoading(false);
        }
     }

    return (
    <main className="mx-auto flex h-screen max-w-2xl flex-col px-6 py-10">
        <h1 className="text-2xl font-semibold">Ask about my work</h1>
        <p className="mt-2 text-stone-600">
        This is a small RAG-based assistant I built, grounded in my actual background and projects.
        </p>
        <div className="mt-6 flex-1 overflow-y-auto rounded-lg border border-stone-200 p-4">
        {messages.length === 0 && (
            <p className="text-sm text-stone-400">No messages yet — ask something below.</p>
        )}
        {messages.map((msg, i) => (
            <div key={i} className={`mb-3 max-w-[80%] rounded-lg px-4 py-2 text-sm ${msg.role === "user" ? "ml-auto bg-stone-900 text-white" : "mr-auto bg-stone-100 text-stone-800"}`}>
            {msg.content}
            </div>
        ))}
        {isLoading && <p className="text-sm text-stone-400">Thinking...</p>}
        </div>
        {showContact && (
        <div className="mt-4 rounded-lg border border-stone-300 bg-stone-50 p-3 text-sm text-stone-700">
            Want to talk further? Reach out directly:{" "}
            <a href="mailto:junielgarcia.03@gmail.com" className="underline">
            junielgarcia.03@gmail.com
            </a>{" "}
            or{" "}
            <a href="https://www.linkedin.com/in/juniel-garcia-2a12751b2" target="_blank" rel="noopener noreferrer" className="underline">
            LinkedIn
            </a>
            .
        </div>
        )}
        <div className="mt-4 flex gap-2">
        <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask a question..."
            className="flex-1 rounded border border-stone-300 px-4 py-3 text-sm"
            disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading} className="rounded bg-stone-900 px-5 py-3 text-sm text-white hover:bg-stone-700 disabled:opacity-50">
            Send
        </button>
        </div>
    </main>
    );
}