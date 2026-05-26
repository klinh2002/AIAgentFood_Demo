// src/layouts/MainLayout.tsx

import {
    Layout,
    Menu,
    Avatar,
    Dropdown,
    Space,
    Typography,
} from 'antd';

import {
    DashboardOutlined,
    RobotOutlined,
    UserOutlined,
    FileTextOutlined,
    CoffeeOutlined,
    HeartOutlined,
    LogoutOutlined,
} from '@ant-design/icons';

import {
    Outlet,
    useLocation,
    useNavigate,
} from 'react-router-dom';
import {
    getUserInfo,
} from '../utils/auth.ts';


const { Header, Content, Footer } =
    Layout;
const user =
    getUserInfo();
const { Text } = Typography;

const menus = [
    {
        key: '/dashboard',
        icon: <DashboardOutlined />,
        label: 'Dashboard',
    },

    {
        key: '/chatbot',
        icon: <RobotOutlined />,
        label: 'AI Nutritionist',
    },

    {
        key: '/meal-plan',
        icon: <CoffeeOutlined />,
        label: 'Meal Plan',
    },

    {
        key: '/food-record',
        icon: <FileTextOutlined />,
        label: 'Food Record',
    },

    {
        key: '/health-profile',
        icon: <HeartOutlined />,
        label: 'Health Profile',
    },

    // {
    //     key: '/reports',
    //     icon: <FileTextOutlined />,
    //     label: 'Reports',
    // },

    {
        key: '/profile',
        icon: <UserOutlined />,
        label: 'Profile',
    },
];

export default function MainLayout() {
    const location = useLocation();

    const navigate = useNavigate();

    return (
        <Layout
            style={{
                minHeight: '100vh',
            }}
        >
            {/* Top Navbar */}
            <Header
                style={{
                    background: '#fff',

                    padding: '0 32px',

                    display: 'flex',

                    alignItems: 'center',

                    justifyContent:
                        'space-between',

                    borderBottom:
                        '1px solid #f0f0f0',

                    position: 'sticky',

                    top: 0,

                    zIndex: 1000,
                }}
            >
                {/* Left */}
                <div
                    style={{
                        display: 'flex',

                        alignItems: 'center',

                        gap: 40,

                        width: '100%',
                    }}
                >
                    {/* Logo */}
                    <div
                        style={{
                            fontSize: 24,

                            fontWeight: 700,

                            whiteSpace: 'nowrap',

                            cursor: 'pointer',
                        }}
                        onClick={() =>
                            navigate('/dashboard')
                        }
                    >
                        🥗 AI Food Agent
                    </div>

                    {/* Navigation */}
                    <Menu
                        mode='horizontal'
                        selectedKeys={[
                            location.pathname,
                        ]}
                        items={menus}
                        onClick={({ key }) =>
                            navigate(key)
                        }
                        style={{
                            borderBottom: 'none',

                            flex: 1,
                        }}
                    />
                </div>

                {/* Right */}
                <Dropdown
                    menu={{
                        items: [
                            {
                                key: 'logout',

                                icon: (
                                    <LogoutOutlined />
                                ),

                                label: 'Logout',
                            },
                        ],

                        onClick: ({
                                      key,
                                  }) => {

                            if (key === 'logout') {

                                // 清除登录信息
                                localStorage.removeItem(
                                    'userInfo',
                                );

                                // 跳转登录页
                                navigate('/login');
                            }
                        },
                    }}
                >
                    <Space
                        style={{
                            cursor: 'pointer',
                        }}
                    >
                        {/* Username Avatar */}
                        <Avatar
                            style={{
                                background:
                                    '#1677ff',

                                fontWeight: 600,
                            }}
                        >
                            {
                                user?.username
                                    ?.substring(0, 2)
                                    ?.toUpperCase()
                            }
                        </Avatar>

                        <Text
                            strong
                            style={{
                                whiteSpace: 'nowrap',
                            }}

                        >
                            {
                                user?.username ||
                                'User'
                            }
                        </Text>
                    </Space>
                </Dropdown>
            </Header>

            {/* Main Content */}
            <Content
                style={{
                    background:
                        '#f5f5f5',

                    padding: 24,

                    flex: 1,
                }}
            >
                <Outlet />
            </Content>

            {/* Footer */}
            <Footer
                style={{
                    textAlign: 'center',

                    background: '#fff',

                    borderTop:
                        '1px solid #f0f0f0',
                }}
            >
                AI Food Agent ©2026
                Created with React +
                Ant Design
            </Footer>
        </Layout>
    );
}
