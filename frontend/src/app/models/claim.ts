export interface Claim {
  _id?: string; // Optional MongoDB ObjectId
  userId: string; // Reference to User._id
  userPolicyId: string; // Reference to UserPolicy._id
  incidentDate: Date;
  description: string;
  amountClaimed: number;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  decisionNotes?: string;
  decidedByAgentId?: string; // Reference to User._id
  createdAt?: Date;
  updatedAt?: Date;
}
