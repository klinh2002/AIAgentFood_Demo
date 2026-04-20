import ChatBubble from "../../components/ChatBubble";
import ChatInput from "../../components/ChatInput";
import { useStore } from "../../store/useStore";
import { sendMessage } from "../../services/chatService";
import { parseAIResponse } from "../../utils/parser";

export default function ChatBox() {
    const { messages, addMessage, userId, setResult } = useStore();

    const handleSend = async (text) => {
        // 1. user message
        addMessage({ role: "user", text });

        try {
            // 2. call API
            const reply = await sendMessage(text, userId);

            // 3. bot message
            addMessage({ role: "bot", text: reply });

            // 4. parse AI
            const parsed = parseAIResponse(reply);

            // 5. lưu result
            setResult(parsed);

        } catch (error) {
            console.error(error);
            addMessage({
                role: "bot",
                text: "Lỗi kết nối server"
            });
        }
    };

    return (
        <div className="flex flex-col h-full p-4">
            <div className="flex-1 overflow-y-auto space-y-2">
                {messages.map((m, i) => (
                    <ChatBubble key={i} {...m} />
                ))}
            </div>

            <ChatInput onSend={handleSend} />
        </div>
    );
}