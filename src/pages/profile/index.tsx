import {
    Card,
    Tabs,
    Form,
    Input,
    Button,
    Avatar,
    Typography,
    Row,
    Col,
    message,
} from 'antd';

import {
    LockOutlined,
    SaveOutlined,
} from '@ant-design/icons';

import {
    useEffect,
} from 'react';

import {
    getUserInfo,
    setUserInfo,
} from '../../utils/auth.ts';

import {
    getUserApi,
    updateUserApi,
    updatePasswordApi,
} from '../login/user.ts';

const { Title, Text } =
    Typography;

export default function ProfilePage() {

    const [profileForm] =
        Form.useForm();

    const [passwordForm] =
        Form.useForm();

    const user =
        getUserInfo();

    // 初始化用户信息
    useEffect(() => {

        loadUser();

    }, []);

    // 获取最新用户信息
    const loadUser = async () => {

        try {

            const res =
                await getUserApi(
                    user.id,
                );

            profileForm.setFieldsValue(
                res.data,
            );

            // 更新本地缓存
            setUserInfo(
                res.data,
            );

        } catch (error) {

            console.log(error);
        }
    };

    // 保存个人信息
    const saveProfile = async (
        values: any,
    ) => {

        try {

            const res =
                await updateUserApi({
                    ...user,
                    ...values,
                });

            // 更新本地用户缓存
            setUserInfo(
                res.data,
            );

            message.success(
                'Profile updated successfully',
            );

            loadUser();

        } catch (error: any) {

            message.error(
                error.response?.data ||
                'Update profile failed',
            );
        }
    };

    // 修改密码
    const changePassword = async (
        values: any,
    ) => {

        if (
            values.newPassword !==
            values.confirmPassword
        ) {

            message.error(
                'Passwords do not match',
            );

            return;
        }

        try {

            const res =
                await updatePasswordApi({

                    userId:
                    user.id,

                    oldPassword:
                    values.currentPassword,

                    newPassword:
                    values.newPassword,
                });

            // 只有 200 才执行
            if (res.status === 200) {

                message.success(
                    res.data
                );

                passwordForm.resetFields();
            }

        } catch (error: any) {

            console.log(error);

            message.error(

                error.response?.data?.message ||

                error.response?.data ||

                'Update password failed'
            );
        }
    };

    return (
        <div>

            {/* Header */}
            <div
                style={{
                    marginBottom: 24,
                }}
            >
                <Title level={2}>
                    👤 Profile
                </Title>

                <Text type='secondary'>
                    Manage your account settings
                </Text>
            </div>

            <Card bordered={false}>

                <Tabs
                    items={[
                        {
                            key: 'profile',

                            label:
                                'Basic Information',

                            children: (
                                <div>

                                    {/* Avatar */}
                                    <div
                                        style={{
                                            marginBottom: 40,

                                            textAlign:
                                                'center',
                                        }}
                                    >

                                        <Avatar
                                            size={100}
                                            style={{
                                                background:
                                                    '#1677ff',

                                                fontSize: 32,

                                                fontWeight: 700,
                                            }}
                                        >
                                            {
                                                user?.username
                                                    ? user.username
                                                        .substring(0, 2)
                                                        .toUpperCase()
                                                    : 'U'
                                            }
                                        </Avatar>

                                        <div
                                            style={{
                                                marginTop: 16,
                                            }}
                                        >
                                            <Title level={4}>
                                                {
                                                    user?.username ||
                                                    'User'
                                                }
                                            </Title>

                                            <Text type='secondary'>
                                                AI Food Agent User
                                            </Text>
                                        </div>
                                    </div>

                                    {/* Profile Form */}
                                    <Form
                                        form={
                                            profileForm
                                        }
                                        layout='vertical'
                                        onFinish={
                                            saveProfile
                                        }
                                    >

                                        <Row gutter={16}>

                                            <Col span={12}>
                                                <Form.Item
                                                    label='Username'
                                                    name='username'
                                                >
                                                    <Input disabled />
                                                </Form.Item>
                                            </Col>

                                            <Col span={12}>
                                                <Form.Item
                                                    label='Email'
                                                    name='email'
                                                >
                                                    <Input />
                                                </Form.Item>
                                            </Col>

                                            <Col span={12}>
                                                <Form.Item
                                                    label='Phone'
                                                    name='phone'
                                                >
                                                    <Input />
                                                </Form.Item>
                                            </Col>

                                        </Row>

                                        <Button
                                            type='primary'
                                            htmlType='submit'
                                            icon={
                                                <SaveOutlined />
                                            }
                                        >
                                            Save Changes
                                        </Button>

                                    </Form>
                                </div>
                            ),
                        },

                        {
                            key: 'password',

                            label:
                                'Change Password',

                            children: (
                                <div
                                    style={{
                                        maxWidth: 500,
                                    }}
                                >

                                    <Form
                                        form={
                                            passwordForm
                                        }
                                        layout='vertical'
                                        onFinish={
                                            changePassword
                                        }
                                    >

                                        <Form.Item
                                            label='Current Password'
                                            name='currentPassword'
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        'Please enter current password',
                                                },
                                            ]}
                                        >
                                            <Input.Password
                                                prefix={
                                                    <LockOutlined />
                                                }
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            label='New Password'
                                            name='newPassword'
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        'Please enter new password',
                                                },
                                            ]}
                                        >
                                            <Input.Password
                                                prefix={
                                                    <LockOutlined />
                                                }
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            label='Confirm Password'
                                            name='confirmPassword'
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        'Please confirm password',
                                                },
                                            ]}
                                        >
                                            <Input.Password
                                                prefix={
                                                    <LockOutlined />
                                                }
                                            />
                                        </Form.Item>

                                        <Button
                                            type='primary'
                                            htmlType='submit'
                                        >
                                            Update Password
                                        </Button>

                                    </Form>
                                </div>
                            ),
                        },
                    ]}
                />

            </Card>
        </div>
    );
}
