import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

export const useStore = create((set, get) => ({
    messages: [],
    result: null,
    chats: [],
    currentChatId: null,

    // ➕ thêm message
    addMessage: (msg) =>
        set((state) => ({
            messages: [...state.messages, msg]
        })),

    // 📊 set result
    setResult: (data) => set({ result: data }),

    // 🆕 tạo chat mới
    newChat: () => {
        const { messages, result, chats, currentChatId } = get();

        // 👉 nếu đang ở chat mới → lưu lại
        if (messages.length > 0 && !currentChatId) {
            const newChat = {
                id: uuidv4(),
                title: messages[0]?.text || "Chat",
                messages,
                result
            };

            set({
                chats: [newChat, ...chats]
            });
        }

        // 👉 reset màn hình
        set({
            messages: [],
            result: null,
            currentChatId: null
        });
    },

    // 📂 load chat cũ
    loadChat: (chat) =>
        set({
            messages: chat.messages,
            result: chat.result,
            currentChatId: chat.id
        }),

    // 🔥 update chat đang mở (giống ChatGPT)
    updateChat: () => {
        const { chats, currentChatId, messages, result } = get();

        if (!currentChatId) return;

        const updatedChats = chats.map((chat) =>
            chat.id === currentChatId
                ? { ...chat, messages, result }
                : chat
        );

        set({ chats: updatedChats });
    }
}));