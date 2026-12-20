const TOKEN_KEY = 'mjfx_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)

export const setToken = (token) => {
    if (!token) {
        throw new Error('setToken: token is missing')
    }
    localStorage.setItem(TOKEN_KEY, token)
}

export const clearToken = () => localStorage.removeItem(TOKEN_KEY)