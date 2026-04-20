import { useState } from "react";
import { useStore } from "../store/useStore";
import { sendMessage } from "../services/chatService";
import { parseAIResponse } from "../utils/parser";

export default function Sidebar() {
    const { 
        newChat, 
        chats, 
        loadChat, 
        currentChatId,
        addMessage,
        setResult
    } = useStore();

    const [loading, setLoading] = useState(false);

    const handleAction = async (type) => {
        let prompt = "";

        if (type === "meal") {
            prompt = "Tạo thực đơn ăn uống healthy trong 1 ngày";
        }

        if (type === "calo") {
            prompt = "Tính calo cho người giảm cân (60kg)";
        }

        if (type === "shopping") {
            prompt = "Tạo danh sách mua đồ ăn healthy trong 1 tuần";
        }

        setLoading(true);

        try {
            // user message
            addMessage({ role: "user", text: prompt });

            const reply = await sendMessage(prompt);

            // bot message
            addMessage({ role: "bot", text: reply });

            // parse result → đẩy sang ResultPanel
            const parsed = parseAIResponse(reply);
            setResult(parsed);

        } catch (err) {
            addMessage({ role: "bot", text: "❌ Lỗi gọi AI" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white p-4 flex flex-col">
            
            {/* NEW CHAT */}
            <button
                onClick={newChat}
                className="bg-blue-500 hover:bg-blue-600 transition p-2 rounded-lg mb-4 font-semibold"
            >
                + Chat mới
            </button>

            {/* ACTIONS */}
            <div className="text-sm mb-6">
                <p className="text-gray-400 mb-2">Chức năng</p>

                <div className="space-y-2">
                    <button
                        onClick={() => handleAction("meal")}
                        disabled={loading}
                        className="w-full text-left p-2 rounded hover:bg-gray-700 transition"
                    >
                        🥗 Tạo thực đơn
                    </button>

                    <button
                        onClick={() => handleAction("calo")}
                        disabled={loading}
                        className="w-full text-left p-2 rounded hover:bg-gray-700 transition"
                    >
                        🔥 Tính calo
                    </button>

                    <button
                        onClick={() => handleAction("shopping")}
                        disabled={loading}
                        className="w-full text-left p-2 rounded hover:bg-gray-700 transition"
                    >
                        🛒 Danh sách mua
                    </button>
                </div>
            </div>

            {/* LOADING */}
            {loading && (
                <div className="text-xs text-blue-400 mb-3 animate-pulse">
                    AI đang xử lý...
                </div>
            )}

            {/* HISTORY */}
            <div className="flex-1 overflow-y-auto">
                <p className="text-gray-400 mb-2">Lịch sử</p>

                <div className="space-y-2">
                    {chats.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => loadChat(chat)}
                            className={`
                                p-2 rounded cursor-pointer text-sm transition
                                ${currentChatId === chat.id 
                                    ? "bg-blue-500" 
                                    : "bg-gray-800 hover:bg-gray-700"}
                            `}
                        >
                            {chat.title}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}