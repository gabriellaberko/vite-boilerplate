import React, { useState }from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";
import { StyledForm, StyledFormRow, StyledLabel } from "./Form.styled";

export const GeneralForm = ({ setGeneralInfo, generalInfo={}, setShowForm }) => {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const general = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone")
    };
    setGeneralInfo(general);
    setShowForm(false);
  }

  return (
    <StyledForm onSubmit={handleSubmit} >
      <StyledFormRow>
        <StyledLabel htmlFor="name">Name:</StyledLabel>
        <input type="text" id="name" name="name" defaultValue={generalInfo.name} required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="email">Email:</StyledLabel>
        <input type="email" id="email" name="email" defaultValue={generalInfo.email} required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="phone">Phone:</StyledLabel>
        <input type="tel" id="phone" name="phone" defaultValue={generalInfo.phone} required />
      </StyledFormRow>
      <SubmitBtn />
    </StyledForm>
  );
}