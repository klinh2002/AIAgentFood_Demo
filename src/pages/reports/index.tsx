// src/pages/reports/index.tsx

import {
    Card,
    Row,
    Col,
    Typography,
    Statistic,
    Progress,
    Space,
    Tag,
    List,
    Avatar,
} from 'antd';

import {
    RiseOutlined,
    HeartOutlined,
    FireOutlined,
    ThunderboltOutlined,
    WarningOutlined,
} from '@ant-design/icons';

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

const { Title, Text } =
    Typography;

const weightData = [
    {
        week: 'W1',
        weight: 72,
    },

    {
        week: 'W2',
        weight: 71.5,
    },

    {
        week: 'W3',
        weight: 71,
    },

    {
        week: 'W4',
        weight: 70.2,
    },
];

const calorieData = [
    {
        day: 'Mon',
        calories: 1900,
    },

    {
        day: 'Tue',
        calories: 2100,
    },

    {
        day: 'Wed',
        calories: 1800,
    },

    {
        day: 'Thu',
        calories: 2000,
    },

    {
        day: 'Fri',
        calories: 1750,
    },

    {
        day: 'Sat',
        calories: 2200,
    },

    {
        day: 'Sun',
        calories: 1850,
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

const aiInsights = [
    {
        title:
            'Improved Nutrition Balance',

        description:
            'Your protein intake improved by 18% this month.',
    },

    {
        title:
            'Weight Loss Progress',

        description:
            'You lost 1.8kg in the last 4 weeks.',
    },

    {
        title:
            'Better Sleep Pattern',

        description:
            'Average sleep duration increased to 7.2 hours.',
    },
];

export default function ReportsPage() {
    return (
        <div>

            {/* Header */}
            <div
                style={{
                    marginBottom: 24,
                }}
            >
                <Title level={2}>
                    📈 Health Reports
                </Title>

                <Text type='secondary'>
                    AI-powered health
                    analytics and nutrition
                    reports
                </Text>
            </div>

            {/* Stats */}
            <Row
                gutter={[16, 16]}
            >
                <Col xs={24} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='Health Score'
                            value={92}
                            suffix='/100'
                            prefix={
                                <HeartOutlined />
                            }
                        />

                        <Progress
                            percent={92}
                            status='active'
                        />
                    </Card>
                </Col>

                <Col xs={24} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='Weight Change'
                            value={-1.8}
                            suffix='kg'
                            prefix={
                                <RiseOutlined />
                            }
                        />

                        <Tag color='green'>
                            Improved
                        </Tag>
                    </Card>
                </Col>

                <Col xs={24} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='Avg Calories'
                            value={1940}
                            suffix='kcal'
                            prefix={
                                <FireOutlined />
                            }
                        />

                        <Tag color='blue'>
                            Balanced
                        </Tag>
                    </Card>
                </Col>

                <Col xs={24} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title='AI Score'
                            value={95}
                            suffix='%'
                            prefix={
                                <ThunderboltOutlined />
                            }
                        />

                        <Tag color='purple'>
                            Excellent
                        </Tag>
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
                {/* Weight Trend */}
                <Col xs={24} lg={12}>
                    <Card
                        title='⚖️ Weight Trend'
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
                                        weightData
                                    }
                                >
                                    <CartesianGrid
                                        strokeDasharray='3 3'
                                    />

                                    <XAxis dataKey='week' />

                                    <YAxis />

                                    <Tooltip />

                                    <Line
                                        type='monotone'
                                        dataKey='weight'
                                        stroke='#1677ff'
                                        strokeWidth={3}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                {/* Calories */}
                <Col xs={24} lg={12}>
                    <Card
                        title='🔥 Weekly Calories'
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
                                <BarChart
                                    data={
                                        calorieData
                                    }
                                >
                                    <CartesianGrid
                                        strokeDasharray='3 3'
                                    />

                                    <XAxis dataKey='day' />

                                    <YAxis />

                                    <Tooltip />

                                    <Bar
                                        dataKey='calories'
                                        fill='#52c41a'
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Macro + AI */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >
                {/* Macro */}
                <Col xs={24} lg={10}>
                    <Card
                        title='🥗 Nutrition Ratio'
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

                {/* AI Summary */}
                <Col xs={24} lg={14}>
                    <Card
                        title='🤖 AI Health Analysis'
                        bordered={false}
                    >
                        <Space
                            direction='vertical'
                            size={16}
                            style={{
                                width: '100%',
                            }}
                        >
                            {aiInsights.map(
                                (
                                    item,
                                    index,
                                ) => (
                                    <Card
                                        key={index}
                                        size='small'
                                    >
                                        <Title level={5}>
                                            {
                                                item.title
                                            }
                                        </Title>

                                        <Text type='secondary'>
                                            {
                                                item.description
                                            }
                                        </Text>
                                    </Card>
                                ),
                            )}
                        </Space>
                    </Card>
                </Col>
            </Row>

            {/* Risk Warning */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >
                <Col span={24}>
                    <Card
                        title='⚠️ Risk Warnings'
                        bordered={false}
                    >
                        <List
                            dataSource={[
                                {
                                    title:
                                        'High Sugar Intake',

                                    description:
                                        'Sugar consumption exceeded recommended level this week.',
                                },

                                {
                                    title:
                                        'Insufficient Water Intake',

                                    description:
                                        'Average daily water intake is below target.',
                                },

                                {
                                    title:
                                        'Low Fiber Intake',

                                    description:
                                        'Need more vegetables and fruits in your diet.',
                                },
                            ]}
                            renderItem={(
                                item,
                            ) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={
                                            <Avatar
                                                style={{
                                                    background:
                                                        '#faad14',
                                                }}
                                            >
                                                <WarningOutlined />
                                            </Avatar>
                                        }
                                        title={
                                            item.title
                                        }
                                        description={
                                            item.description
                                        }
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
