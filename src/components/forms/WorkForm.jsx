import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";

export const WorkForm = () => {
  return (
    <form>
      <label htmlFor="companyNames">Company Name</label>
      <input type="text" id="companyNames" name="companyNames" required />
      <label htmlFor="position">Position</label>
      <input type="text" id="position" name="position" required />
      <label htmlFor="responsibilities">Main responsibilities</label>
      <input type="text" id="responsibilities" name="responsibilities" required />
      <label htmlFor="startDate">Start date</label>
      <input type="date" id="startDate" name="startDate" required />
      <label htmlFor="endDate">End date</label>
      <input type="date" id="endDate" name="endDate" />
      <SubmitBtn />
    </form>
  );
}