import { TextField } from "@mui/material";
import { Box, Button } from "@mui/material";
import { RestaurantCard } from "./RestaurantCard";
import { useState, useEffect, useMemo } from "react";
import { Shimmer } from "./Shimmer";
import { useRestaurantDataStore } from "../store/store";

export const Body = () => {
  const [filteredList, setFilteredList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const restaurantData = useRestaurantDataStore((state) => state.data);
  const setData = useRestaurantDataStore((state) => state.setData);

  useEffect(() => {
    const fetchRestaurants = async () => {
      await setData();
      setIsLoading(false);
    };
    fetchRestaurants();
  }, [setData]);

  useEffect(() => {
    if (restaurantData?.length > 0) {
      setFilteredList(restaurantData);
    }
  }, [restaurantData]);

  const handleFilterTopRated = () => {
    const topRated = restaurantData.filter(
      (item) => item.info.avgRating > 4.5
    );
    setFilteredList(topRated);
  };

  if (isLoading) {
    return <Shimmer />;
  }

  const handleSearch = (e) => {
    const searchValue = e.target.value.toLowerCase();
    const filtered = searchValue
      ? restaurantData.filter((item) =>
          item.info.name.toLowerCase().includes(searchValue)
        )
      : restaurantData;
    setFilteredList(filtered);
  };
  return (
    <div className="body">
      <div className="searchBox" style={{marginTop: "20px", display: 'flex', gap: '1rem'}}>
        <TextField id="outlined-basic" label="Search" variant="outlined" onKeyUp={handleSearch} />
        <Button variant="contained" onClick={handleFilterTopRated}>Show Top Rated</Button>
      </div>    
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, marginTop: 2 }}>
        {filteredList.length > 0  ?  filteredList.map((item) => (
          <RestaurantCard key={item.info.id} {...item.info} />
        )) : <div>No data found</div>}
      </Box>
    </div>
  );
};
