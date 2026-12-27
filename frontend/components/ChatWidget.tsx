"use client";
import { useState } from "react";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
        <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-stone-900 text-white shadow-lg hover:bg-stone-700"
        >
        {isOpen ? "✕" : "💬"}
        </button>
        {isOpen && (
            <div className="fixed bottom-24 right-6 z-50 flex h-96 w-80 flex-col rounded-lg border border-stone-200 bg-white shadow-xl">
                <div className="border-b border-stone-200 p-4">
                <h3 className="font-medium">Ask about my work</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 text-sm text-stone-500">
                Messages will appear here.
                </div>
                <div className="border-t border-stone-200 p-3">
                <input
                    type="text"
                    placeholder="Type a message..."
                    className="w-full rounded border border-stone-300 px-3 py-2 text-sm"
                    disabled
                />
                </div>
            </div>
        )}
        </>
    );
}