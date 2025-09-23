import { createContext, useContext, useReducer } from "react";

const GroceryContext = createContext();
// eslint-disable-next-line react-refresh/only-export-components
export const useGroceryContext = () =>{
    return useContext(GroceryContext)
}

const reducerFunc = (state, action) => {
const {type, payload} = action
switch (type) {
    case "STOCK_DATA":
        return [...payload]
    default:
        return state;
}
}
const GroceryProvider = ({children}) => {
    const [groceryData, dispatcher] = useReducer(reducerFunc, [])
    return (
        <GroceryContext.Provider value={{groceryData, dispatcher}}>
            {children}
        </GroceryContext.Provider>
    )
}

export default GroceryProvider;