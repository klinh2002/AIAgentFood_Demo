import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { parseAIResponse } from "../utils/parser";
import StructuredMessage from "./StructuredMessage";

export default function ChatBubble({ role, text, isStreaming }) {

    // ✅ 只在 AI + 非流式时解析
    let parsed = null;

    if (role === "bot" && !isStreaming) {
        parsed = parseAIResponse(text);
    }

    return (
        <div className={`flex my-2 ${role === "user" ? "justify-end" : "justify-start"}`}>
            <div
                className={`px-4 py-3 rounded-2xl shadow-sm max-w-3xl
                ${role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-800"}`}
            >

                {/* 👤 用户 */}
                {role === "user" && (
                    <p className="whitespace-pre-wrap break-words">{text}</p>
                )}

                {/* 🤖 AI */}
                {role === "bot" && (
                    <>
                        {/* ✅ 结构化 JSON */}
                        {parsed ? (
                            <StructuredMessage data={parsed} />
                        ) : (
                            // ✅ fallback markdown
                            <div className="prose prose-sm max-w-none">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {text}
                                </ReactMarkdown>

                                {isStreaming && (
                                    <span className="ml-1 animate-pulse text-gray-400">
                                        ▊
                                    </span>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}