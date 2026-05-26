import {
    UserOutlined,
    UploadOutlined,
    CloseOutlined,
} from '@ant-design/icons';

import {
    Bubble,
    Conversations,
    Sender,
    XProvider,
} from '@ant-design/x';

import type {
    BubbleListProps,
} from '@ant-design/x';

import XMarkdown from '@ant-design/x-markdown';

import { useXChat } from '@ant-design/x-sdk';

import {
    Avatar,
    Card,
    Button,
    Upload,
    Space,
} from 'antd';

import React, {
    useEffect,
    useMemo,
    useState,
} from 'react';

import {
    createChatProvider,
    uploadFile,
} from './service';

const WELCOME_TEXT =
    '🥗 Xin chào, tôi là chuyên gia dinh dưỡng AI của bạn';

const quickQuestions: string[] = [
    'Bữa tối giảm cân nên ăn gì?',
    'Gợi ý bữa sáng cho người bị axit uric cao',
    'Ăn gì để tăng cơ khi tập gym?',
    'Người bị tiểu đường nên ăn gì?',
    'Lập thực đơn giảm cân 1 tuần giúp tôi',
    'Ăn lẩu hôm nay có tốt cho sức khỏe không?',
    'Ức gà bao nhiêu calo?',
    'Ăn trái cây buổi tối có béo không?',
];

const STREAMING_ACTIVE = {
    hasNextChunk: true,
    enableAnimation: true,
};

const STREAMING_IDLE = {
    hasNextChunk: false,
    enableAnimation: true,
};

interface ParsedMessage {
    role: string;
    content: string;
    thinkContent?: string;
    displayContent?: string;
}

interface ConversationItem {
    key: string;
    label: string;
    group?: string;
    isDraft?: boolean;
}

const TypewriterTitle: React.FC = () => {
    const [index, setIndex] = useState(0);

    const done =
        index >= WELCOME_TEXT.length;

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((i) => {
                if (i >= WELCOME_TEXT.length) {
                    clearInterval(timer);

                    return i;
                }

                return i + 1;
            });
        }, 80);

        return () => clearInterval(timer);
    }, []);

    return (
        <>
            {WELCOME_TEXT.slice(0, index)}

            {!done && (
                <span
                    style={{
                        animation:
                            'blink 1s infinite',
                    }}
                >
          |
        </span>
            )}
        </>
    );
};

const parser = (
    message: {
        content: string;
        role: string;
    },
): ParsedMessage => {
    const { content, role } = message;

    if (role !== 'assistant') {
        return {
            role: 'user',
            content,
            displayContent: (message as any)
                .displayContent,
        };
    }

    const trimmed =
        content.trimStart();

    const fullMatch =
        trimmed.match(
            /^<think>([\s\S]*?)<\/think>([\s\S]*)$/,
        );

    if (fullMatch) {
        return {
            role: 'assistant',
            thinkContent: fullMatch[1],
            content:
                fullMatch[2].trimStart(),
        };
    }

    return {
        role: 'assistant',
        content,
    };
};

const roleConfig: BubbleListProps['role'] =
    {
        user: {
            placement: 'end',

            avatar: (
                <Avatar
                    icon={<UserOutlined />}
                />
            ),
        },

        ai: {
            placement: 'start',

            avatar: (
                <Avatar
                    style={{
                        background:
                            'transparent',

                        fontSize: 22,

                        display: 'flex',

                        alignItems: 'center',

                        justifyContent:
                            'center',
                    }}
                >
                    🥗
                </Avatar>
            ),

            styles: {
                content: {
                    maxWidth: '800px',
                    width: 'fit-content',
                },
            },

            typing: {
                effect: 'typing',
                step: 2,
                interval: 20,
            },

            contentRender: (
                content: string,
                info,
            ) => {
                if (
                    info?.status === 'loading' ||
                    !content
                ) {
                    return undefined;
                }

                return (
                    <div>
                        <XMarkdown
                            streaming={
                                info?.status ===
                                'updating'
                                    ? STREAMING_ACTIVE
                                    : STREAMING_IDLE
                            }
                        >
                            {content}
                        </XMarkdown>




                    </div>
                );
            },
        },
    };

