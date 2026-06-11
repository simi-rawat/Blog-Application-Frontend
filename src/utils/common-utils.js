export const getAccessToken = () => sessionStorage.getItem('accessToken');

export const getRefreshToken = () => sessionStorage.getItem('refreshToken');

export const setAccessToken = (accessToken) => {
    sessionStorage.setItem('accessToken', `Bearer ${accessToken}`);
}

export const getType = (value, body) => {
    if (value.params) {
        return { params: body };
    } else if (value.query) {
        if (typeof body === 'object') {
            return { query: body._id };
        } else {
            return { query: body };
        }
    }
    return {};
}
