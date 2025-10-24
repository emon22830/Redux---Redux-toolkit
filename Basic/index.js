//defining constants
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const ADD_USER = 'ADD_USER';

//state
const initialCounterState = {
    count: 0,
   
}
const initialUserState = {
     users:[
        {name: 'MD EMON'}
    ]
}



//action - Objects - type, payload
const incrementCounter =()=>{
    return {
        type: INCREMENT
    }
}


const decrementCounter =()=>{
    return {
        type: DECREMENT
    }
}

const addUser =(name)=>{
    return {
        type: ADD_USER,
        payload: {name:"EVAN"}
    }
}