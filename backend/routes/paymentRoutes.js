const express = require("express");
const stripe = require("../config/stripe");

const router = express.Router();

router.post("/create-intent", async (req, res) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: req.body.amount * 100,
    currency: "inr"
  });
  res.json({ clientSecret: paymentIntent.client_secret });
});

module.exports = router;