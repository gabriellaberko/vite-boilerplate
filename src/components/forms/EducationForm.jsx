import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";
import { StyledForm, StyledFormRow, StyledLabel } from "./Form.styled";

export const EducationForm = () => {
  return (
    <StyledForm>
      <StyledFormRow>
        <StyledLabel htmlFor="schoolName">School Name</StyledLabel>
        <input type="text" id="schoolName" name="schoolName" required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="educationName">Education Name</StyledLabel>
        <input type="text" id="educationName" name="educationName" required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="startDate">Start date</StyledLabel>
        <input type="date" id="startDate" name="startDate" required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="endDate">End date</StyledLabel>
        <input type="date" id="endDate" name="endDate" />
      </StyledFormRow>
      <SubmitBtn />
    </StyledForm>
  );
}