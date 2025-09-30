export interface AuditLog {
  _id?: string; // MongoDB ObjectId
  action: string;
  actorId: string; // Reference to User._id
  details?: any; // Can be a dynamic object
  ip?: string;
  timestamp?: Date;
}