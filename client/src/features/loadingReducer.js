import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    components: {}, // Her bileşen için yükleme durumu tutulacak
};

const loadingSlice = createSlice({
    name: 'loading',
    initialState,
    reducers: {
        startLoading: (state, action) => {
            state.components[action.payload] = true;
        },
        stopLoading: (state, action) => {
            state.components[action.payload] = false;
        },
    },
});

export const { startLoading, stopLoading } = loadingSlice.actions;
export default loadingSlice.reducer;
