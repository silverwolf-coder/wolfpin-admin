import type { OrderStatus } from "../../types/order.types";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  function getClassName() {
    if (status === "completed") {
      return "bg-cyan-300/10 text-cyan-300";
    }

    if (status === "pending_payment" || status === "processing_topup") {
      return "bg-yellow-300/10 text-yellow-300";
    }

    if (status === "failed" || status === "cancelled") {
      return "bg-pink-400/10 text-pink-300";
    }

    return "bg-white/10 text-slate-300";
  }

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-black ${getClassName()}`}>
      {status}
    </span>
  );
}