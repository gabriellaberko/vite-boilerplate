import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";

export const WorkForm = () => {
  return (
    <form>
      <label for="companyNames">Company Name</label>
      <input type="text" id="companyNames" name="companyNames" required />
      <label for="position">Position</label>
      <input type="text" id="position" name="position" required />
      <label for="responsibilities">Main responsibilities</label>
      <input type="text" id="responsibilities" name="responsibilities" required />
      <label for="startDate">Start date</label>
      <input type="date" id="startDate" name="startDate" required />
      <label for="endDate">End date</label>
      <input type="date" id="endDate" name="endDate" />
      <SubmitBtn />
    </form>
  );
}