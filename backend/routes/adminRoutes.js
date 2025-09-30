const express = require("express");
const router = express.Router();
const {
  addPolicy,
  updatePolicy,
  deletePolicy,
  getAllPolicies,
  createAgent,
  getAllAgents,
  assignAgentsToPolicies,
  listAllPurchasedPolicies
} = require("../controllers/adminPolicyController");
const adminMiddleware = require("../middlewares/adminMiddleware");
const authMiddleware  = require("../middlewares/authMiddleware");

router.post("/policy", authMiddleware, adminMiddleware, addPolicy);
router.patch("/policy/:id", authMiddleware, adminMiddleware, updatePolicy);
router.delete("/policy/:id", authMiddleware, adminMiddleware, deletePolicy);
router.get("/policies", authMiddleware, getAllPolicies);
router.post("/agent", authMiddleware, adminMiddleware, createAgent);
router.get("/agents", authMiddleware, adminMiddleware, getAllAgents);
router.get('/allpurchasedpolicies', authMiddleware ,adminMiddleware, listAllPurchasedPolicies);
router.put("/policies/:policyId/assign", authMiddleware, adminMiddleware, assignAgentsToPolicies);
module.exports = router; 