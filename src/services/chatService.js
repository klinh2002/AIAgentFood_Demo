import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const sendMessage = async (message, userId) => {
    const res = await axios.post(`${API_URL}/chat`, {
        message
    });
    return res.data.reply;
};