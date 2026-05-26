// src/api/food.ts

import axios from 'axios';

const BASE_URL =
    'http://localhost:8080';

export const addFoodLog = (
    data: any,
) => {

    return axios.post(
        `${BASE_URL}/food-log`,
        data,
    );
};

export const getFoodLogs = (
    userId: number,
) => {

    return axios.get(
        `${BASE_URL}/food-log/${userId}`,
    );
};
