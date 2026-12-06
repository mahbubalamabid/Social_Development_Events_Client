import PrivateRoute from "../../components/PrivateRoute";
import ManageEventsList from "../../components/ManageEventsList";

export const metadata = {
  title: "Manage Events",
};

export default function ManageEventsPage() {
  return (
    <PrivateRoute>
      <ManageEventsList />
    </PrivateRoute>
  );
}
