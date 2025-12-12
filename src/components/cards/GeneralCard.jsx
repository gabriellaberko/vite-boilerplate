import React from "react";

export const GeneralCard = ({ generalInfo }) => {
  return (
    <div>
      <h3>{generalInfo.name}</h3>
      <p>{generalInfo.email}</p>
      <p>{generalInfo.phone}</p>
    </div>
  );
}