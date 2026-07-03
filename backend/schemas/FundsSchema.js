const { Schema } = require("mongoose");

// Simplified virtual cash ledger. `balance` is total deposited cash;
// margin used against open positions is computed on read from PositionsModel
// rather than stored here, so it can never drift out of sync.
const FundsSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    balance: { type: Number, required: true, default: 100000 },
  },
  { timestamps: true }
);

module.exports = { FundsSchema };
