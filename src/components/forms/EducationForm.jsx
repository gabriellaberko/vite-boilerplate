import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";

export const EducationForm = () => {
  return (
    <form>
      <label htmlFor="schoolName">School Name</label>
      <input type="text" id="schoolName" name="schoolName" required />
      <label htmlFor="educationName">Education Name</label>
      <input type="text" id="educationName" name="educationName" required />
      <label htmlFor="startDate">Start date</label>
      <input type="date" id="startDate" name="startDate" required />
      <label htmlFor="endDate">End date</label>
      <input type="date" id="endDate" name="endDate" />
      <SubmitBtn />
    </form>
  );
}