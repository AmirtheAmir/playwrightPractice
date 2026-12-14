export type User = {
  fullName: string;
  username: string;
  email: string;
  cardNumber: string;
};

// Our tiny internal "database"
export const users: User[] = [
  { fullName: "Amir Nasseri", username: "amir", email: "amir@example.com", cardNumber: "4111111111111111" },
  { fullName: "Sara Karimi", username: "sara", email: "sara@example.com", cardNumber: "5500005555555559" },
  { fullName: "John Smith", username: "john", email: "john@example.com", cardNumber: "340000000000009" },
];
