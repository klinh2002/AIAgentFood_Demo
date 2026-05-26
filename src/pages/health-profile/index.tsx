// src/pages/health-profile/index.tsx

import {
    Card,
    Row,
    Col,
    Form,
    Input,
    InputNumber,
    Select,
    Button,
    Typography,
    Divider,
    Space,
    Tag,
    message,
} from 'antd';

import {
    UserOutlined,
    HeartOutlined,
    FireOutlined,
    SaveOutlined,
} from '@ant-design/icons';

import {
    useEffect,
    useState,
} from 'react';

import {
    createHealthProfile,
    updateHealthProfile,
    getHealthProfileByUserId,
} from './healthProfile';

const { Title, Text } =
    Typography;

const { Option } = Select;

export default function HealthProfilePage() {

    const [form] = Form.useForm();

    const [profileId, setProfileId] =
        useState<number>();

    /**
     * 当前登录用户ID
     * 这里后面换成JWT解析即可
     */
    const userId = 1;

    /**
     * 查询用户Profile
     */
    const loadProfile =
        async () => {

            try {

                const res =
                    await getHealthProfileByUserId(
                        userId,
                    );

                const data =
                    res.data;

                if (!data) {
                    return;
                }

                setProfileId(
                    data.id,
                );

                form.setFieldsValue({
                    ...data,

                    preference:
                        data.preference
                            ? data.preference.split(
                                ',',
                            )
                            : [],
                });

            } catch (error) {

                console.log(error);
            }
        };

    useEffect(() => {

        loadProfile();

    }, []);

    /**
     * 保存
     */
    const onFinish =
        async (
            values: any,
        ) => {

            try {

                /**
                 * 当前用户ID
                 */
                values.userId =
                    userId;

                /**
                 * preference数组转字符串
                 */
                values.preference =
                    values.preference?.join(
                        ',',
                    );

                /**
                 * 自动计算BMI
                 */
                if (
                    values.height &&
                    values.weight
                ) {

                    const heightMeter =
                        values.height /
                        100;

                    values.bmi =
                        Number(
                            (
                                values.weight /
                                (
                                    heightMeter *
                                    heightMeter
                                )
                            ).toFixed(
                                1,
                            ),
                        );
                }

                /**
                 * 修改
                 */
                if (
                    profileId
                ) {

                    await updateHealthProfile(
                        {
                            ...values,
                            id: profileId,
                        },
                    );

                    message.success(
                        'Profile updated successfully',
                    );

                    return;
                }

                /**
                 * 新增
                 */
                await createHealthProfile(
                    values,
                );

                message.success(
                    'Profile created successfully',
                );

                loadProfile();

            } catch (error) {

                console.log(error);

                message.error(
                    'Save failed',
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
                    ❤️ Health Profile
                </Title>

                <Text type='secondary'>
                    Manage your personal
                    health information and
                    nutrition preferences
                </Text>
            </div>

            <Form
                form={form}
                layout='vertical'
                onFinish={onFinish}
            >

                <Row gutter={[16, 16]}>

                    {/* Left */}
                    <Col xs={24} lg={16}>

                        {/* Basic Info */}
                        <Card
                            bordered={false}
                            style={{
                                marginBottom: 16,
                            }}
                        >

                            <Space
                                align='center'
                                style={{
                                    marginBottom: 20,
                                }}
                            >

                                <UserOutlined
                                    style={{
                                        fontSize: 22,
                                        color: '#1677ff',
                                    }}
                                />

                                <Title
                                    level={4}
                                    style={{
                                        margin: 0,
                                    }}
                                >
                                    Basic Information
                                </Title>

                            </Space>

                            <Row gutter={16}>

                                <Col span={12}>
                                    <Form.Item
                                        label='Full Name'
                                        name='name'
                                    >
                                        <Input placeholder='Enter your name' />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label='Age'
                                        name='age'
                                    >
                                        <InputNumber
                                            style={{
                                                width:
                                                    '100%',
                                            }}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label='Gender'
                                        name='gender'
                                    >
                                        <Select>

                                            <Option value='male'>
                                                Male
                                            </Option>

                                            <Option value='female'>
                                                Female
                                            </Option>

                                        </Select>
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label='Email'
                                        name='email'
                                    >
                                        <Input placeholder='Email address' />
                                    </Form.Item>
                                </Col>

                            </Row>

                        </Card>

                        {/* Body Info */}
                        <Card
                            bordered={false}
                            style={{
                                marginBottom: 16,
                            }}
                        >

                            <Space
                                align='center'
                                style={{
                                    marginBottom: 20,
                                }}
                            >

                                <HeartOutlined
                                    style={{
                                        fontSize: 22,
                                        color: '#ff4d4f',
                                    }}
                                />

                                <Title
                                    level={4}
                                    style={{
                                        margin: 0,
                                    }}
                                >
                                    Body Information
                                </Title>

                            </Space>

                            <Row gutter={16}>

                                <Col span={8}>
                                    <Form.Item
                                        label='Height (cm)'
                                        name='height'
                                    >
                                        <InputNumber
                                            style={{
                                                width:
                                                    '100%',
                                            }}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={8}>
                                    <Form.Item
                                        label='Weight (kg)'
                                        name='weight'
                                    >
                                        <InputNumber
                                            style={{
                                                width:
                                                    '100%',
                                            }}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={8}>
                                    <Form.Item
                                        label='BMI'
                                        name='bmi'
                                    >
                                        <InputNumber
                                            disabled
                                            style={{
                                                width:
                                                    '100%',
                                            }}
                                        />
                                    </Form.Item>
                                </Col>

                            </Row>

                        </Card>

                        {/* Health Info */}
                        <Card
                            bordered={false}
                            style={{
                                marginBottom: 16,
                            }}
                        >

                            <Space
                                align='center'
                                style={{
                                    marginBottom: 20,
                                }}
                            >

                                <FireOutlined
                                    style={{
                                        fontSize: 22,
                                        color: '#fa8c16',
                                    }}
                                />

                                <Title
                                    level={4}
                                    style={{
                                        margin: 0,
                                    }}
                                >
                                    Health Information
                                </Title>

                            </Space>

                            <Row gutter={16}>

                                <Col span={12}>
                                    <Form.Item
                                        label='Allergies'
                                        name='allergies'
                                    >
                                        <Input placeholder='Enter allergies' />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label='Disease History'
                                        name='disease'
                                    >
                                        <Input placeholder='Enter disease history' />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label='Food Preference'
                                        name='preference'
                                    >
                                        <Select
                                            mode='multiple'
                                        >

                                            <Option value='vegan'>
                                                Vegan
                                            </Option>

                                            <Option value='vegetarian'>
                                                Vegetarian
                                            </Option>

                                            <Option value='high-protein'>
                                                High Protein
                                            </Option>

                                            <Option value='low-carb'>
                                                Low Carb
                                            </Option>

                                        </Select>
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label='Health Goal'
                                        name='goal'
                                    >
                                        <Select>

                                            <Option value='fat-loss'>
                                                Fat Loss
                                            </Option>

                                            <Option value='muscle-gain'>
                                                Muscle Gain
                                            </Option>

                                            <Option value='maintain'>
                                                Maintain Health
                                            </Option>

                                            <Option value='diabetes'>
                                                Blood Sugar Control
                                            </Option>

                                        </Select>
                                    </Form.Item>
                                </Col>

                                <Col span={24}>
                                    <Form.Item
                                        label='Additional Notes'
                                        name='notes'
                                    >
                                        <Input.TextArea
                                            rows={4}
                                            placeholder='Additional health information...'
                                        />
                                    </Form.Item>
                                </Col>

                            </Row>

                        </Card>

                        {/* Save */}
                        <div
                            style={{
                                marginTop: 24,
                            }}
                        >

                            <Button
                                type='primary'
                                size='large'
                                icon={
                                    <SaveOutlined />
                                }
                                htmlType='submit'
                            >
                                Save Profile
                            </Button>

                        </div>

                    </Col>

                    {/* Right */}
                    <Col xs={24} lg={8}>

                        <Card bordered={false}>

                            <Title level={4}>
                                📊 AI Health Summary
                            </Title>

                            <Divider />

                            <Space
                                direction='vertical'
                                size={18}
                                style={{
                                    width: '100%',
                                }}
                            >

                                <div>
                                    <Text strong>
                                        Current BMI
                                    </Text>

                                    <div
                                        style={{
                                            marginTop: 6,
                                        }}
                                    >
                                        <Tag color='green'>
                                            {
                                                form.getFieldValue(
                                                    'bmi',
                                                ) ||
                                                'N/A'
                                            }
                                        </Tag>
                                    </div>
                                </div>

                                <div>
                                    <Text strong>
                                        Daily Calories
                                    </Text>

                                    <div
                                        style={{
                                            marginTop: 6,
                                        }}
                                    >
                                        2100 kcal
                                    </div>
                                </div>

                                <div>
                                    <Text strong>
                                        Recommended Protein
                                    </Text>

                                    <div
                                        style={{
                                            marginTop: 6,
                                        }}
                                    >
                                        120g/day
                                    </div>
                                </div>

                                <div>
                                    <Text strong>
                                        AI Advice
                                    </Text>

                                    <div
                                        style={{
                                            marginTop: 6,
                                        }}
                                    >
                                        Increase protein
                                        intake and reduce
                                        sugar consumption.
                                    </div>
                                </div>

                            </Space>

                        </Card>

                    </Col>

                </Row>

            </Form>
        </div>
    );
}
