export interface Payment {
  _id?: string; // Optional MongoDB ObjectId
  userId: string; // Reference to User._id
  userPolicyId: string; // Reference to UserPolicy._id
  amount: number;
  method: 'CARD' | 'NET BANKING' | 'OFFLINE' | 'SIMULATED';
  reference: string;
  createdAt?: Date;
}
