const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const agentMiddleware = require('../middlewares/agentMiddleware');
const claimController = require('../controllers/claimController');
const router = express.Router();


// Submit a claim (customer only)
router.post('/submit-claims', authMiddleware, claimController.submitClaim);

// List claims (role-based)
router.get('/claimslist', authMiddleware, claimController.listClaims);

// Claim detail (role-based)
router.get('/claims/:id', authMiddleware, claimController.getClaimDetail);

// Update claim status (agent or admin)
router.put('/claims/:id/status', authMiddleware, (req, res, next) => {
  if (req.user.role === 'admin' || req.user.role === 'agent') {
    return next();
  } 
  return res.status(403).json({ message: 'Access denied. Agents or admins only.' });
}, claimController.updateClaimStatus);

//router.get('/pending-claims', authMiddleware, agentMiddleware, claimController.getPendingClaims);
module.exports = router; 