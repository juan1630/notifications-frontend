export const setLocalStorageAdapter = (token: string) => {
  localStorage.setItem("token", token);
};

export const getToken = (): string => {
  return localStorage.getItem("token") ?? "";
};
