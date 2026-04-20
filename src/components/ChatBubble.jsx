export default function ChatBubble({ role, text }) {
    return (
        <div className={`flex my-2 ${role === "user" ? "justify-end" : "justify-start"}`}>
            <div
                className={`px-4 py-2 rounded-2xl max-w-xs text-sm shadow
                ${role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-800"}`}
            >
                {text}
            </div>
        </div>
    );
}