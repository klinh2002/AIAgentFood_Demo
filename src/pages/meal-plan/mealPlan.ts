import axios from 'axios';

const BASE_URL =
    'http://localhost:8080/meal-plan';

/**
 * 查询MealPlan
 */
export function getMealPlan(
    userId: number,
) {

    return axios.get(
        `${BASE_URL}/${userId}`,
    );
}

/**
 * 查询购物清单
 */
export function getShoppingList(
    userId: number,
) {

    return axios.get(
        `${BASE_URL}/shopping/${userId}`,
    );
}

/**
 * 保存MealPlan
 */
export function saveMealPlan(
    data: any,
) {

    return axios.post(
        BASE_URL,
        data,
    );
}
