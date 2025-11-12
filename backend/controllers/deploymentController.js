const Deployment = require("../models/deploymentModel");

exports.addDeployment = async (req, res) => {
  try {
    const { version, status } = req.body;
    const newDeployment = new Deployment({ version, status });
    await newDeployment.save();
    res.json({ message: "Deployment saved ✅", data: newDeployment });
  } catch (error) {
    res.status(500).json({ message: "Error saving deployment", error });
  }
};

exports.getDeployments = async (req, res) => {
  try {
    const deployments = await Deployment.find().sort({ timestamp: -1 });
    res.json(deployments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching deployments", error });
  }
};
