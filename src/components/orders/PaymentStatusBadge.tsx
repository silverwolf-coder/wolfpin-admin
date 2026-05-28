import type { PaymentStatus } from "../../types/order.types";

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
}

export function PaymentStatusBadge({ status }: PaymentStatusBadgeProps) {
  function getClassName() {
    if (status === "paid") {
      return "bg-cyan-300/10 text-cyan-300";
    }

    if (status === "waiting_payment") {
      return "bg-yellow-300/10 text-yellow-300";
    }

    return "bg-pink-400/10 text-pink-300";
  }

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-black ${getClassName()}`}>
      {status}
    </span>
  );
}