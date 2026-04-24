import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: String,
  dosage: String,
  expiryDate: Date,
  memberId: String,
  userId: String,
});

export default mongoose.model("Medicine", medicineSchema);