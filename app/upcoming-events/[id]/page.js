import EventDetailsClient from "../../../components/EventDetailsClient";

export const metadata = {
  title: "Event Details",
};

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  return <EventDetailsClient id={id} />;
}
