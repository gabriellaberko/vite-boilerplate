import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";

export const EducationForm = () => {
  return (
    <form>
      <label for="schoolName">School Name</label>
      <input type="text" id="schoolName" name="schoolName" required />
      <label for="educationName">Education Name</label>
      <input type="text" id="educationName" name="educationName" required />
      <label for="startDate">Start date</label>
      <input type="date" id="startDate" name="startDate" required />
      <label for="endDate">End date</label>
      <input type="date" id="endDate" name="endDate" />
      <SubmitBtn />
    </form>
  );
}