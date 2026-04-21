import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// 非流式（保留原功能）
export const sendMessage = async (message, userId) => {
    const res = await axios.post(`${API_URL}/chat`, {
        message
    });
    return res.data.reply;
};

export const sendMessageStream = async (message, onChunk, onComplete, onError) => {
    try {
        const response = await fetch(`${API_URL}/chat/stream`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                onComplete && onComplete();
                break;
            }

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || "";

            for (const line of lines) {
                // 不要 trim 整行，保留空格
                if (line.startsWith('data:')) {
                    let content = line.substring(5);  // 去掉 "data:" 前缀
                    // 不要 trim！保留原样
                    if (content === '[DONE]') continue;
                    if (content !== undefined) {
                        console.log("发送内容:", JSON.stringify(content));  // 查看空格是否保留
                        onChunk && onChunk(content);
                    }
                }
            }
        }
    } catch (error) {
        console.error("Stream error:", error);
        onError && onError(error);
    }
};