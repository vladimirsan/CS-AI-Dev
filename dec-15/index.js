// Express handles HTTP requests. Mongoose reads and writes MongoDB documents.
const express = require("express");
const mongoose = require("mongoose");

// __dirname is this file's folder. Loading .env makes its values available in process.env.
process.loadEnvFile(__dirname + "/.env");

// ---------------------------------------------------------------------------------------
// A schema describes the fields and validation rules for a document.
// An organizer stores its own name. Each workshop stores the link back to its organizer.
const organizerSchema = new mongoose.Schema({
  // The organizer needs a text name. trim removes whitespace from both ends.
  name: { type: String, required: true, trim: true } //"   pizza    " --> "pizza"
});

const workshopSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },

  description: { type: String, required: true, trim: true },

  location: { type: String, required: true, trim: true },

  // Mongoose converts a valid date string from JSON into a Date.
  startsAt: { type: Date, required: true },

  // Capacity is required and must be a number of at least 1.
  capacity: { type: Number, required: true, min: 1 },

  // Each workshop is required to store one organizer's ID as an ObjectId.
  // ref tells populate() to look up this ID in the Organizer model.
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "Organizer", required: true }
});
// --------------------------------------------------------------------------------------
// Models use the schemas and give us methods like create() and find().
const Organizer = mongoose.model("Organizer", organizerSchema);
const Workshop = mongoose.model("Workshop", workshopSchema);

const app = express();
// Parse incoming JSON so the handlers can use it through req.body.
app.use(express.json());


// req contains the incoming request. res is how we send a response.
async function createOrganizer(req, res) {
  // Use an empty object as a fallback. The schema can then report a missing name.
  const body = req.body || {};
  const organizerData = { name: body.name };

  // await pauses this handler until create() saves the document and returns it with an _id.
  const savedOrganizer = await Organizer.create(organizerData);
  // Set the HTTP status to 201 Created, then send the saved document as JSON.
  res.status(201);
  res.json(savedOrganizer);
}

async function listOrganizers(req, res) {
  // With no filter, find() returns all organizers as an array.
  const organizers = await Organizer.find();
  res.json(organizers);
}

app.post("/organizers", createOrganizer);
app.get("/organizers", listOrganizers);

async function createWorkshop(req, res) {
  const body = req.body || {};
  // The client sends organizerId in the JSON body. The workshop stores it under organizer.
  const organizerId = body.organizerId;
  // An ID from JSON must be a string of 24 hexadecimal characters.
  const organizerIdHasValidFormat = mongoose.isObjectIdOrHexString(organizerId);

  if (!organizerIdHasValidFormat) {
    // 400 means the client supplied an invalid value. return stops the handler here.
    return res.status(400).json({ error: "Provide a valid organizerId." });
  }

  // This lookup checks that the organizer exists. findById() returns null if there is no match.
  const organizer = await Organizer.findById(organizerId);
  if (!organizer) {
    // A valid ID with no matching organizer gets 404 Not Found.
    return res.status(404).json({ error: "Organizer not found." });
  }

  // Copy the workshop fields we accept from the request before saving them.
  const workshopData = {
    title: body.title,
    description: body.description,
    location: body.location,
    startsAt: body.startsAt,
    capacity: body.capacity,
    // Store the ID from the organizer we found. Several workshops can store that same ID.
    organizer: organizer._id
  };

  // Mongoose validates the data against workshopSchema before saving it.
  const savedWorkshop = await Workshop.create(workshopData);
  res.status(201);
  res.json(savedWorkshop);
}

async function listWorkshops(req, res) {
  // With no filter, return workshops from every organizer.
  const workshops = await Workshop.find();
  res.json(workshops);
}

async function listWorkshopsWithOrganizers(req, res) {
  // populate() uses each organizer ID to include that organizer's document in the result.

  const workshops = await Workshop.find().populate("organizer");
  res.json(workshops);
}

app.post("/workshops", createWorkshop);
app.get("/workshops", listWorkshops);
app.get("/workshopspopulate", listWorkshopsWithOrganizers);

// Express recognizes error handlers by their four parameters, including next.
function handleRequestError(error, req, res, next) {
  // A missing required field or an invalid capacity fails schema validation.
  if (error.name === "ValidationError") {
    return res.status(400).json({ error: error.message });
  }
  // A CastError here means findById() could not convert the URL value into an ObjectId.
  if (error.name === "CastError") {
    return res.status(400).json({ error: "Invalid organizer ID." });
  }
  // The JSON parser reports this error when the request body contains malformed JSON.
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body." });
  }

  // Log unexpected errors on the server and send a generic 500 to the client.
  console.error(error);
  res.status(500).json({ error: "Something went wrong." });
}

app.use(handleRequestError);


async function start() {
  try {
    // MONGODB_URI holds the Atlas connection string loaded from .env.
    const atlasUri = process.env.MONGODB_URI;
    if (!atlasUri) {
      throw new Error("Set MONGODB_URI in .env using your Atlas connection string.");
    }

    // Connect to this demo's database before the server starts accepting requests.
    await mongoose.connect(atlasUri, { dbName: "mongoose_review_one_to_many" });

    // 127.0.0.1 keeps the server reachable only from this computer.
    app.listen(3000, "127.0.0.1", function () {
      console.log("Workshop API listening at http://127.0.0.1:3000");
    });
  } catch (error) {
    // Report startup failures and give Node a nonzero exit code.
    console.error(error.message);
    process.exitCode = 1;
  }
}

// Run the startup function once when Node loads this file.
start();