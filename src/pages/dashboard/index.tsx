// src/pages/dashboard/index.tsx

import {
    Row,
    Col,
    Card,
    Statistic,
    Progress,
    List,
    Avatar,
    Typography,
    Space,
    Tag,
} from 'antd';

import {
    FireOutlined,
    HeartOutlined,
    DashboardOutlined,
    // TrophyOutlined,
    CoffeeOutlined,
} from '@ant-design/icons';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

const { Title, Text } =
    Typography;

const calorieData = [
    {
        day: 'Mon',
        calories: 1800,
    },

    {
        day: 'Tue',
        calories: 2100,
    },

    {
        day: 'Wed',
        calories: 1900,
    },

    {
        day: 'Thu',
        calories: 2200,
    },

    {
        day: 'Fri',
        calories: 1700,
    },

    {
        day: 'Sat',
        calories: 2000,
    },

    {
        day: 'Sun',
        calories: 1850,
    },
];

const nutritionData = [
    {
        subject: 'Protein',
        value: 120,
    },

    {
        subject: 'Carbs',
        value: 90,
    },

    {
        subject: 'Fat',
        value: 70,
    },

    {
        subject: 'Fiber',
        value: 80,
    },

    {
        subject: 'Vitamin',
        value: 85,
    },
];

const macroData = [
    {
        name: 'Protein',
        value: 35,
    },

    {
        name: 'Carbs',
        value: 45,
    },

    {
        name: 'Fat',
        value: 20,
    },
];

const COLORS = [
    '#1677ff',
    '#52c41a',
    '#faad14',
];

const recipes = [
    {
        title:
            'Chicken Breast Salad',

        calories: '420 kcal',
    },

    {
        title:
            'Avocado Sandwich',

        calories: '350 kcal',
    },

    {
        title:
            'Oatmeal Banana Bowl',

        calories: '290 kcal',
    },
];

export default function DashboardPage() {
    return (
        <div>

            {/* Header */}
            <div
                style={{
                    marginBottom: 24,
                }}
            >
                <Title level={2}>
                    🥗 AI Health Dashboard
                </Title>

                <Text type='secondary'>
                    Welcome back,
                    Khánh Linh
                </Text>
            </div>

            {/* Stats */}
            <Row
                gutter={[16, 16]}
            >
                <Col xs={24} md={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='Today Calories'
                            value={1850}
                            suffix='kcal'
                            prefix={
                                <FireOutlined />
                            }
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='BMI Index'
                            value={22.4}
                            prefix={
                                <DashboardOutlined />
                            }
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='Health Score'
                            value={92}
                            suffix='/100'
                            prefix={
                                <HeartOutlined />
                            }
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='Water Intake'
                            value={1800}
                            suffix='ml'
                            prefix={
                                <CoffeeOutlined />
                            }
                        />

                        <Progress
                            percent={72}
                            showInfo={false}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Charts */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >
                {/* Calories Trend */}
                <Col xs={24} lg={14}>
                    <Card
                        title='🔥 Weekly Calories Trend'
                        bordered={false}
                    >
                        <div
                            style={{
                                height: 320,
                            }}
                        >
                            <ResponsiveContainer
                                width='100%'
                                height='100%'
                            >
                                <LineChart
                                    data={
                                        calorieData
                                    }
                                >
                                    <XAxis dataKey='day' />

                                    <YAxis />

                                    <Tooltip />

                                    <Line
                                        type='monotone'
                                        dataKey='calories'
                                        stroke='#1677ff'
                                        strokeWidth={3}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                {/* Macro Pie */}
                <Col xs={24} lg={10}>
                    <Card
                        title='🥩 Macro Ratio'
                        bordered={false}
                    >
                        <div
                            style={{
                                height: 320,
                            }}
                        >
                            <ResponsiveContainer
                                width='100%'
                                height='100%'
                            >
                                <PieChart>
                                    <Pie
                                        data={
                                            macroData
                                        }
                                        dataKey='value'
                                        outerRadius={100}
                                        label
                                    >
                                        {macroData.map(
                                            (
                                                _,
                                                index,
                                            ) => (
                                                <Cell
                                                    key={
                                                        index
                                                    }
                                                    fill={
                                                        COLORS[
                                                            index
                                                            ]
                                                    }
                                                />
                                            ),
                                        )}
                                    </Pie>

                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Radar + AI */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >
                {/* Radar */}
                <Col xs={24} lg={12}>
                    <Card
                        title='📊 Nutrition Analysis'
                        bordered={false}
                    >
                        <div
                            style={{
                                height: 320,
                            }}
                        >
                            <ResponsiveContainer
                                width='100%'
                                height='100%'
                            >
                                <RadarChart
                                    data={
                                        nutritionData
                                    }
                                >
                                    <PolarGrid />

                                    <PolarAngleAxis
                                        dataKey='subject'
                                    />

                                    <PolarRadiusAxis />

                                    <Radar
                                        dataKey='value'
                                        stroke='#52c41a'
                                        fill='#52c41a'
                                        fillOpacity={
                                            0.4
                                        }
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                {/* AI Advice */}
                <Col xs={24} lg={12}>
                    <Card
                        title='🤖 AI Recommendations'
                        bordered={false}
                    >
                        <Space
                            direction='vertical'
                            size={16}
                            style={{
                                width: '100%',
                            }}
                        >
                            <Card
                                size='small'
                            >
                                <Title level={5}>
                                    Reduce Sugar Intake
                                </Title>

                                <Text type='secondary'>
                                    Your sugar
                                    consumption is
                                    slightly high this
                                    week.
                                </Text>
                            </Card>

                            <Card
                                size='small'
                            >
                                <Title level={5}>
                                    Increase Protein
                                </Title>

                                <Text type='secondary'>
                                    Add more lean
                                    protein to improve
                                    muscle recovery.
                                </Text>
                            </Card>

                            <Card
                                size='small'
                            >
                                <Title level={5}>
                                    Better Sleep
                                </Title>

                                <Text type='secondary'>
                                    Sleeping before
                                    11PM can improve
                                    metabolism.
                                </Text>
                            </Card>
                        </Space>
                    </Card>
                </Col>
            </Row>

            {/* Recipes */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >
                <Col span={24}>
                    <Card
                        title='🍽 Recommended Recipes'
                        bordered={false}
                    >
                        <List
                            itemLayout='horizontal'
                            dataSource={recipes}
                            renderItem={(
                                item,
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
                                                🍴
                                            </Avatar>
                                        }
                                        title={
                                            item.title
                                        }
                                        description={
                                            <Space>
                                                <Tag color='blue'>
                                                    Healthy
                                                </Tag>

                                                <Tag color='green'>
                                                    {
                                                        item.calories
                                                    }
                                                </Tag>
                                            </Space>
                                        }
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Tasks */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >
                <Col span={24}>
                    <Card
                        title='🏆 Weekly Goals'
                        bordered={false}
                    >
                        <Space
                            direction='vertical'
                            size={18}
                            style={{
                                width: '100%',
                            }}
                        >
                            <div>
                                <Text strong>
                                    Drink 2L Water Daily
                                </Text>

                                <Progress
                                    percent={72}
                                />
                            </div>

                            <div>
                                <Text strong>
                                    Complete 5 Workouts
                                </Text>

                                <Progress
                                    percent={60}
                                    status='active'
                                />
                            </div>

                            <div>
                                <Text strong>
                                    Reduce Junk Food
                                </Text>

                                <Progress
                                    percent={85}
                                />
                            </div>
                        </Space>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
