import type { formRegister } from "../hooks/useRegister";

export const registerClinet = async (payload: formRegister) => {
  try {
      const url = `${import.meta.env.VITE_URL_API}/users`;
    const response = await fetch(url, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const jsonResponse = await response.json();
    return jsonResponse;
  } catch (error: any) {
    if (error.statusCode === 500) {
        alert(error.message);
    }
    if(error.statusCode === 400){
        alert('campo invalido')
    }
    throw new Error(error)
  }
};
