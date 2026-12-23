interface loginClient {
  email: string;
  password: string;
}

export const LoginClient = async (payload: loginClient) => {
  try {
    const url = `${import.meta.env.VITE_URL_API}/auth/login`;
    const response = await fetch(url, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.log(error);
    if (error.statusCode === 500) {
      alert(error.message);
    }
    if (error.statusCode === 400) {
      alert("campo invalido");
    }
    throw new Error(error);
  }
};
