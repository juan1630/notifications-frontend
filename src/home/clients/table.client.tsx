
export const tableClient = async (token: string) => {
  const url = `${import.meta.env.VITE_URL_API}/notifications`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  return data;
};

export const deleteNotification = async (id: string, token: string) => {
  const url = `${import.meta.env.VITE_URL_API}/notifications/${id}`;
  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  return data;
};
