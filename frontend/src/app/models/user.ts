export interface User {
  _id?: string; // Optional, as it comes from MongoDB
  name: string;
  email: string;
  password?: string; // Optional for security reasons when fetching users
  role?: 'customer' | 'admin' | 'agent';
  createdAt?: Date;
  updatedAt?: Date;
}