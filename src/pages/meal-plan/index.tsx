import {
    Card,
    Row,
    Col,
    Typography,
    Space,
    Tag,
    Button,
    List,
    Divider,
    Progress,
    Statistic,
    Tabs,
    Avatar,
    message,
} from 'antd';

import {
    FireOutlined,
    ReloadOutlined,
    ShoppingCartOutlined,
    ThunderboltOutlined,
} from '@ant-design/icons';

import {
    useEffect,
    useState,
} from 'react';

import {
    getMealPlan,
    getShoppingList,
    saveMealPlan,
} from './mealPlan';

const { Title, Text } =
    Typography;

export default function MealPlanPage() {

    /**
     * 当前用户
     */
    const userId = 1;

    /**
     * MealPlan
     */
    const [weekMeals, setWeekMeals] =
        useState<any[]>([]);

    /**
     * Shopping List
     */
    const [shoppingList, setShoppingList] =
        useState<string[]>([]);

    /**
     * 加载数据
     */
    const loadData =
        async () => {

            try {

                /**
                 * meal plan
                 */
                const mealRes =
                    await getMealPlan(
                        userId,
                    );

                const mealData =
                    mealRes.data || [];

                const formattedMeals =
                    mealData.map(
                        (item: any) => ({
                            day:
                            item.dayName,

                            breakfast:
                            item.breakfast,

                            lunch:
                            item.lunch,

                            dinner:
                            item.dinner,

                            snack:
                            item.snack,

                            calories:
                            item.calories,
                        }),
                    );

                setWeekMeals(
                    formattedMeals,
                );

                /**
                 * shopping list
                 */
                const shoppingRes =
                    await getShoppingList(
                        userId,
                    );

                const shoppingData =
                    shoppingRes.data || [];

                setShoppingList(
                    shoppingData.map(
                        (item: any) =>
                            item.itemName,
                    ),
                );

            } catch (error) {

                console.log(error);
            }
        };

    useEffect(() => {

        loadData();

    }, []);

    /**
     * AI重新生成
     */
    const regeneratePlan =
        async () => {

            try {

                /**
                 * 模拟AI数据
                 */
                const newMeals = [
                    {
                        day: 'Monday',
                        breakfast:
                            'Egg Toast',
                        lunch:
                            'Chicken Rice',
                        dinner:
                            'Salmon Salad',
                        snack:
                            'Banana',
                        calories: 2000,
                    },

                    {
                        day: 'Tuesday',
                        breakfast:
                            'Oatmeal',
                        lunch:
                            'Beef Salad',
                        dinner:
                            'Chicken Soup',
                        snack:
                            'Apple',
                        calories: 1900,
                    },
                ];

                const newShopping =
                    [
                        'Egg',
                        'Chicken',
                        'Rice',
                        'Banana',
                    ];

                /**
                 * 保存后端
                 */
                await saveMealPlan({
                    userId,

                    meals: newMeals,

                    shoppingList:
                    newShopping,
                });

                message.success(
                    'Meal plan regenerated',
                );

                /**
                 * 重新加载
                 */
                loadData();

            } catch (error) {

                console.log(error);

                message.error(
                    'Generate failed',
                );
            }
        };

    /**
     * 添加购物清单
     */
    const addShoppingList =
        () => {

            message.success(
                'Shopping list loaded',
            );
        };

    /**
     * 平均热量
     */
    const avgCalories =
        weekMeals.length > 0
            ? Math.round(
                weekMeals.reduce(
                    (
                        sum,
                        item,
                    ) =>
                        sum +
                        item.calories,
                    0,
                ) /
                weekMeals.length,
            )
            : 0;

    return (
        <div>

            {/* Header */}
            <div
                style={{
                    marginBottom: 24,
                }}
            >
                <Title level={2}>
                    🍽 AI Meal Plan
                </Title>

                <Text type='secondary'>
                    Personalized weekly
                    nutrition plan generated
                    by AI
                </Text>
            </div>

            {/* Top Summary */}
            <Row gutter={[16, 16]}>

                <Col xs={24} lg={18}>

                    <Card bordered={false}>

                        <Row gutter={16}>

                            <Col span={8}>
                                <Statistic
                                    title='Daily Avg Calories'
                                    value={
                                        avgCalories
                                    }
                                    suffix='kcal'
                                    prefix={
                                        <FireOutlined />
                                    }
                                />
                            </Col>

                            <Col span={8}>
                                <Statistic
                                    title='Protein Goal'
                                    value={120}
                                    suffix='g'
                                />
                            </Col>

                            <Col span={8}>
                                <Statistic
                                    title='AI Health Score'
                                    value={92}
                                    suffix='/100'
                                    prefix={
                                        <ThunderboltOutlined />
                                    }
                                />
                            </Col>

                        </Row>

                    </Card>

                </Col>

                {/* Actions */}
                <Col xs={24} lg={6}>

                    <Card bordered={false}>

                        <Space
                            direction='vertical'
                            style={{
                                width: '100%',
                            }}
                        >

                            <Button
                                type='primary'
                                icon={
                                    <ReloadOutlined />
                                }
                                block
                                onClick={
                                    regeneratePlan
                                }
                            >
                                Regenerate
                            </Button>

                            <Button
                                icon={
                                    <ShoppingCartOutlined />
                                }
                                block
                                onClick={
                                    addShoppingList
                                }
                            >
                                Add Shopping List
                            </Button>

                        </Space>

                    </Card>

                </Col>

            </Row>

            {/* Meal Plan */}
            <Row
                gutter={[16, 16]}
                style={{
                    marginTop: 8,
                }}
            >

                <Col xs={24} lg={17}>

                    <Card
                        title='📅 7-Day Meal Plan'
                        bordered={false}
                    >

                        <Tabs
                            items={weekMeals.map(
                                (meal) => ({
                                    key:
                                    meal.day,

                                    label:
                                    meal.day,

                                    children: (
                                        <div>

                                            {/* Meals */}
                                            <Row
                                                gutter={[
                                                    16,
                                                    16,
                                                ]}
                                            >

                                                <Col span={12}>
                                                    <Card size='small'>
                                                        <Title level={5}>
                                                            🌅 Breakfast
                                                        </Title>

                                                        <Text>
                                                            {
                                                                meal.breakfast
                                                            }
                                                        </Text>
                                                    </Card>
                                                </Col>

                                                <Col span={12}>
                                                    <Card size='small'>
                                                        <Title level={5}>
                                                            🍱 Lunch
                                                        </Title>

                                                        <Text>
                                                            {
                                                                meal.lunch
                                                            }
                                                        </Text>
                                                    </Card>
                                                </Col>

                                                <Col span={12}>
                                                    <Card size='small'>
                                                        <Title level={5}>
                                                            🌙 Dinner
                                                        </Title>

                                                        <Text>
                                                            {
                                                                meal.dinner
                                                            }
                                                        </Text>
                                                    </Card>
                                                </Col>

                                                <Col span={12}>
                                                    <Card size='small'>
                                                        <Title level={5}>
                                                            🍌 Snack
                                                        </Title>

                                                        <Text>
                                                            {
                                                                meal.snack
                                                            }
                                                        </Text>
                                                    </Card>
                                                </Col>

                                            </Row>

                                            {/* Nutrition */}
                                            <Divider />

                                            <Row gutter={16}>

                                                <Col span={12}>
                                                    <Text strong>
                                                        Calories
                                                    </Text>

                                                    <Progress
                                                        percent={
                                                            meal.calories /
                                                            25
                                                        }
                                                        status='active'
                                                    />
                                                </Col>

                                                <Col span={12}>
                                                    <Space wrap>

                                                        <Tag color='blue'>
                                                            High Protein
                                                        </Tag>

                                                        <Tag color='green'>
                                                            Healthy
                                                        </Tag>

                                                        <Tag color='purple'>
                                                            AI Generated
                                                        </Tag>

                                                    </Space>
                                                </Col>

                                            </Row>

                                        </div>
                                    ),
                                }),
                            )}
                        />

                    </Card>

                </Col>

                {/* Right */}
                <Col xs={24} lg={7}>

                    {/* Shopping List */}
                    <Card
                        title='🛒 Shopping List'
                        bordered={false}
                    >

                        <List
                            dataSource={
                                shoppingList
                            }
                            renderItem={(
                                item,
                            ) => (
                                <List.Item>

                                    <List.Item.Meta
                                        avatar={
                                            <Avatar>
                                                🥗
                                            </Avatar>
                                        }
                                        title={item}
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
