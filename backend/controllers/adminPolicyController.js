const policyProduct = require('../models/PolicyProduct')
const { User } = require('../models/User');
const bcrypt = require('bcryptjs');
 
const addPolicy = async (req, res) => {
    try {
        const { code, title, description, premium, termMonths, minSumInsured } = req.body;
        const existingPolicy = await policyProduct.PolicyProduct.findOne({ $or: [{ code }, { title }] });
        if (existingPolicy) {
            return res.status(400).json({ message: 'Policy with this code or title already exists' });
        }
        const newPolicy = new policyProduct.PolicyProduct({ code, title, description, premium, termMonths, minSumInsured });
        await newPolicy.save();
        res.status(201).json({ message: 'Policy added successfully', policy: newPolicy });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
 
const updatePolicy = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const updatedPolicy = await policyProduct.PolicyProduct.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedPolicy) {
            return res.status(404).json({ message: 'Policy not found' });
        }       res.status(200).json({ message: 'Policy updated successfully', policy: updatedPolicy });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}

const deletePolicy = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedPolicy = await policyProduct.PolicyProduct.findByIdAndDelete(id);
        if (!deletedPolicy) {
            return res.status(404).json({ message: 'Policy not found' });
        }

        res.status(200).json({ message: 'Policy deleted successfully' });
    } catch (error) {

        res.status(500).json({ message: 'Server error' });
    }
};

const getAllPolicies = async (req, res) => {
    try {
        const policies = await policyProduct.PolicyProduct.find();
        res.status(200).json({ policies });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
};


const createAgent = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const agent = new User({ name, email, password: passwordHash, role: 'agent' });
        await agent.save();
        res.status(201).json({ message: 'Agent created successfully', agent: { _id: agent._id, name: agent.name, email: agent.email, role: agent.role, createdAt: agent.createdAt } });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const getAllAgents = async (req, res) => {
    try {
        const agents = await User.find({ role: 'agent' }).select('-password');
        res.status(200).json({ agents });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const { UserPolicy } = require('../models/UserPolicy .js');



// Assign agent to a policy (admin only)
const assignAgentsToPolicies = async (req, res) => {
    try {
        
        const policyId = req.params.policyId;
        const { assignedAgentId } = req.body;
        // Check agent exists and is role agent
        const agent = await User.findOne({ _id: assignedAgentId, role: 'agent' });
        if (!agent) {
            return res.status(404).json({ message: 'Agent not found' });
        }
        if (!policyId) {
            return res.status(400).json({ message: 'policyId is required in URL' });
        }
        const updatedPolicy = await UserPolicy.findByIdAndUpdate(policyId, { assignedAgentId }, { new: true });
        if (!updatedPolicy) {
            return res.status(404).json({ message: 'Polaicy not found' });
        }
        res.status(200).json({ message: 'Agent assigned to policy successfully', policy: updatedPolicy });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};


const listAllPurchasedPolicies = async (req, res) => {
  try {
    const policies = await UserPolicy.find()
      .populate('userId', 'name email') // populate user info as needed
      .populate('policyProductId', 'title code') // populate policy product info as needed
      .populate('assignedAgentId', 'name email') // agent info if needed
      .exec();
a
    res.status(200).json({ policies });
  } catch (error) {
    console.error('Error fetching purchased policies:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addPolicy, updatePolicy, deletePolicy, getAllPolicies, createAgent, getAllAgents, assignAgentsToPolicies  ,listAllPurchasedPolicies};