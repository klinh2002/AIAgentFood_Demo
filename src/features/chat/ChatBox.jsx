import { useState } from "react";
import ChatBubble from "../../components/ChatBubble";
import ChatInput from "../../components/ChatInput";
import { useStore } from "../../store/useStore";
import { sendMessageStream } from "../../services/chatService";

export default function ChatBox() {
    const {
        messages,
        addMessage,
        setResult,
        setIsLoading,
        updateMessage
    } = useStore();

    const [streamingMessageId, setStreamingMessageId] = useState(null);

    const handleSend = async (text) => {

        // 1. 用户消息（不变）
        addMessage({ role: "user", text });

        // 2. 创建 bot 消息
        const botMessageId = Date.now();

        addMessage({
            id: botMessageId,
            role: "bot",
            text: "",
            isStreaming: true
        });

        setStreamingMessageId(botMessageId);
        setIsLoading(true);

        let fullReply = "";

        try {
            await sendMessageStream(
                text,

                // ========================
                // 3. 流式更新（只拼字符串）
                // ========================
                (chunk) => {
                    fullReply += chunk;

                    updateMessage(botMessageId, {
                        text: fullReply
                    });
                },

                // ========================
                // 4. 完成回调（只在这里做结构化解析）
                // ========================
                () => {

                    updateMessage(botMessageId, {
                        text: fullReply,
                        isStreaming: false
                    });

                    // ❗只做一次解析（安全）
                    try {
                        const cleaned = fullReply
                            .replace(/```json/g, "")
                            .replace(/```/g, "")
                            .trim();

                        let parsed = null;

                        if (cleaned.startsWith("{") || cleaned.startsWith("[")) {
                            parsed = JSON.parse(cleaned);
                        }

                        setResult(parsed);

                    } catch (e) {
                        console.warn("parse failed:", e.message);
                        setResult(null);
                    }

                    setIsLoading(false);
                    setStreamingMessageId(null);
                },

                // ========================
                // 5. error
                // ========================
                (error) => {
                    console.error(error);

                    updateMessage(botMessageId, {
                        text: "❌ Lỗi kết nối server",
                        isStreaming: false
                    });

                    setIsLoading(false);
                    setStreamingMessageId(null);
                }
            );
        } catch (error) {
            console.error(error);

            updateMessage(botMessageId, {
                text: "❌ Lỗi kết nối server",
                isStreaming: false
            });

            setIsLoading(false);
            setStreamingMessageId(null);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white">

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 bg-gradient-to-b from-gray-50 to-white">
                {messages.map((m, i) => (
                    <ChatBubble
                        key={m.id || i}
                        role={m.role}
                        text={m.text}
                        isStreaming={m.isStreaming}
                    />
                ))}
            </div>

            <ChatInput
                onSend={handleSend}
                disabled={streamingMessageId !== null}
            />
        </div>
    );
}