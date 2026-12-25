import { getToken } from "../../../auth/localStorage.adapter";
import { createNotificationclient } from "../../clients/createNotifications";

interface PropData {
  fetchData: () => void;
}
export const CreateNotifications = ({ fetchData }: PropData) => {
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const token = getToken();
    const formData = new FormData(event.target);

    const formValue = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      chanel: formData.get("chanel") as string,
      sendTo: formData.get("sendTo") as string,
    };

    const response = await createNotificationclient(token, formValue);
    console.log(response)
    if (response.id) {
      fetchData();
      alert(`Notification sent to ${formValue.sendTo}`);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-5"
          type="text"
          name="title"
          placeholder="Title"
        />
        <input
          className="form-control mb-5"
          type="text"
          name="description"
          placeholder="description"
        />
        <input
          className="form-control mb-5"
          type="text"
          name="chanel"
          placeholder="SMS"
        />
        <input
          className="form-control mb-5"
          type="text"
          name="sendTo"
          placeholder="555 55 555"
        />
        <button className="btn w-100 mb-2">Create</button>
      </form>
    </>
  );
};
