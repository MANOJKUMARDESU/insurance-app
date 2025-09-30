const Payment = require('../models/Payment');

// const recordPayment = async (req, res) => {
//   try {
//     const { policyId, amount, method, reference } = req.body;
//     if (!policyId || !amount || !method || !reference) {
//       return res.status(400).json({ message: 'All fields are required' });
//     }
//     const payment = new Payment({
//       userId: req.user.id,
//       userPolicyId: policyId,
//       amount,
//       method,
//       reference
//     });
//     await payment.save();
//     res.status(201).json({ message: 'Payment recorded', payment });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// };
const mongoose = require('mongoose');
const { UserPolicy } = require('../models/UserPolicy ');  // Destructured import (named export)
// const Payment = require('../models/Payment');            // Default export

const recordPayment = async (req, res) => {
  try {
    const { policyId, amount, method, reference } = req.body;
    if (!policyId || !amount || !method || !reference) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(policyId) || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    const userPolicy = await UserPolicy.findOne({
      _id: policyId,
      userId,
      status: 'ACTIVE'
    });

    if (!userPolicy) {
      return res.status(400).json({ message: 'Active policy not found for payment' });
    }

    const payment = new Payment({
      userId,
      userPolicyId: policyId,
      amount,
      method,
      reference
    });

    await payment.save();

    res.status(201).json({ message: 'Payment recorded', payment });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};



const listUserPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id });
    res.status(200).json({ payments });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { recordPayment, listUserPayments };