import React, { useState } from "react";
import { EditBtn } from "../buttons/EditBtn";
import { GeneralForm } from "../forms/GeneralForm";
import { GeneralCard } from "../cards/GeneralCard";
import { StyledSection } from "./Section.styled";


export const General = () => {

  const [showForm, setShowForm] = useState(false);
  const [generalInfo, setGeneralInfo] = useState();

  const handleClick = () => {
    setShowForm(true);
  }

  return (
    <StyledSection>
      <h2>General</h2>
      {showForm && <GeneralForm setGeneralInfo={setGeneralInfo} generalInfo={generalInfo} setShowForm={setShowForm} />}
      {generalInfo && <GeneralCard generalInfo={generalInfo} />}
      {!showForm && <EditBtn onClick={handleClick} />}
    </StyledSection>
  );
}