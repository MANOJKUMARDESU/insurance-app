const express = require("express");
const dotenv = require("dotenv");
const Claim = require("./models/Claim");
dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;
const mongoose = require("mongoose");
const MONGO_URL = process.env.MONGO_URL;
app.cors = require("cors");
app.use(app.cors());
app.use(
  "/api/v1",
  require("./routes/authroutes"),
  require("./routes/claimRoutes"),
  require("./routes/paymentRoutes")
);

app.use("/api/v1/agent", require("./routes/agentRoutes"));
app.use("/api/v1/admin", require("./routes/adminRoutes") , require("./routes/auditRoutes"));
app.use("/api/v1/customer", require("./routes/customerRoutes"));
mongoose
  .connect(MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/pending-claims", async(req, res) => {
  try{
    const claims = await Claim.find({decidedByAgentId:req.user.id,status: 'PENDING' }).populate('userId userPolicyId decidedByAgentId');
    res.status(200).json({ claims });
  }catch(error){
    res.status(500).json({ message: 'Server error' });
  }
});
