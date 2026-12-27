"use client"

import { useEffect, useRef, useState } from "react"
import {
    ChatProvider,
    ChatMessages,
    ChatComposer,
} from "@/components/ui/chat"
import type { ChatMessageData } from "@/components/ui/chat"
import { useRouter } from "next/navigation"
import { ChatHeader } from "@/components/ui/chat"

const VISITOR_ID = "visitor"
const ASSISTANT_ID = "assistant"
const CURRENT_USER = { id: VISITOR_ID, name: "You" }

type HistoryMessage = { role: "user" | "assistant"; content: string }

type ChatApiResponse = {
    answer: string
    source_chunks: { id: string; text: string }[]
    show_contact?: boolean
}

function toChatMessage(
    role: "user" | "assistant",
    content: string,
    seed: number
    ): ChatMessageData {
        return {
            id: `${role}-${seed}-${Math.random().toString(36).slice(2)}`,
            senderId: role === "user" ? VISITOR_ID : ASSISTANT_ID,
            senderName: role === "user" ? "You" : "Portfolio Assistant",
            text: content,
            // No real timestamps from the backend yet — fake incrementing ones
            // just to preserve order for grouping/sorting.
            timestamp: Date.now() - (1000 - seed) * 1000,
        }
    }

export default function ChatPage() {
    const [sessionId, setSessionId] = useState("")
    const [messages, setMessages] = useState<ChatMessageData[]>([])
    const [loading, setLoading] = useState(false)
    const [showContact, setShowContact] = useState(false)
    const seedRef = useRef(0)
    const router = useRouter()

    // Mount-once: get or create the session id
    useEffect(() => {
    const existing = localStorage.getItem("chat_session_id")
    if (existing) {
        setSessionId(existing)
    } else {
        const id = crypto.randomUUID()
        localStorage.setItem("chat_session_id", id)
        setSessionId(id)
    }
    }, [])

    // Runs once sessionId is available: restore history
    useEffect(() => {
        if (!sessionId) return
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/history?session_id=${sessionId}`)
        .then((res) => res.json())
        .then((data: { messages: HistoryMessage[] }) => {
            const restored = data.messages.map((m) =>
            toChatMessage(m.role, m.content, seedRef.current++)
            )
            setMessages(restored)
        })
        .catch(() => {
            // no history yet / endpoint unreachable — start empty, not fatal
        })
    }, [sessionId])

    const handleSend = async (text: string) => {
        setMessages((prev) => [...prev, toChatMessage("user", text, seedRef.current++)])
        setLoading(true)
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: text, session_id: sessionId }),
        })
        const data: ChatApiResponse = await res.json()
        setMessages((prev) => [
            ...prev,
            toChatMessage("assistant", data.answer, seedRef.current++),
        ])
        setShowContact(data.show_contact ?? false)
        } catch {
        setMessages((prev) => [
            ...prev,
            toChatMessage(
            "assistant",
            "Something went wrong reaching the server. Try again in a moment.",
            seedRef.current++
            ),
        ])
        } finally {
            setLoading(false)
        }
    }

  return (
    <ChatProvider currentUser={CURRENT_USER} theme="lunar">
      <div className="flex h-screen flex-col">
        <ChatHeader
            title="Juniel's Portfolio Assistant"
            subtitle="Ask about my experience"
            onBack={() => router.push("/")}
        />
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
            <h1 className="text-3xl font-semibold text-[var(--chat-text-primary)]">
              Hi, I'm Juniel's portfolio assistant
            </h1>
            <p className="text-[15px] text-[var(--chat-text-secondary)]">
              Ask me about his experience, or paste a job description to see if it's a fit.
            </p>
          </div>
        ) : (
          <ChatMessages
            messages={messages}
            typingUsers={loading ? [{ id: ASSISTANT_ID, name: "Portfolio Assistant" }] : []}
          />
        )}

        {showContact && (
          <div className="border-t border-[var(--chat-border)] bg-[var(--chat-accent-soft)] px-4 py-2 text-center text-[13px] text-[var(--chat-text-secondary)]">
            Want to talk directly? Reach me at{" "}
            <a href="mailto:junielgarcia.03@gmail.com" className="underline">
              junielgarcia.03@gmail.com
            </a>{" "}
            or{" "}
            <a
              href="https://www.linkedin.com/in/juniel-garcia-2a12751b2"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              LinkedIn
            </a>
            .
          </div>
        )}

        <ChatComposer
          onSend={handleSend}
          disabled={loading}
          placeholder="Ask about my experience, or paste a job description..."
        />
      </div>
    </ChatProvider>
  )
}