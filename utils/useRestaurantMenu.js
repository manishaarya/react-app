import { useEffect, useState } from "react";
import { MENU_API } from "../utils/constants";
import { corsUrl } from "../utils/utilities";


export const useRestaurantMenu = (id) => {
  const [menuInfo, setMenuInfo] = useState(null);
  useEffect(() => {
    getData();
  }, []);
   const getData = async () => {
    const data = await fetch(corsUrl(MENU_API + id));
    const toJson = await data.json();
    const menuItems =
      toJson?.data?.cards[4]?.groupedCard.cardGroupMap.REGULAR.cards.filter(item=> item?.card?.card['@type'].includes('ItemCategory'));
    setMenuInfo(menuItems);
  };
  return menuInfo;
};

 