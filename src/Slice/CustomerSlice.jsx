import { createSlice } from "@reduxjs/toolkit";

const initialState = []
const CustomerSlice = createSlice({
    name:"customer",
    initialState,
    reducers:{
        addCustomer(state,action){//action.payload
            state.push(action.payload)
        },
        deleteCustomer(state,action){//action.payload
           let deletedIndex =  action.payload
           return state.filter((val,index) => index !== deletedIndex)
        }
    }
})

export const {addCustomer,deleteCustomer} = CustomerSlice.actions
export default CustomerSlice.reducer