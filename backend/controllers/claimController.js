const Claim = require('../models/Claim');
const { UserPolicy } = require('../models/UserPolicy .js');
const { AuditLog } = require('../models/AuditLog');
// Submit a claim (customer only)
const submitClaim = async (req, res) => {
	try {
		const { policyId, incidentDate, description, amount } = req.body;
		if (!policyId || !incidentDate || !description || !amount) {
			return res.status(400).json({ message: 'All fields are required' });
		}
		// Ensure userId is ObjectId type
	const mongoose = require('mongoose');
	const userId = new mongoose.Types.ObjectId(req.user.id);
		const userPolicy = await UserPolicy.findOne({ _id: policyId, userId });
		if (!userPolicy) {
			return res.status(404).json({ message: 'Policy not found or not owned by user' });
		}
		// Create claim, associate agent if present
		const claim = new Claim({
			userId,
			userPolicyId: userPolicy._id,
			incidentDate,
			description,
			amountClaimed: amount,
			status: 'PENDING',
			assignedAgentId: userPolicy.assignedAgentId || undefined,
			decidedByAgentId: userPolicy.assignedAgentId || undefined
		});
		await claim.save();
		res.status(201).json({ message: 'Claim submitted', claim });
		// Log the Claim Submission action
		await AuditLog.create({
			action: 'Claim Submission',
			actorId: userId,
			details: {
				userPolicyId: claim.userPolicyId,
				incidentDate: claim.incidentDate,
				description: claim.description,
				amountClaimed: claim.amountClaimed,
			},
			ip: "192.168.1.15",
			timestamp: new Date()
			
		});
	} catch (error) {
		res.status(500).json({ message: 'Server error', error: error.message });
	}
};

// List claims (role-based)
const listClaims = async (req, res) => {
	try {
		
		let claims;
		if (req.user.role === 'admin') {
			claims = await Claim.find().populate('userId userPolicyId decidedByAgentId');
		} else if (req.user.role === 'agent') {
			claims = await Claim.find({}).populate('userId userPolicyId decidedByAgenatId');
			claims = claims.filter(c => c.decidedByAgentId && String(c.decidedByAgentId._id) === String(req.user.id));
		} else {
			claims = await Claim.find({userId:req.user.id}).populate('userPolicyId decidedByAgentId');
		}
		res.status(200).json({ claims });
	} catch (error) {
		res.status(500).json({ message: 'Server error' });
	}
};

// Claim detail (role-based)
const getClaimDetail = async (req, res) => {
	try {
		const claim = await Claim.findById(req.params.id).populate('userId userPolicyId decidedByAgentId');
		if (!claim) {
			return res.status(404).json({ message: 'Claim not found' });
		}
		// Only owner, assigned agent, or admin can view
		if (
			req.user.role === 'admin' ||
			(req.user.role === 'agent' && String(claim.decidedByAgentId?._id) === String(req.user.id)) ||
			String(claim.userId._id) === String(req.user._id)
		) {
			return res.status(200).json({ claim });
		}
		return res.status(403).json({ message: 'Access denied' });
	} catch (error) {
		res.status(500).json({ message: 'Server error' });
	}
};

// Update claim status (agent or admin)
const updateClaimStatus = async (req, res) => {
	try {
		const { status, notes } = req.body;
		if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
			return res.status(400).json({ message: 'Invalid status' });
		}
		const claim = await Claim.findById(req.params.id);
		if (!claim) {
			return res.status(404).json({ message: 'Claim not found' });
		}
		// Only admin or assigned agent can update
		const isAdmin = req.user.role === 'admin';
		const isAssignedAgent = claim.decidedByAgentId && String(claim.decidedByAgentId) === String(req.user.id);
		if (!isAdmin && !isAssignedAgent) {
			return res.status(403).json({ message: 'Access denied. Only admin or assigned agent can update status.' });
		}
		claim.status = status;
		claim.decisionNotes = notes || '';
		claim.decidedByAgentId = req.user.id;
		await claim.save();
		res.status(200).json({ message: 'Claim status updated', claim });
		// Log the Claim approval action 
		await AuditLog.create({
			action: 'claim status update',
			actorId: req.user.id,
			details: {
				claimId: claim._id,
				Status: claim.status,
				Notes: claim.decisionNotes,
				decidedByAgentId: claim.decidedByAgentId
			},
			ip: "192.168.1.20",
			timestamp: new Date()
			
		});
	} catch (error) { 
		res.status(500).json({ message: 'Server error' });
	}
};

// getPendingClaims = async (req, res) => {
// 	try {
// 		const claims = await Claim.find({ status: 'PENDING' }).populate('userId userPolicyId decidedByAgentId');
// 		res.status(200).json({ claims });
// 	} catch (error) {
// 		res.status(500).json({ message: 'Server error' });
// 	}
// };
module.exports = { submitClaim, listClaims, getClaimDetail, updateClaimStatus };
