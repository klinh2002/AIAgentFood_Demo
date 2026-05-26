import {
    Card,
    Form,
    Input,
    Button,
    Typography,
    Row,
    Col,
    Divider,
    message,
} from 'antd';

import {
    UserOutlined,
    LockOutlined,
    RobotOutlined,
} from '@ant-design/icons';

import { useState } from 'react';

import {
    useNavigate,
    Link,
} from 'react-router-dom';
import {loginApi} from "./user.ts";
import {setUserInfo} from "../../utils/auth.ts";




const { Title, Text } =
    Typography;

export default function LoginPage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const onFinish = async (
        values: any,
    ) => {

        try {

            setLoading(true);

            const res =
                await loginApi(values);

            const user =
                res.data;

            // 保存登录信息
            setUserInfo(user);

            message.success(
                'Login successful',
            );

            // 跳转 dashboard
            navigate('/dashboard');

        } catch (error: any) {

            console.log(error);

            message.error(
                error.response?.data ||
                'Login failed',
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
                    width: 1100,

                    borderRadius: 20,

                    overflow: 'hidden',
                }}
                bodyStyle={{
                    padding: 0,
                }}
            >
                <Row>

                    {/* Left */}
                    <Col
                        span={12}
                        style={{
                            background:
                                'linear-gradient(135deg,#1677ff,#722ed1)',

                            color: '#fff',

                            padding: 60,

                            minHeight: 650,

                            display: 'flex',

                            flexDirection:
                                'column',

                            justifyContent:
                                'center',
                        }}
                    >
                        <RobotOutlined
                            style={{
                                fontSize: 70,

                                marginBottom: 24,
                            }}
                        />

                        <Title
                            style={{
                                color: '#fff',
                            }}
                        >
                            AI Food Agent
                        </Title>

                        <Text
                            style={{
                                color:
                                    'rgba(255,255,255,0.85)',

                                fontSize: 16,
                            }}
                        >
                            AI-powered nutrition
                            assistant platform for
                            personalized meal
                            planning and health
                            analysis.
                        </Text>

                        <Divider
                            style={{
                                borderColor:
                                    'rgba(255,255,255,0.2)',
                            }}
                        />

                        <div>
                            <p>
                                ✅ AI Nutritionist
                            </p>

                            <p>
                                ✅ Health Dashboard
                            </p>

                            <p>
                                ✅ Meal Planning
                            </p>

                            <p>
                                ✅ AI Reports
                            </p>
                        </div>
                    </Col>

                    {/* Right */}
                    <Col
                        span={12}
                        style={{
                            padding: 60,
                        }}
                    >
                        <div
                            style={{
                                marginBottom: 40,
                            }}
                        >
                            <Title level={2}>
                                Sign In
                            </Title>

                            <Text type='secondary'>
                                Welcome back to AI
                                Food Agent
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

                            <Button
                                type='primary'
                                htmlType='submit'
                                size='large'
                                block
                                loading={loading}
                            >
                                Login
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
                                Don&apos;t have an
                                account?
                            </Text>

                            <Link to='/register'>
                                {' '}
                                Register
                            </Link>
                        </div>
                    </Col>

                </Row>
            </Card>
        </div>
    );
}
