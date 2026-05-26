// src/pages/food-record/index.tsx

import {
    Card,
    Row,
    Col,
    Typography,
    Space,
    Button,
    Tag,
    Progress,
    Statistic,
    List,
    Avatar,
    Divider,
    Modal,
    Form,
    Input,
    InputNumber,
    message,
} from 'antd';

import {
    PlusOutlined,
    FireOutlined,
    CoffeeOutlined,
    AppleOutlined,
    DashboardOutlined,
} from '@ant-design/icons';

import {
    useEffect,
    useState,
} from 'react';

import {
    addFoodLog,
    getFoodLogs,
} from './food';

const { Title, Text } = Typography;

// // 固定四种类型
// const mealTypes = [
//     'breakfast',
//     'lunch',
//     'dinner',
//     'snack',
// ];

const mealIcons: any = {
    breakfast: '🌅',
    lunch: '🍱',
    dinner: '🌙',
    snack: '🍌',
};

export default function FoodRecordPage() {

    const [open, setOpen] =
        useState(false);

    // 当前添加的是哪个 meal
    const [currentMealType, setCurrentMealType] =
        useState('breakfast');

    const [mealData, setMealData] =
        useState<any[]>([]);

    const [recentRecords, setRecentRecords] =
        useState<any[]>([]);

    const [form] = Form.useForm();

    const userId = 1;

    // 保留一位小数
    const formatNumber = (
        value: number,
    ) => {

        return Number(
            value || 0,
        ).toFixed(1);
    };

    // 加载数据
    const loadData = async () => {

        try {

            const res =
                await getFoodLogs(
                    userId,
                );

            const records =
                res.data || [];

            setRecentRecords(
                records,
            );

            // 初始化固定四组
            const grouped: any = {

                breakfast: {
                    type: 'breakfast',
                    foods: [],
                    calories: 0,
                },

                lunch: {
                    type: 'lunch',
                    foods: [],
                    calories: 0,
                },

                dinner: {
                    type: 'dinner',
                    foods: [],
                    calories: 0,
                },

                snack: {
                    type: 'snack',
                    foods: [],
                    calories: 0,
                },
            };

            // 分类
            records.forEach(
                (item: any) => {

                    const type =
                        item.mealType;

                    if (
                        grouped[type]
                    ) {

                        grouped[
                            type
                            ].foods.push(
                            item,
                        );

                        grouped[
                            type
                            ].calories +=
                            Number(
                                item.calories || 0,
                            );
                    }
                },
            );

            setMealData(
                Object.values(
                    grouped,
                ),
            );

        } catch (error) {

            message.error(
                'Failed to load data',
            );
        }
    };

    useEffect(() => {

        loadData();

    }, []);

    // 添加饮食
    const submitFood = async (
        values: any,
    ) => {

        try {

            await addFoodLog({

                userId,

                foodName:
                values.food,

                calories:
                    values.calories || 0,

                protein:
                    values.protein || 0,

                carbs:
                    values.carbs || 0,

                waterIntake:
                    values.waterIntake || 0,

                // 自动对应卡组
                mealType:
                currentMealType,
            });

            message.success(
                'Food record added successfully',
            );

            setOpen(false);

            form.resetFields();

            loadData();

        } catch (error) {

            message.error(
                'Add failed',
            );
        }
    };

    // 总卡路里
    const totalCalories =
        recentRecords.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.calories || 0,
                ),
            0,
        );

    // 总蛋白质
    const totalProtein =
        recentRecords.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.protein || 0,
                ),
            0,
        );

    // 总碳水
    const totalCarbs =
        recentRecords.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.carbs || 0,
                ),
            0,
        );

    // 总喝水
    const totalWater =
        recentRecords.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.waterIntake || 0,
                ),
            0,
        );

    // @ts-ignore
    // @ts-ignore
    return (
        <div>

            {/* Header */}
            <div
                style={{
                    marginBottom: 24,
                }}
            >

                <Title level={2}>
                    🍱 Food Record
                </Title>

                <Text type='secondary'>
                    Track your daily meals
                    and nutrition intake
                </Text>

            </div>

            {/* Stats */}
            {/* Stats */}
            <Row gutter={[16, 16]}>

                {/* Calories */}
                <Col xs={24} md={6}>

                    <Card bordered={false}>

                        <Statistic
                            title='Today Calories'
                            value={
                                Number(
                                    totalCalories.toFixed(1),
                                )
                            }
                            precision={1}
                            suffix='kcal'
                            prefix={
                                <FireOutlined />
                            }
                        />

                        <Progress
                            percent={
                                (Math.min(
                                    (totalCalories / 2500) * 100,
                                    100,
                                ).toFixed(1)) + ""
                            }
                            status='active'
                        />

                    </Card>

                </Col>

                {/* Protein */}
                <Col xs={24} md={6}>

                    <Card bordered={false}>

                        <Statistic
                            title='Protein Intake'
                            value={
                                Number(
                                    totalProtein.toFixed(1),
                                )
                            }
                            precision={1}
                            suffix='g'
                            prefix={
                                <DashboardOutlined />
                            }
                        />

                        <Progress
                            percent={
                                Math.min(
                                    (totalProtein / 150) * 100,
                                    100,
                                ).toFixed(1)
                            }
                        />

                    </Card>

                </Col>

                {/* Carbs */}
                <Col xs={24} md={6}>

                    <Card bordered={false}>

                        <Statistic
                            title='Carbs Intake'
                            value={
                                Number(
                                    totalCarbs.toFixed(1),
                                )
                            }
                            precision={1}
                            suffix='g'
                            prefix={
                                <span
                                    style={{
                                        fontSize: 18,
                                    }}
                                >
                        🍚
                    </span>
                            }
                        />

                        <Progress
                            percent={
                                Math.min(
                                    (totalCarbs / 300) * 100,
                                    100,
                                ).toFixed(1)
                            }
                        />

                    </Card>

                </Col>

                {/* Water */}
                <Col xs={24} md={6}>

                    <Card bordered={false}>

                        <Statistic
                            title='Water Intake'
                            value={
                                Number(
                                    totalWater.toFixed(1),
                                )
                            }
                            precision={1}
                            suffix='L'
                            prefix={
                                <CoffeeOutlined />
                            }
                        />

                        <Progress
                            percent={
                                Math.min(
                                    (totalWater / 3) * 100,
                                    100,
                                ).toFixed(1)
                            }
                        />

                    </Card>

                </Col>

            </Row>

            {/* Meal Cards */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >

                {mealData.map(
                    (
                        meal: any,
                    ) => (

                        <Col
                            xs={24}
                            lg={12}
                            key={
                                meal.type
                            }
                        >

                            <Card
                                bordered={false}
                                extra={
                                    <Tag color='blue'>
                                        {
                                            formatNumber(
                                                meal.calories,
                                            )
                                        } kcal
                                    </Tag>
                                }
                            >

                                <Space
                                    align='center'
                                    style={{
                                        marginBottom: 16,
                                    }}
                                >

                                    <div
                                        style={{
                                            fontSize: 28,
                                        }}
                                    >
                                        {
                                            mealIcons[
                                                meal.type
                                                ]
                                        }
                                    </div>

                                    <Title
                                        level={4}
                                        style={{
                                            margin: 0,
                                            textTransform:
                                                'capitalize',
                                        }}
                                    >
                                        {
                                            meal.type
                                        }
                                    </Title>

                                </Space>

                                <Space wrap>

                                    {meal.foods
                                            .length ===
                                        0 && (

                                            <Text
                                                type='secondary'
                                            >
                                                No food records
                                            </Text>
                                        )}

                                    {meal.foods.map(
                                        (
                                            food: any,
                                        ) => (

                                            <Tag
                                                key={
                                                    food.id
                                                }
                                                color='green'
                                            >
                                                {
                                                    food.foodName
                                                }
                                            </Tag>
                                        ),
                                    )}

                                </Space>

                                <Divider />

                                <Button
                                    icon={
                                        <PlusOutlined />
                                    }
                                    block
                                    onClick={() => {

                                        setCurrentMealType(
                                            meal.type,
                                        );

                                        setOpen(
                                            true,
                                        );
                                    }}
                                >
                                    Add Food
                                </Button>

                            </Card>

                        </Col>
                    ),
                )}

            </Row>

            {/* Recent Records */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >

                <Col span={24}>

                    <Card
                        title='🕒 Recent Records'
                        bordered={false}
                    >

                        <List
                            dataSource={
                                recentRecords
                            }
                            renderItem={(
                                item: any,
                            ) => (

                                <List.Item>

                                    <List.Item.Meta
                                        avatar={
                                            <Avatar
                                                style={{
                                                    background:
                                                        '#1677ff',
                                                }}
                                            >
                                                <AppleOutlined />
                                            </Avatar>
                                        }

                                        title={
                                            <Space>
                                                <span>
                                                    {
                                                        item.foodName
                                                    }
                                                </span>

                                                <Tag color='purple'>
                                                    {
                                                        item.mealType
                                                    }
                                                </Tag>
                                            </Space>
                                        }

                                        description={
                                            <div>

                                                <div>
                                                    {
                                                        new Date(
                                                            item.logTime,
                                                        ).toLocaleString()
                                                    }
                                                </div>

                                                <div
                                                    style={{
                                                        marginTop: 4,
                                                    }}
                                                >
                                                    Protein:
                                                    {' '}
                                                    {
                                                        formatNumber(
                                                            item.protein,
                                                        )
                                                    }g

                                                    {' | '}

                                                    Carbs:
                                                    {' '}
                                                    {
                                                        formatNumber(
                                                            item.carbs,
                                                        )
                                                    }g

                                                    {' | '}

                                                    Water:
                                                    {' '}
                                                    {
                                                        formatNumber(
                                                            item.waterIntake,
                                                        )
                                                    }L
                                                </div>

                                            </div>
                                        }
                                    />

                                    <Tag color='blue'>
                                        {
                                            formatNumber(
                                                item.calories,
                                            )
                                        } kcal
                                    </Tag>

                                </List.Item>
                            )}
                        />

                    </Card>

                </Col>

            </Row>

            {/* Modal */}
            <Modal
                open={open}
                title={`Add Food - ${currentMealType}`}
                onCancel={() =>
                    setOpen(false)
                }
                footer={null}
            >

                <Form
                    form={form}
                    layout='vertical'
                    onFinish={
                        submitFood
                    }
                >

                    <Form.Item
                        label='Food Name'
                        name='food'
                        rules={[
                            {
                                required: true,
                                message:
                                    'Please enter food name',
                            },
                        ]}
                    >
                        <Input placeholder='Enter food name' />
                    </Form.Item>

                    <Form.Item
                        label='Calories'
                        name='calories'
                    >
                        <InputNumber
                            style={{
                                width: '100%',
                            }}
                            step={0.1}
                        />
                    </Form.Item>

                    <Form.Item
                        label='Protein(g)'
                        name='protein'
                    >
                        <InputNumber
                            style={{
                                width: '100%',
                            }}
                            step={0.1}
                        />
                    </Form.Item>

                    <Form.Item
                        label='Carbs(g)'
                        name='carbs'
                    >
                        <InputNumber
                            style={{
                                width: '100%',
                            }}
                            step={0.1}
                        />
                    </Form.Item>

                    <Form.Item
                        label='Water Intake(L)'
                        name='waterIntake'
                    >
                        <InputNumber
                            style={{
                                width: '100%',
                            }}
                            step={0.1}
                        />
                    </Form.Item>

                    <Button
                        type='primary'
                        htmlType='submit'
                        block
                    >
                        Save Record
                    </Button>

                </Form>

            </Modal>

        </div>
    );
}
