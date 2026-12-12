const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config(); // To load your secret key securely

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/verify-payment", async (req, res) => {
  const { reference } = req.body;

  if (!reference) {
    return res.status(400).json({ status: 'failed', message: 'No reference provided' });
  }
  console.log('verifying reference:', reference);
  try {
    // Call Paystack API to verify the transaction reference
    const paystackResponse = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
          Connection: 'close',
        },
        family: 4,
        timeout: 30000,
      }
    );

    const paymentData = paystackResponse.data;

    // Check if Paystack confirms the transaction was successful
    if (paymentData.status === true && paymentData.data.status === 'success') {
      console.log('Payment verified successfully:', paymentData.data.reference);
      // 1. Verify that paymentData.data.amount matches your product price in kobo
      // 2. Give the user value (e.g., Update your database: user.isSubscribed = true)

      return res.status(200).json({
        status: 'success',
        message: 'Payment verified successfully',
        data: paymentData.data
      });
    } else {
      return res.status(400).json({
        status: 'failed',
        message: 'Transaction validation failed with Paystack'
      });
    }

  } catch (error) {
    console.error('Paystack verification error:', error.response?.data || error.message);
    return res.status(500).json({
      status: 'error',
      message: error.response?.data?.message || "Internal Server Error"
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});