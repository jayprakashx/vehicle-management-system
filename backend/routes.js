const express = require("express");
const router = express.Router();
const Vehicle = require("./VehicleModel");


// GET vehicles (with search & filter)
router.get("/", async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};

    if (status && status !== "all") {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { vehicleNumber: { $regex: search, $options: "i" } },
        { ownerName: { $regex: search, $options: "i" } }
      ];
    }

    const vehicles = await Vehicle.find(query).sort({ entryTime: -1 });
    res.status(200).json(vehicles);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch data" });
  }
});

// ADD vehicle
router.post("/", async (req, res) => {
  const { vehicleNumber, ownerName, purpose, contact } = req.body;

  if (!vehicleNumber || !ownerName || !purpose) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  try {
    const existing = await Vehicle.findOne({
      vehicleNumber,
      status: "inside".toLowerCase()
    });

    if (existing) {
      return res.status(409).json({ message: "Vehicle already inside" });
    }

    const newVehicle = new Vehicle({
      vehicleNumber,
      ownerName,
      purpose,
      contact,
      status: "inside"
    });

    const saved = await newVehicle.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({
      message: err.code === 11000 ? "Vehicle already exists" : "Server error"
    });
  }
});

// EXIT vehicle
router.put('/exit/:id', async (req, res) => {
  const vehicle = await Vehicle.findByIdAndUpdate(
    req.params.id,
    {
      status: 'exited',
      exitTime: new Date()
    },
    { new: true }
  );

  res.json(vehicle);
});


// DELETE vehicle
router.delete("/:id", async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
