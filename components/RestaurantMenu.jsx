import { useParams } from "react-router-dom";
import { Shimmer } from "./Shimmer";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import { ItemList } from "./ItemList";
import { useState } from "react";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

export const RestaurantMenu = () => {
  const { id } = useParams();
  const menuInfo = useRestaurantMenu(id);
  const [showIndex, setShowIndex] = useState(null);
  const showStateHandler = (index) => {
    setShowIndex(index);
  };
  if (menuInfo === null) return <Shimmer />;
  return (
    <>
      <div>Hello Iam in Menu </div>
      <Box sx={{ width: "100%" }}>
        {menuInfo?.map((item, index) => {
          return (
            <div key={item.card.card.title}>
              <div style={{ border: "1px solid black", padding: "5px" }}>
                {item?.card?.card.title}
                {showIndex !== index && <span
                  style={{ float: "right", cursor: "pointer" }}
                  onClick={()=>showStateHandler(index)}
                >
                  {" "}
                  {">"}{" "}
                </span> }
                {
                     showIndex === index   && <span
                  style={{ float: "right", cursor: "pointer" }}
                  onClick={()=>showStateHandler(false)}
                >
                  {" "}
                  {"V"}{" "}
                </span>
                }
          
              </div>
              <div
                style={{
                  display: "flex",
                  flexFlow: "row",
                  gap: "20px",
                  background: "lightgray",
                  padding: "20px",
                }}
              >
                {showIndex === index && (
                  <ItemList itemCards={item?.card?.card.itemCards}></ItemList>
                )}
              </div>
            </div>
          );
        })}
      </Box>
    </>
  );
};

export default RestaurantMenu;
