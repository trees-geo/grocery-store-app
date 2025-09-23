export const SearchGrocery = ({setSearch, search}) =>{
    return <input type='text' value={search} placeholder='Search...' onChange={(e)=>setSearch(e.target.value)}/>
}