import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface UserState {
    users: Array<{
        name: string,
        age: string,
        email: string,
        password: string,
        active: boolean
    }>
}

const initialState: UserState = {
    users: [],
}

export const createUserlice = createSlice({
    name: 'createUser',
    initialState: initialState,
    reducers: {
        addUser(state, action: PayloadAction<{ name: string, age: string, email: string, password: string, active: boolean }>) {
            const newUser = {
                name: action.payload.name,
                age: action.payload.age,
                email: action.payload.email,
                password: action.payload.password,
                active: action.payload.active
            }
            state.users.push(newUser)
        },
        removeUser(state, action) {
            state.users = state.users.filter(user => user.email !== action.payload)
        },
        removeAllUsers(state) {
            state.users = []
        },
    },
})

export const { addUser, removeUser, removeAllUsers } = createUserlice.actions

export default createUserlice.reducer