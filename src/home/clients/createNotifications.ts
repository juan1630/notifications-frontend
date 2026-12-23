export interface Payload {
    title: string;
    description: string;
    sendTo: string;
    chanel: string;
}

export const createNotificationclient = async (token: string, payload: Payload) => {
  const url = `${import.meta.env.VITE_URL_API}/notifications`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  return data;
};