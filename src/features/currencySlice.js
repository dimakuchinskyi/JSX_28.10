import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";

export const fetchRates = createAsyncThunk(
    "currency/fetchRates",
    async () => {
        const response = await fetch("https://api.exchangerate.host/latest?base=UAH");
        const data = await response.json();
        if (data && data.success === false) {
            const msg = data.error?.info || data.error?.type || 'API error';
            throw new Error(msg);
        }
        return data;
    }
)
const currencySlice = createSlice({
    name: "currency",
    initialState: {rates: {}, status: "idle", selectedCurrency: 'USD', error: null, lastPayload: null},
    reducers:{
        setCurrency: (state, action) => {
            state.selectedCurrency = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRates.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchRates.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.lastPayload = action.payload || null;
                state.rates = (action.payload && action.payload.rates) ? action.payload.rates : {};
                if (!state.selectedCurrency) {
                    const keys = Object.keys(state.rates);
                    state.selectedCurrency = keys.length ? keys[0] : 'USD';
                }
            })
            .addCase(fetchRates.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error ? action.error.message : 'Unknown error';
            });

        }})

// const counterSlice = createSlice({
//     name: "counter",
//     initialState:{value:0},
//     reducers:{
//         increment: (state) => {state.value += 1},
//         decrement: (state) => {state.value -= 1},
//         incrementByAmount: (state, action) => {state.value += action.payload}
//     }
// })

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;