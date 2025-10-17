import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface HabitState {
    id: string,
    name: string,
    frequency: "daily" | "weekly";
    completedDates: string[];
    createdAt: string;
}

const initialState: HabitState[] = [];

const habitSlice = createSlice({
    name: "habit",
    initialState,
    reducers: {
        addHabit: (state, action: PayloadAction<{ name: string, frequency: "daily" | "weekly" }>) => {
            const newHabit:HabitState = { 
                id: Date.now().toString(), 
                name: action.payload.name, 
                frequency: action.payload.frequency, 
                completedDates: [], 
                createdAt: new Date().toISOString() };
            state.push(newHabit);
        },
        
        deleteHabit: (state, action: PayloadAction<string>) => {
            return state.filter((habit) => habit.id !== action.payload);
        },
    },
});


export const { addHabit,  deleteHabit } = habitSlice.actions;
export default habitSlice.reducer;