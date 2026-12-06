import PrivateRoute from "../../components/PrivateRoute";
import CreateEventForm from "../../components/CreateEventForm";

export const metadata = {
  title: "Create Event",
};

export default function CreateEventPage() {
  return (
    <PrivateRoute>
      <CreateEventForm />
    </PrivateRoute>
  );
}
