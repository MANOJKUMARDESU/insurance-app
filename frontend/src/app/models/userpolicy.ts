export interface UserPolicy {
  _id?: string; // MongoDB ID
  userId: string; // Reference to User._id
  policyProductId: string; // Reference to PolicyProduct._id
  startDate: Date;
  endDate: Date;
  premiumPaid: number;
  status?: 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
  assignedAgentId?: string; // Reference to User._id (optional)
  nominee: {
    name: string;
    relation: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}
