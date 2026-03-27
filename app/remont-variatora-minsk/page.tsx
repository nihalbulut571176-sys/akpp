import { ReviewPage, getReviewMetadata } from "@/components/review-page";

export const metadata = getReviewMetadata("cvt");

export default function RemontVariatoraMinskPage() {
  return <ReviewPage serviceType="cvt" />;
}
