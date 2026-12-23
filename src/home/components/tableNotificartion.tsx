interface Prop {
  notifications: Notification[];
  handleDeleteNotification: (token: string) => void;
}

export interface Notification {
  id: number;
  title: string;
  description: string;
  chanel: string;
  sendTo: string;
  status: string;
  createdAt: Date;
}

export const TableNotifications = ({
  notifications,
  handleDeleteNotification,
}: Prop) => {
  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">ID</th>
            <th scope="col">Title</th>
            <th scope="col">Description</th>
            <th scope="col">Status</th>
            <th scope="col">chanel</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {notifications.map((notification: Notification, indx) => {
            return (
              <tr key={notification.id}>
                <th scope="row"> {indx}</th>
                <td>{notification.id}</td>
                <td>{notification.title}</td>
                <td>{notification.description}</td>
                <td>{notification.chanel.toUpperCase()}</td>
                <td>{notification.status}</td>
                <td className="d-flex">
                  <button
                    className="btn btn-solid theme-danger"
                    onClick={() => {
                      handleDeleteNotification(String(notification.id));
                    }}
                  >
                    Delete
                  </button>
                  <button className="btn btn-solid theme-info"> Update </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};
