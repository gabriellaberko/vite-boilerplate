import React from "react";
import { StyledCard } from "./Card.styled";

export const GeneralCard = ({ generalInfo }) => {
  return (
    <StyledCard>
      <h3>{generalInfo.name}</h3>
      <p>{generalInfo.email}</p>
      <p>{generalInfo.phone}</p>
    </StyledCard>
  );
}