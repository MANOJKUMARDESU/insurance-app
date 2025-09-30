const { PolicyProduct } = require('../models/PolicyProduct');
const { UserPolicy } = require('../models/UserPolicy ');
const mongoose = require('mongoose');
const { AuditLog } = require('../models/AuditLog');
const policydetail = async (req, res) => {
    try {
        const { id } = req.params;
        const policy = await PolicyProduct.findById(id);
        if (!policy) { 
            return res.status(404).json({ message: 'Policy not found' });
        }
        res.status(200).json({ policy });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const purchasePolicy = async (req, res) => {
    try {
        const { id } = req.params; 
        const userId = req.user.id;
        const { startDate, premiumPaid, nominee, assignedAgentId } = req.body;
        const policy = await PolicyProduct.findById(id);
        if (!policy) {
            return res.status(404).json({ message: 'Policy not found' });
        }
        const start = startDate ? new Date(startDate) : new Date();
        const end = new Date(start);
        end.setMonth(end.getMonth() + policy.termMonths);
        if (!nominee || !nominee.name || !nominee.relation) {
            return res.status(400).json({ message: 'Nominee name and relation required' });
        }
        let agentId = assignedAgentId;
        if (!agentId) {
            // Find an admin user
            const { User } = require('../models/User');
            const adminUser = await User.findOne({ role: 'admin' });
            agentId = adminUser ? adminUser._id : undefined;
        }
        const userPolicy = new UserPolicy({
            userId,
            policyProductId: id,
            startDate: start,
            endDate: end,
            premiumPaid: premiumPaid || policy.premium,
            status: 'ACTIVE',
            nominee,
            assignedAgentId: agentId
        });
        await userPolicy.save();
        res.status(201).json({ message: 'Policy purchased successfully', userPolicy });
        // Log the Policy Purchase action
        await AuditLog.create({
            action: 'Policy Purchase',
            actorId: userPolicy.userId,
            details: {
                policyProductId:userPolicy.policyProductId,
                startDate: userPolicy.startDate, 
                termMonths: policy.termMonths, 
                premium: userPolicy.premiumPaid,
                nominee: userPolicy.nominee       },
            ip: "192.168.1.10",
            timestamp: new Date()
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const customerpolicies = async (req, res) => {
    try {
        const userId = req.user.id;
        const policies = await UserPolicy.find({ userId }).populate('policyProductId');
        res.status(200).json({ policies });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const cancelpolicy = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userPolicy = await UserPolicy.findOne({ _id: id, userId, status: 'ACTIVE' });

    if (!userPolicy) {
      const debug = await UserPolicy.find({ userId, status: 'ACTIVE' });
      return res.status(404).json({ message: 'Active policy not found for user', id, userId });
    }

    userPolicy.status = 'CANCELLED';
    await userPolicy.save();
    res.status(200).json({ message: 'Policy cancelled successfully', userPolicy });
    await AuditLog.create({
      action: 'Policy Cancellation',
      actorId: userPolicy.userId,
      details: {
        userPolicyId: userPolicy._id,
        policyProductId: userPolicy.policyProductId,
        cancellationReason: "User initiated cancellation"
      },
      ip: req.ip,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


// const cancelpolicy = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const userId = req.user.id;
//         const userPolicy = await UserPolicy.findOne({ userId, policyProductId: id, status: 'ACTIVE' });
//         if (!userPolicy) {
//             return res.status(404).json({ message: 'Active policy not found for user' });
//         }
//         userPolicy.status = 'CANCELLED';
//         await userPolicy.save();
//         res.status(200).json({ message: 'Policy cancelled successfully', userPolicy });
//         // Log the Policy Cancellation action
//         await AuditLog.create({
//             action: 'Policy Cancellation',
//             actorId: userPolicy.userId,
//             details: {
//                 userPolicyId: userPolicy._id,
//                 policyProductId: userPolicy.policyProductId,
//                 cancellationReason: "User initiated cancellation"
//             },
//             ip: "192.168.1.30",
//             timestamp: new Date()
//         });
//     } catch (error) {
//         res.status(500).json({ message: 'Server error' });
//     }
// };

module.exports = { policydetail, purchasePolicy, customerpolicies, cancelpolicy };
