const express = require("express");
const mongoose = require("mongoose");


process.loadEnvFile(__dirname + "/.env");

const workshopSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  // Mongoose converts a valid date string from JSON to a Date.
  startsAt: { type: Date, required: true },
  // Capacity is required and must be at least 1.
  capacity: {
    type: Number,
    required: true,
    min: 1
  }
});

const workshopModel = mongoose.model("Workshop", workshopSchema);

const app = express();
app.use(express.json());

app.post("/workshops", createWorkshop);
app.get("/workshops", listWorkshops);
app.patch("/workshops/:id", renameWorkshop);
app.delete("/workshops/:id", deleteWorkshop);
app.use(handleRequestError);

async function createWorkshop(req, res) {
  const body = req.body || {};
  const workshopData = {
    title: body.title,
    description: body.description,
    location: body.location,
    startsAt: body.startsAt,
    // capacity is the field we save. body.capacity is the value the client sent.
    capacity: body.capacity
  };

  const savedWorkshop = await workshopModel.create(workshopData);
  res.status(201);
  res.json(savedWorkshop);
}

async function listWorkshops(req, res) {
  const workshops = await workshopModel.find();
  res.json(workshops);
}

async function renameWorkshop(req, res) {
  const workshopId = req.params.id;
  const workshopDocument = await workshopModel.findById(workshopId);

  if (!workshopDocument) {
    return res.status(404).json({ error: "Workshop not found." });
  }

  const body = req.body || {};
  // This route assigns only the title, so save() leaves the other fields as they were.
  workshopDocument.title = body.title;
  await workshopDocument.save();
  res.json(workshopDocument);
}

async function deleteWorkshop(req, res) {
  const workshopId = req.params.id;
  const workshop = await workshopModel.findById(workshopId);

  if (!workshop) {
    return res.status(404).json({ error: "Workshop not found." });
  }

  await workshop.deleteOne();
  res.status(204).end();
}

function handleRequestError(error, req, res, next) {
  if (error.name === "ValidationError") {
    // Send a 400 with Mongoose's validation message so the client can see what to fix.
    return res.status(400).json({ error: error.message });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ error: "Invalid workshop ID." });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body." });
  }

  console.error(error);
  res.status(500).json({ error: "Something went wrong." });
}

async function start() {
  try {
    const atlasUri = process.env.MONGODB_URI;
    if (!atlasUri) {
      throw new Error("Set MONGODB_URI in .env using your Atlas connection string.");
    }

    await mongoose.connect(atlasUri, { dbName: "mongoose_review_richer_schema" });
    app.listen(3100, "127.0.0.1", function () {
      console.log("Workshop API listening at http://127.0.0.1:3000");
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

start();
