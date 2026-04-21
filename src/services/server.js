import ChatBox from "../features/chat/ChatBox";
import Sidebar from "../components/Sidebar";
import ResultPanel from "../components/ResultPanel";

export default function ChatPage() {
    return (
        <div className="flex h-screen bg-gray-100">
            
            {/* Sidebar */}
            <div className="w-64">
                <Sidebar />
            </div>

            {/* Chat */}
            <div className="flex-1 flex flex-col bg-white">
                <div className="p-4 border-b text-xl font-semibold shadow-sm">
                    AI Nutrition Assistant
                </div>
                <ChatBox />
            </div>

            {/* Result */}
            <div className="w-80">
                <ResultPanel />
            </div>
        </div>
    );
}