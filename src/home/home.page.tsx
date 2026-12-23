import { useEffect, useState } from "react";
import {
  TableNotifications,
  type Notification,
} from "./components/tableNotificartion";
import { CreateNotifications } from "./components/forms/createNotification";
import { deleteNotification, tableClient } from "./clients/table.client";
import { getToken } from "../auth/localStorage.adapter";

export const HomePage = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const fetchTableData = async () => {
    const token = getToken();
    const dataTable = await tableClient(token);
    setNotifications(dataTable);
  };

  useEffect(() => {
    fetchTableData();
  }, []);

  const handleDeleteNotification = async (id: string) => {
    const token = getToken();
    const response = await deleteNotification(id, token);
    if (response) {
      alert("notifications deleted");
      fetchTableData();
    }
  };

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="row">
            <CreateNotifications fetchData={fetchTableData} />
          </div>
          <div className="row">
            <h2>Home page</h2>
            <TableNotifications
              notifications={notifications}
              handleDeleteNotification={handleDeleteNotification}
            />
          </div>
        </div>
      </div>
    </>
  );
};
