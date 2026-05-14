import { createSlice } from "@reduxjs/toolkit";


export const CounterSlice = createSlice({
    name: "Counter",
    initialState: {
        value: 0
    },
    reducers: {
        increment: (state) => {
            state.value += 1;

        },
        decrement: (state) => {
            if (state.value > 0) {
                state.value -= 1

            }

        },
        incByAmmount: (state, actions) => {
            state.value += actions.payload

        }
    }

})

export const {
    increment,
    decrement,
    incByAmmount
} = CounterSlice.actions;

export default CounterSlice.reducer;