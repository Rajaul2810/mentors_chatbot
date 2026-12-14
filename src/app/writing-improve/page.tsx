import type { Metadata } from "next";
import WritingImproveApp from "./components/WritingImproveApp";

export const metadata: Metadata = {
  title: "Writing Improve | Mentors' Intelligence",
  description:
    "Practice academic, business, medical, and IELTS writing with levelled prompts—beginner to advanced.",
};

export default function WritingImprovePage() {
  return <WritingImproveApp />;
}
