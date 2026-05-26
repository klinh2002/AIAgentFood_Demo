export const setUserInfo = (
    user: any,
) => {

    localStorage.setItem(
        'userInfo',
        JSON.stringify(user),
    );
};

export const getUserInfo = () => {

    const data =
        localStorage.getItem(
            'userInfo',
        );

    return data
        ? JSON.parse(data)
        : null;
};

export const isLogin = () => {

    return !!localStorage.getItem(
        'userInfo',
    );
};

export const logout = () => {

    localStorage.removeItem(
        'userInfo',
    );

    window.location.href =
        '/login';
};
