export type PaymentData = {
  fullName: string;
  username: string;
  email: string;
  cardNumber: string;
};

export type PaymentField = keyof PaymentData;
export type PaymentErrors = Partial<Record<PaymentField, string>>;
export type PaymentResult = { success: true } | { success: false; errors: PaymentErrors };

export const emptyPayment: PaymentData = {
  fullName: "",
  username: "",
  email: "",
  cardNumber: "",
};
