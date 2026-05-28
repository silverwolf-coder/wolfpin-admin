import type { FulfillmentStatus } from "../../types/order.types";

interface FulfillmentStatusBadgeProps {
  status: FulfillmentStatus;
}

export function FulfillmentStatusBadge({ status }: FulfillmentStatusBadgeProps) {
  function getClassName() {
    if (status === "success") {
      return "bg-cyan-300/10 text-cyan-300";
    }

    if (status === "processing" || status === "not_started") {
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