const ChatbotPage: React.FC = () => {
    const [
        conversations,
        setConversations,
    ] = useState<
        ConversationItem[]
    >([
        {
            key: 'default',

            label:
                '💬 Cuộc trò chuyện mới',

            group: 'Hôm nay',

            isDraft: true,
        },
    ]);

    const [activeKey, setActiveKey] =
        useState('default');

    const [inputValue, setInputValue] =
        useState('');

    const [uploading, setUploading] =
        useState(false);

    const [uploadedFile, setUploadedFile] =
        useState<string | null>(null);

    const [
        uploadedFileName,
        setUploadedFileName,
    ] = useState<
        string | null
    >(null);

    const provider = useMemo(
        () =>
            createChatProvider() as any,
        [],
    );

    const {
        onRequest,
        abort,
        isRequesting,
        parsedMessages,
    } = useXChat<
        any,
        ParsedMessage
    >({
        provider,

        conversationKey:
        activeKey,

        parser,

        requestPlaceholder: {
            role: 'assistant',
            content: '',
        },
    });

    const sendMessage = (
        content: string,
    ) => {
        if (
            !content.trim() &&
            !uploadedFile
        ) {
            return;
        }

        const finalContent = `
用户问题：
${content || '请分析这个文件'}

文件路径：
${uploadedFile || ''}
`;

        onRequest({
            messages: [
                {
                    role: 'user',

                    content:
                    finalContent,

                    displayContent:
                        uploadedFile
                            ? `📎 ${uploadedFileName}
${content || ''}`
                            : content,
                },
            ],
        });

        setInputValue('');

        setUploadedFile(null);

        setUploadedFileName(null);
    };

    const bubbleItems =
        useMemo<any[]>(
            () =>
                parsedMessages.map(
                    (msg: any) => {
                        const parsed =
                            msg.message as ParsedMessage;

                        const isAI =
                            parsed.role ===
                            'assistant';

                        const item = {
                            key: msg.id,

                            role: isAI
                                ? 'ai'
                                : 'user',

                            content:
                                (msg.message as any)
                                    .displayContent ||
                                parsed.content,

                            loading:
                                isAI &&
                                msg.status ===
                                'loading',

                            status:
                            msg.status,
                        };

                        if (
                            !isAI &&
                            msg.message.content.startsWith(
                                'IMAGE:',
                            )
                        ) {
                            return {
                                key: msg.id,

                                role: 'user',

                                content: (
                                    <img
                                        src={msg.message.content.replace(
                                            'IMAGE:',
                                            '',
                                        )}
                                        style={{
                                            maxWidth: 200,
                                            borderRadius: 8,
                                        }}
                                    />
                                ),
                            };
                        }

                        return item;
                    },
                ),
            [parsedMessages],
        );

    return (
        <div
            style={{
                height: '100%',
            }}
        >
            <XProvider>
                <div
                    style={{
                        display: 'grid',

                        gridTemplateColumns:
                            '280px 1fr 320px',

                        gap: 16,

                        height:
                            'calc(100vh - 80px)',
                    }}
                >
                    <Card
                        style={{
                            height: '100%',
                        }}
                    >
                        <Conversations
                            items={conversations}
                            activeKey={
                                activeKey
                            }
                            onActiveChange={
                                setActiveKey
                            }
                            groupable
                            creation={{
                                label:
                                    'Tạo cuộc trò chuyện mới',

                                onClick: () => {
                                    const newKey = `chat-${Date.now()}`;

                                    setConversations(
                                        (
                                            prev,
                                        ) => [
                                            {
                                                key: newKey,

                                                label:
                                                    '💬 Cuộc trò chuyện mới',

                                                group:
                                                    'Hôm nay',

                                                isDraft: true,
                                            },

                                            ...prev,
                                        ],
                                    );

                                    setActiveKey(
                                        newKey,
                                    );
                                },
                            }}
                        />
                    </Card>

                    <Card
                        style={{
                            height: '100%',

                            display: 'flex',

                            flexDirection:
                                'column',

                            overflow:
                                'hidden',
                        }}
                        styles={{
                            body: {
                                height:
                                    '100%',

                                display:
                                    'flex',

                                flexDirection:
                                    'column',

                                overflow:
                                    'hidden',
                            },
                        }}
                    >
                        {parsedMessages.length ===
                            0 && (
                                <div
                                    style={{
                                        marginBottom: 20,
                                    }}
                                >
                                    <h2>
                                        <TypewriterTitle />
                                    </h2>

                                    <p>
                                        Tôi có thể giúp bạn lập kế hoạch ăn kiêng giảm mỡ/tăng cơ.
                                    </p>
                                </div>
                            )}

                        <div
                            style={{
                                flex: 1,

                                minHeight: 0,

                                overflowY:
                                    'auto',

                                overflowX:
                                    'hidden',

                                paddingRight: 8,
                            }}
                        >
                            <Bubble.List
                                items={
                                    bubbleItems
                                }
                                role={
                                    roleConfig
                                }
                                autoScroll
                            />
                        </div>

                        <div
                            style={{
                                marginTop: 16,

                                paddingTop: 16,

                                borderTop:
                                    '1px solid #f0f0f0',

                                background:
                                    '#fff',

                                flexShrink: 0,
                            }}
                        >
                            {uploadedFile && (
                                <div
                                    style={{
                                        marginBottom: 12,

                                        padding:
                                            '8px 12px',

                                        background:
                                            '#f5f5f5',

                                        borderRadius: 8,

                                        display: 'flex',

                                        justifyContent:
                                            'space-between',

                                        alignItems:
                                            'center',
                                    }}
                                >
                  <span>
                    📎{' '}
                      {
                          uploadedFileName
                      }
                  </span>

                                    <CloseOutlined
                                        style={{
                                            cursor:
                                                'pointer',
                                        }}
                                        onClick={() => {
                                            setUploadedFile(
                                                null,
                                            );

                                            setUploadedFileName(
                                                null,
                                            );
                                        }}
                                    />
                                </div>
                            )}

                            <Space
                                style={{
                                    marginBottom: 12,
                                }}
                            >
                                <Upload
                                    maxCount={1}
                                    showUploadList={
                                        false
                                    }
                                    beforeUpload={async (
                                        file,
                                    ) => {
                                        if (
                                            uploading ||
                                            uploadedFile
                                        ) {
                                            return false;
                                        }

                                        try {
                                            setUploading(
                                                true,
                                            );

                                            const path =
                                                await uploadFile(
                                                    file,
                                                );

                                            setUploadedFile(
                                                path,
                                            );

                                            setUploadedFileName(
                                                file.name,
                                            );
                                        } catch (
                                            e
                                            ) {
                                            onRequest({
                                                messages:
                                                    [
                                                        {
                                                            role:
                                                                'assistant',

                                                            content:
                                                                '❌ Upload thất bại',
                                                        },
                                                    ],
                                            });
                                        } finally {
                                            setUploading(
                                                false,
                                            );
                                        }

                                        return false;
                                    }}
                                >
                                    <Button
                                        icon={
                                            <UploadOutlined />
                                        }
                                    >
                                        Tải lên file
                                    </Button>
                                </Upload>
                            </Space>

                            <Sender
                                value={
                                    inputValue
                                }
                                onChange={
                                    setInputValue
                                }
                                onSubmit={
                                    sendMessage
                                }
                                onCancel={abort}
                                loading={
                                    isRequesting
                                }
                                placeholder='Nhập câu hỏi dinh dưỡng...'
                                autoSize={{
                                    minRows: 4,
                                    maxRows: 8,
                                }}
                            />
                        </div>
                    </Card>

                    <Space
                        direction='vertical'
                        style={{
                            width: '100%',
                        }}
                    >
                        <Card title='Câu hỏi nhanh'>
                            <Space wrap>
                                {quickQuestions.map(
                                    (
                                        item,
                                    ) => (
                                        <Button
                                            key={item}
                                            onClick={() =>
                                                sendMessage(
                                                    item,
                                                )
                                            }
                                        >
                                            {item}
                                        </Button>
                                    ),
                                )}
                            </Space>
                        </Card>
                    </Space>
                </div>
            </XProvider>
        </div>
    );
};

export default ChatbotPage;
