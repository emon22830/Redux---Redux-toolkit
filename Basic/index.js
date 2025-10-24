const {createStore} = require("redux");


// //defining constants
// const INCREMENT = 'INCREMENT';
// const DECREMENT = 'DECREMENT';
// const ADD_USER = 'ADD_USER';

// //state
// const initialCounterState = {
//     count: 0,
   
// }
// const initialUserState = {
//      users:[
//         {name: 'MD EMON'}
//     ]
// }



// //action - Objects - type, payload
// const incrementCounter =()=>{
//     return {
//         type: INCREMENT
//     }
// }


// const decrementCounter =()=>{
//     return {
//         type: DECREMENT
//     }
// }

// const addUser =(name)=>{
//     return {
//         type: ADD_USER,
//         payload: {name:"EVAN"}
//     }
// }



// //create reducer for counter
// const counterReducer = (state={count:0}, action)=>{
//     switch(action.type){
//         case INCREMENT:
//             return{
//                 ...state,
//                 count: state.count + 1
//             };


             

//          case DECREMENT:
//              return{
//                 ...state,
//                 count: state.count - 1,
//              };
//             default:
//                 state;

// }
// }


// //1.state
// //2.dispatch action
// //3.reducer
// //4.store-getState(), dispatch(), subscribe()

// const store = createStore(counterReducer);
// store.subscribe(()=>{
//     console.log(store.getState());
// })

// //dispatch action
// store.dispatch(incrementCounter());
// store.dispatch(incrementCounter());
// store.dispatch(incrementCounter());
// store.dispatch(decrementCounter());







// state -count:0
//action - increment, decrement, reset
//reducer
//store


//CONSTANTS
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";
const RESET = "RESET";



const initialState = {
    count: 0,
    amount: 0,
}

{
    type: INCREMENT
}






const incrementCounterAction = ()=>{
    return {
        type: INCREMENT,
    }
}

const decrementCounterAction = ()=>{
    return {
        type: DECREMENT,
    }
}

const resetCounterAction = ()=>{
    return {
        type: RESET,
    }
}


//Creating REDUCER
const counterReducer = (state=initialState, action)=>{
    switch(action.type){
           case INCREMENT:
            return {
                ...state,
                count: state.count + 1
            }
              case DECREMENT:
            return {
                ...state,
                count: state.count - 1
            }
              case RESET:
            return {
                ...state,
                count: 0
            }
            default:
                return state;

}
}

//store
const store = createStore(counterReducer);

store.subscribe(()=>{
    console.log(store.getState());
})


store.dispatch(incrementCounterAction());
store.dispatch(incrementCounterAction());
store.dispatch(decrementCounterAction());
store.dispatch(resetCounterAction());











