import {configureStore} from '@reduxjs/toolkit';
import loginReducer from "../features/loginReducer.js";
import loadingReducer from "../features/loadingReducer.js";

export const store = configureStore({
    reducer:{
        login:loginReducer,
        loading:loadingReducer
    }
});
export default store;