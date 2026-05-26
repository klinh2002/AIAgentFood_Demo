import {
    OpenAIChatProvider,
    XRequest,
} from '@ant-design/x-sdk';

export const CHAT_API_URL =
    import.meta.env.VITE_CHAT_API_URL ??
    'http://localhost:8080/api/chat';

export const createChatProvider = () =>
    new OpenAIChatProvider({
        request: XRequest(CHAT_API_URL, {
            manual: true,
            params: {
                stream: true,
            },
        }),
    });

export const uploadFile = async (file: File) => {
    const formData = new FormData();

    formData.append('file', file);

    const res = await fetch(
        'http://localhost:8080/api/upload',
        {
            method: 'POST',
            body: formData,
        },
    );

    if (!res.ok) {
        throw new Error('上传失败');
    }

    return await res.text();
};
