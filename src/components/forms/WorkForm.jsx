import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";
import { StyledForm, StyledFormRow, StyledLabel } from "./Form.styled";

export const WorkForm = () => {
  return (
    <StyledForm>
      <StyledFormRow>
        <StyledLabel htmlFor="companyNames">Company Name</StyledLabel>
        <input type="text" id="companyNames" name="companyNames" required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="position">Position</StyledLabel>
        <input type="text" id="position" name="position" required />
      </StyledFormRow>
      <StyledFormRow>
        <StyledLabel htmlFor="responsibilities">Main responsibilities</StyledLabel>
        <input type="text" id="responsibilities" name="responsibilities" required />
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