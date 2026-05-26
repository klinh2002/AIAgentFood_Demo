// src/api/healthProfile.ts

import axios from 'axios';

const BASE_URL =
    'http://localhost:8080/health-profile';

/**
 * 根据用户ID查询Profile
 */
export function getHealthProfileByUserId(
    userId: number,
) {

    return axios.get(
        `${BASE_URL}/${userId}`,
    );
}

/**
 * 新增Profile
 */
export function createHealthProfile(
    data: any,
) {

    return axios.post(
        BASE_URL,
        data,
    );
}

/**
 * 修改Profile
 */
export function updateHealthProfile(
    data: any,
) {

    return axios.put(
        BASE_URL,
        data,
    );
}

/**
 * 删除Profile
 */
export function deleteHealthProfile(
    id: number,
) {

    return axios.delete(
        `${BASE_URL}/${id}`,
    );
}
