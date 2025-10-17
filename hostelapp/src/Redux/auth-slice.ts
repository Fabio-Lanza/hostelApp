import { createSlice, type PayloadAction } from "@reduxjs/toolkit"; 


export interface AuthState {
    value: {
        isAuth: boolean,
        username: string,
        uid: string,
        isModerator: boolean
    }
}

const initialState: AuthState = {
    value: {
        isAuth: false,
        username: "",
        uid: "",
        isModerator: false
    }
}


export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ username: string, uid: string, isModerator: boolean }>) => {
            state.value.isAuth = true;
            state.value.username = action.payload.username;
            state.value.uid = action.payload.uid;
            state.value.isModerator = false;
        },
        logout: () => {
            return initialState
        }
    }
})

export const { login, logout } = authSlice.actions

export default authSlice.reducer