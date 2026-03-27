import { ReviewPage, getReviewMetadata } from "@/components/review-page";

export const metadata = getReviewMetadata("mkpp");

export default function RemontMkppMinskPage() {
  return <ReviewPage serviceType="mkpp" />;
}
