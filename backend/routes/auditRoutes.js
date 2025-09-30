const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middlewares/adminMiddleware'); 
const authMiddleware = require('../middlewares/authMiddleware');
const { AuditLog } = require('../models/AuditLog');
const { User } = require('../models/User');
const { Payment } = require('../models/Payment');
const { UserPolicy } = require('../models/UserPolicy ');
const Claim = require('../models/Claim');

// Get audit logs - admin only
router.get('/audit-logs', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const audit = await AuditLog.find().sort({ timestamp: -1 });
    if (!audit || audit.length === 0) {
      return res.status(404).json({ message: 'No audit logs found' });
    }
    res.status(200).json({ audit });
  } catch(error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


router.get('/summary', authMiddleware, async (req, res) => {
  try {
    const [usersCount, purchasedPoliciesCount, claimsCount] = await Promise.all([
      User.countDocuments(),
      UserPolicy.countDocuments(),
      Claim.countDocuments()
    ]);

    res.status(200).json({
      users: usersCount,
      purchasedPolicies: purchasedPoliciesCount,
      claims: claimsCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating summary', error: error.message });
  }
});



module.exports = router;
