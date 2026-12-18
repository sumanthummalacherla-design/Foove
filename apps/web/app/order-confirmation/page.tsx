import OrderConfirmationContent from "./OrderConfirmationContent";

export default function OrderConfirmationPage({ searchParams }: { searchParams: Promise<{ orderId?: string }> }) {
  return <OrderConfirmationContent searchParams={searchParams} />;
}
