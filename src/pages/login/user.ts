import axios from 'axios';

const request = axios.create({
    baseURL: 'http://localhost:8080',
    timeout: 5000,
});

export const loginApi = (
    data: any,
) => {

    return request.post(
        '/user/login',
        data,
    );
};

export const registerApi = (
    data: any,
) => {

    return request.post(
        '/user/register',
        data,
    );
};

export const getUserApi = (
    id: number,
) => {

    return request.get(
        `/user/${id}`,
    );
};

export const updateUserApi = (
    data: any,
) => {

    return request.put(
        '/user',
        data,
    );
};

export const updatePasswordApi = (
    data: any,
) => {

    return request.put(
        '/user/password',
        data,
    );
};
