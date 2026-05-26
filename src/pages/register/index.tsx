import {
    Card,
    Form,
    Input,
    Button,
    Typography,
    Divider,
    message,
} from 'antd';

import {
    MailOutlined,
    LockOutlined,
    UserOutlined,
    PhoneOutlined,
} from '@ant-design/icons';

import {
    Link,
    useNavigate,
} from 'react-router-dom';

import { useState } from 'react';
import {registerApi} from "../login/user.ts";


const { Title, Text } =
    Typography;

export default function RegisterPage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const onFinish = async (
        values: any,
    ) => {

        if (
            values.password !==
            values.confirmPassword
        ) {

            message.error(
                'Passwords do not match',
            );

            return;
        }

        try {

            setLoading(true);

            await registerApi({
                username:
                values.username,

                email:
                values.email,

                password:
                values.password,

                phone:
                values.phone,
            });

            message.success(
                'Register successful',
            );

            navigate('/login');

        } catch (error: any) {

            console.log(error);

            message.error(
                error.response?.data ||
                'Register failed',
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',

                background:
                    '#f5f5f5',

                display: 'flex',

                alignItems: 'center',

                justifyContent:
                    'center',

                padding: 24,
            }}
        >
            <Card
                bordered={false}
                style={{
                    width: 600,

                    borderRadius: 20,
                }}
            >
                <div
                    style={{
                        marginBottom: 40,

                        textAlign: 'center',
                    }}
                >
                    <Title>
                        Create Account
                    </Title>

                    <Text type='secondary'>
                        Join AI Food Agent
                    </Text>
                </div>

                <Form
                    layout='vertical'
                    onFinish={onFinish}
                >

                    <Form.Item
                        label='Username'
                        name='username'
                        rules={[
                            {
                                required: true,
                                message:
                                    'Please enter username',
                            },
                        ]}
                    >
                        <Input
                            size='large'
                            prefix={
                                <UserOutlined />
                            }
                            placeholder='Enter username'
                        />
                    </Form.Item>

                    <Form.Item
                        label='Email'
                        name='email'
                        rules={[
                            {
                                required: true,
                                message:
                                    'Please enter email',
                            },
                        ]}
                    >
                        <Input
                            size='large'
                            prefix={
                                <MailOutlined />
                            }
                            placeholder='Enter email'
                        />
                    </Form.Item>

                    <Form.Item
                        label='Phone'
                        name='phone'
                    >
                        <Input
                            size='large'
                            prefix={
                                <PhoneOutlined />
                            }
                            placeholder='Enter phone'
                        />
                    </Form.Item>

                    <Form.Item
                        label='Password'
                        name='password'
                        rules={[
                            {
                                required: true,
                                message:
                                    'Please enter password',
                            },
                        ]}
                    >
                        <Input.Password
                            size='large'
                            prefix={
                                <LockOutlined />
                            }
                            placeholder='Enter password'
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
                            size='large'
                            prefix={
                                <LockOutlined />
                            }
                            placeholder='Confirm password'
                        />
                    </Form.Item>

                    <Button
                        type='primary'
                        htmlType='submit'
                        size='large'
                        block
                        loading={loading}
                    >
                        Register
                    </Button>

                </Form>

                <Divider />

                <div
                    style={{
                        textAlign:
                            'center',
                    }}
                >
                    <Text type='secondary'>
                        Already have an
                        account?
                    </Text>

                    <Link to='/login'>
                        {' '}
                        Login
                    </Link>
                </div>
            </Card>
        </div>
    );
}
