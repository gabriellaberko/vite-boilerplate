import React from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";

export const GeneralForm = () => {
  return (
    <form>
      <label for="name">Name</label>
      <input type="text" id="name" name="name" required />
      <label for="email">Email</label>
      <input type="email" id="email" name="email" required />
      <label for="phone">Phone</label>
      <input type="tel" id="phone" name="phone" required />
      <SubmitBtn />
    </form>
  );
}