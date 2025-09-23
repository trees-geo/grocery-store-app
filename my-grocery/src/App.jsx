import { useEffect, useState } from "react";
import "./App.css";
import { useGroceryContext } from "./components/context/StockContext";
import axios from "axios";
import { FilterGrocery } from "./components/filter/FilterGrocery";
import { SearchGrocery } from "./components/search/SearchGrocery";

function App() {
  const { groceryData, dispatcher } = useGroceryContext();
  const [category, setCategory] = useState([]);
  const [inStock, setInStock] = useState(false);
  const [search, setSearch] = useState('');
  useEffect(() => {
    axios
      .get("http://localhost:5173/data.json")
      .then(({ data }) => {
        setCategory([...new Set(data.map((i) => i.category))]);
        dispatcher({ type: "STOCK_DATA", payload: data });
      })
      .catch((e) => console.log(e));
  }, [dispatcher]);

  const getItem = (category) =>
    groceryData.map((item, idx) => {
      if (item.category === category) {

          if((inStock==false || (inStock==true && item.stocked==true)) && (item.name.includes(search.trim()))) {
            return (
              <div key={`${category}+fdsgs+${idx}`} className="flex">
                <div
                  className={`p-4 ${
                    item.stocked ? "text-2xl" : "text-red-500 text-2xl"
                  }`}
                >
                  {item.name}
                </div>
                <div className="text-2xl p-4">{item.price}</div>
              </div>
            );
          }
          
      }
      return null;
    });

  return (
    <>
    <div className="flex justify-center text-xl p-2">
        <SearchGrocery search={search} setSearch={setSearch}/>
      </div>
      <div className="flex justify-center text-xl p-2">
        <FilterGrocery setInStock={setInStock} inStock={inStock} />
      </div>
      <div className="flex-column">
        <div className="flex">
          <div className="text-2xl p-4 font-medium">Name</div>
          <div className="text-2xl p-4 font-medium">Price</div>
        </div>
        {category.map((c) => {
          return (
            <div key={`${c}+43fdsgs`}>
              <div className="text-2xl p-4 font-medium">{c}</div>
              {getItem(c)}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
