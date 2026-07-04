import { useState } from "react";

export const ItemList = ({ itemCards }) => {
  return (
    <>
      {itemCards.map((elem) => {
        return (
          <div
            key={elem.card.info.id}
            style={{
              border: "1px solid darkgrey",
              padding: "10px",
              boxShadow:
                "rgba(0, 0, 0, 0.2) 0px 2px 1px -1px, rgba(0, 0, 0, 0.14) 0px 1px 1px 0px, rgba(0, 0, 0, 0.12) 0px 1px 3px 0px",
              borderRadius: "4px",
              backgroundColor: "white",
            }}
          >
            <img
              height="144"
              loading="lazy"
              style={{ width: "100%", objectFit: "cover" }}
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
                elem.card.info.imageId
              }
            ></img>
            <div>Category: {elem.card.info.category}</div>
            <div>Price: {elem.card.info.defaultPrice}</div>
            <div>Details: {elem.card.info.description}</div>
            <div>Name: {elem.card.info.name}</div>
          </div>
        );
      })}
    </>
  );
};
