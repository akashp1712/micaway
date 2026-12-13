import styles from "./guides.module.css";
import { GuideList, guideMetadata } from "./shared";

export const metadata = guideMetadata(
  "Mac microphone and meeting guides",
  "Learn how to mute a Mac microphone with AirPods, check a video call, troubleshoot head tracking and choose tools for remote meetings.",
  "/guides"
);

export default function GuidesPage() {
  return (
    <>
      <div className={styles.intro}>
        <h1>Mac microphone and meeting guides</h1>
        <p>
          Set up your first call, check what other people hear or find the right
          tool for your desk.
        </p>
      </div>
      <GuideList />
    </>
  );
}
