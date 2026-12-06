import PrivateRoute from "../../components/PrivateRoute";
import JoinedEventsList from "../../components/JoinedEventsList";

export const metadata = {
  title: "Joined Events",
};

export default function JoinedEventsPage() {
  return (
    <PrivateRoute>
      <JoinedEventsList />
    </PrivateRoute>
  );
}
