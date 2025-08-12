import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchContents } from "../redux/contentSlice";
import SearchBox from "../components/SearchBox";
import Filters from "../components/Filters";
import ContentCard from "../components/ContentCard";

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.content);

  const [searchText, setSearchText] = useState("");
  const [selectedPricing, setSelectedPricing] = useState([]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchContents());
    }
  }, [dispatch, status]);

  const toggleOption = (option) => {
    if (selectedPricing.includes(option)) {
      setSelectedPricing(selectedPricing.filter((p) => p !== option));
    } else {
      setSelectedPricing([...selectedPricing, option]);
    }
  };

  const resetFilters = () => {
    setSelectedPricing([]);
    setSearchText("");
  };

  // Filter logic
  const filteredItems = items.filter((item) => {
    const name = (item.creator || "").toLowerCase();
    const title = (item.title || "").toLowerCase();
    const search = searchText.toLowerCase();

    const matchPricing =
      selectedPricing.length === 0 ||
      selectedPricing.includes(item.pricingOption);

    const matchSearch =
      name.includes(search) || title.includes(search);

    return matchPricing && matchSearch;
  });

  return (
    <div>
      
      <SearchBox searchText={searchText} setSearchText={setSearchText} />
      <div>
      <Filters
        selected={selectedPricing}
        toggleOption={toggleOption}
        reset={resetFilters}
      /></div>
    
    <div className="product-list-area">
      {status === "loading" && <p>Loading...</p>}

      {status === "succeeded" && (
        <div className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "10px",
            marginTop: "20px"
          }}
        >
          {filteredItems.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {status === "succeeded" && filteredItems.length === 0 && (
        <p>No items found.</p>
      )}
      </div>
    </div>
  );
}
