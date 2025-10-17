import { configureStore } from '@reduxjs/toolkit'
import habitsReducer from './habit-Slice'
import createUserlice from './createUser-slice'
import authSlice from './auth-slice'


function loadState() {
  try {
    const serializedState = localStorage.getItem('createUser');
    if (serializedState === null) return undefined;
    return { createUser: JSON.parse(serializedState) };
  } catch (err) {
    return undefined;
  }
}

export const store = configureStore({
    reducer: {
       habits: habitsReducer,
       createUser:createUserlice,
       auth: authSlice

    },
    preloadedState: loadState(),
})


// Save state to localStorage on changes
store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem('createUser', JSON.stringify(state.createUser));
  } catch (err) {
    // Ignore write errors
  }
});


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store