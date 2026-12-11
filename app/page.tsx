import { HomeView } from "@/components/HomeView";

/** Fixed when the site is built, so the timeline's "now" is the same on server and client. */
const NOW = new Date().toISOString().slice(0, 7);

export default function Home() {
  return <HomeView now={NOW} />;
}
