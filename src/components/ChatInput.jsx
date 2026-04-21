import { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
    const [input, setInput] = useState("");

    const handleSend = () => {
       
        if (!input || disabled) return;
        onSend(input);
        setInput("");
    };

    return (
        <div className="flex gap-2 mt-4 border-t pt-3">
            <input
                className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={disabled ? "AI đang trả lời..." : "Nhập câu hỏi..."}
                disabled={disabled}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
                onClick={handleSend}
                disabled={disabled}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                {disabled ? "..." : "Gửi"}
            </button>
        </div>
    );
}