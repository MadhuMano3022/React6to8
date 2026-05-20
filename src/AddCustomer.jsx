import React, { useEffect, useRef, useState } from 'react'
import { ViewCustomer } from './ViewCustomer'
import { addCustomer as addCustomerAction } from './Slice/CustomerSlice'
import { useDispatch } from 'react-redux'

export const AddCustomer = () => {
    const [input,setInput] = useState()
    const [customer,setCustomer] = useState([])
    const inputFocus = useRef("")
    const dispatch = useDispatch()


    useEffect(() => {
        inputFocus.current.focus()
    })

    const AddCustomer = (input) =>{
        if(input){
            dispatch(addCustomerAction(input))
            // setCustomer([...customer,input])
            // console.log(customer);
            setInput("")
        }
    }
  return (
    <div>
        <input type="text" ref={inputFocus} value={input} onChange={e=> setInput(e.target.value)}/>
        <button onClick={()=>AddCustomer(input)}>Add Customer</button>
        {/* <ViewCustomer customer={customer}/> */}
    </div>
  )
}
