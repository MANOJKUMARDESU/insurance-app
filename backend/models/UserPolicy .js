const mongoose = require('mongoose'); 
const userPolicySchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',    
        required: true 
    },
    policyProductId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PolicyProduct',
        required: true,
        unique: true
    },
    startDate: {
        type: Date,
        default: Date.now,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    premiumPaid: {
        type: Number,
        required: true  
    },
    status: {
        type: String,
        enum: ['ACTIVE', 'EXPIRED', 'CANCELLED'],
        default: 'ACTIVE'
    },
    assignedAgentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    nominee: {
        name: {
            type: String,   
            required: true
        },
        relation: {
            type: String,
            required: true
        },
    },
    createdAt: {    
        type: Date, 
        default: Date.now   
    },
},{timestamps: true});

exports.UserPolicy = mongoose.model('UserPolicy', userPolicySchema);