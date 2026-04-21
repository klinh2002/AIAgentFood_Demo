import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

export const useStore = create((set, get) => ({
     messages: [],
    chats: [],
    currentChatId: null,
    userId: null,
    result: null,
    isLoading: false,

    addMessage: (message) => {
        const newMessage = {
            id: `${Date.now()}-${Math.random()}-${performance.now()}`,  // 组合确保唯一
            ...message
        };
        set((state) => ({
            messages: [...state.messages, newMessage]
        }));
    },

    updateMessage: (id, updates) => {
        set((state) => ({
            messages: state.messages.map(m => 
                m.id === id ? { ...m, ...updates } : m
            )
        }));
    },

    setResult: (result) => set({ result }),
    setIsLoading: (loading) => set({ isLoading: loading }),
    
    newChat: () => {
        set({ 
            messages: [], 
            currentChatId: Date.now(),
            result: null 
        });
    },

    loadChat: (chat) => {
        set({ 
            messages: chat.messages,
            currentChatId: chat.id,
            result: chat.result || null
        });
    },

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