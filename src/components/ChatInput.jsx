import { useState } from "react";

export default function ChatInput({ onSend }) {
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input) return;
        onSend(input);
        setInput("");
    };

    return (
        <div className="flex gap-2 mt-4 border-t pt-3">
            <input
                className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Nhập câu hỏi..."
            />
            <button
                onClick={handleSend}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-lg"
            >
                Gửi
            </button>
        </div>
    );
}