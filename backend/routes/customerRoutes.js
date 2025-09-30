const express = require("express");
const router = express.Router();

const {
  policydetail,
  purchasePolicy,
  customerpolicies,
  cancelpolicy,
} = require("../controllers/customerController");
const policyProduct = require("../models/PolicyProduct");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/allpolicies", authMiddleware, async (req, res) => {
  try {
    const policies = await policyProduct.PolicyProduct.find();    
    res.status(200).json({ policies });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
router.get("/policies/:id", authMiddleware, policydetail);
router.post("/policies/:id/purchase", authMiddleware, purchasePolicy);
router.get("/mypolicies", authMiddleware, customerpolicies);
router.put("/policies/:id/cancel", authMiddleware, cancelpolicy);

module.exports = router;
