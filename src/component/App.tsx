import Navbar from "./navbar/navbar";
import { useState, useEffect } from "react";
import Hero from "./body/hero/hero";
import Card from "./body/card";
import SearchView from "./body/searchView";

export type CardProps = {
  apiData: Game[];
};

export type Game = {
  thumb: string;
  dealID: string;
  title: string;
  salePrice: string;
  normalPrice: string;
  steamRatingText: string;
  steamRatingPercent: string;
  dealRating: string;
  savings: number;
};

export type NavbarProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  onSearch: (query: string) => void;
};

function App() {
  const [apiData, setApiData] = useState<Game[]>([]);
  const [display, setDisplay] = useState<Game[]>([]);
  const [onSearch, setOnSearch] = useState(false);
  const [search, setSearch] = useState("");

  const featuredGames = display.slice(0, 6);

  async function getApiData(query: string = "") {
    try {
      let URL = "https://www.cheapshark.com/api/1.0/deals";

      if (query) {
        URL += `?title=${query}`;
        const res = await fetch(URL);
        const data: Game[] = await res.json();
        setApiData(data);
        setOnSearch(true);
      } else {
        const res = await fetch(URL);
        const data: Game[] = await res.json();
        setDisplay(data);
        setOnSearch(false);
      }
    } catch (error) {
      console.log("error", error);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      await getApiData();
    };

    fetchData();
  }, []);

  return (
    <>
      <Navbar search={search} setSearch={setSearch} onSearch={getApiData} />
      <div className="my-10 flex justify-center px-32">
        <Hero />
      </div>
      <div className="my-10 flex justify-center">
        {onSearch ? (
          <SearchView apiData={featuredGames} />
        ) : (
          <>
            <div className="flex flex-col items-center gap-10">
              <h1 className="text-3xl underline">Event & discount</h1>
              <Card apiData={featuredGames} />
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default App;
