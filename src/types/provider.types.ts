export type TopupSupplier = "DIGIFLAZZ" | "TOKOVOUCHER";

export type PaymentGateway = "TRIPAY" | "DUITKU";

export interface SupplierConfig {
  id: string;
  name: string;
  supplier: TopupSupplier;
  isPrimary: boolean;
  isActive: boolean;
}

export interface PaymentGatewayConfig {
  id: string;
  name: string;
  gateway: PaymentGateway;
  isPrimary: boolean;
  isActive: boolean;
}