import React, { useState }from "react";
import { SubmitBtn } from "../buttons/SubmitBtn";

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
    <form onSubmit={handleSubmit} >
      <label htmlFor="name">Name</label>
      <input type="text" id="name" name="name" defaultValue={generalInfo.name} required />
      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" defaultValue={generalInfo.email} required />
      <label htmlFor="phone">Phone</label>
      <input type="tel" id="phone" name="phone" defaultValue={generalInfo.phone} required />
      <SubmitBtn />
    </form>
  );
}