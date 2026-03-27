import { ReviewPage, getReviewMetadata } from "@/components/review-page";

export const metadata = getReviewMetadata("akpp");

export default function RemontAkppMinskPage() {
  return <ReviewPage serviceType="akpp" />;
}
