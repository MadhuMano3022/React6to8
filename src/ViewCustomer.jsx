import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCustomer } from './Slice/CustomerSlice'

export const ViewCustomer = (props) => {
    // const {customer} = props
    const customer = useSelector(state=>state.customer)
    const dispatch = useDispatch()
    const removeCustomer = (index) => {
         dispatch(deleteCustomer(index))
    }
  return (
    <div>
        <ul>
            {customer.map((customer,index) => {
                return <li>{customer} <button onClick={() => removeCustomer(index)}>Delete</button></li>
            })}
        </ul>
    </div>
  )
}
