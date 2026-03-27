import { ReviewPage, getReviewMetadata } from "@/components/review-page";

export const metadata = getReviewMetadata("dsg");

export default function RemontDsgMinskPage() {
  return <ReviewPage serviceType="dsg" />;
}
