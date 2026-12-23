import { useState, type ChangeEvent } from "react";

export interface formRegister {
  password: string;
  fullName: string;
  email: string;
  phoneNumber: string;
}
export const useRegister = (initialValues:formRegister) => {
  const [formState, setFormState] = useState(initialValues);

  const handleChangeInput = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return {
    handleChangeInput,
    formState
  };
};
