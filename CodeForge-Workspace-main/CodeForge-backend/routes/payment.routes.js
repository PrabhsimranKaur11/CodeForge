import express from "express";
import crypto from "crypto";
import mongoose from "mongoose";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import transporter from "../config/email.js";
import protectRoute, { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

const PLAN_PRICES = {
  pro: { name: "Forge Pro", monthly: 15, annual: 12 },
  team: { name: "Forge Team", monthly: 49, annual: 39 },
};

const PROMO_CODES = {
  FORGE20: 0.2,
  STUDENT50: 0.5,
  CHITKARA25: 0.25,
};

function computePricing(planId, billingCycle, promoCode) {
  const plan = PLAN_PRICES[planId];
  if (!plan) return null;

  const unit = billingCycle === "annual" ? plan.annual : plan.monthly;
  const baseTotal = billingCycle === "annual" ? unit * 12 : unit;
  const normalizedPromo = (promoCode || "").trim().toUpperCase();
  const discountRate = PROMO_CODES[normalizedPromo] || 0;
  const discountAmount = +(baseTotal * discountRate).toFixed(2);
  const subtotal = +(baseTotal - discountAmount).toFixed(2);
  const tax = +(subtotal * 0.18).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);

  return {
    planName: plan.name,
    baseTotal,
    discountAmount,
    tax,
    total,
    promoApplied: discountRate > 0 ? normalizedPromo : null,
  };
}

function normalizeMethod(method) {
  if (method === "upi") return "UPI";
  if (method === "netbanking") return "NetBanking";
  return "Card";
}

// POST /api/payments/razorpay/order - Create a real Razorpay Order
router.post("/razorpay/order", optionalAuth, async (req, res) => {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return res.status(503).json({
        message:
          "Razorpay is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (free at dashboard.razorpay.com) to CodeForge-backend/.env and restart the server.",
      });
    }

    const { planId = "pro", billingCycle = "annual", promoCode = "", email } = req.body;
    const cleanEmail = (email || req.user?.email || "").trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      return res.status(400).json({ message: "Valid billing email is required." });
    }

    const pricing = computePricing(planId, billingCycle, promoCode);
    if (!pricing) {
      return res.status(400).json({ message: "Invalid plan selected." });
    }

    // Razorpay expects amount in smallest currency unit (INR paise: 1 USD ≈ 85 INR)
    const amountInr = Math.max(1, Math.round(pricing.total * 85));
    const amountPaise = amountInr * 100;
    const receiptRef = `rcpt_${crypto.randomBytes(4).toString("hex")}`;

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${authHeader}`,
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt: receiptRef,
        notes: {
          planId,
          billingCycle,
          email: cleanEmail,
          usdTotal: String(pricing.total),
        },
      }),
    });

    const rzpData = await rzpRes.json().catch(() => ({}));
    if (!rzpRes.ok) {
      return res.status(502).json({
        message: rzpData.error?.description || "Failed to create Razorpay order.",
      });
    }

    res.json({
      orderId: rzpData.id,
      amount: rzpData.amount,
      currency: rzpData.currency,
      keyId,
      usdTotal: pricing.total,
      inrTotal: amountInr,
      planName: pricing.planName,
    });
  } catch (error) {
    console.error("Razorpay order error:", error.message);
    res.status(500).json({ message: "Could not initialize payment.", detail: error.message });
  }
});

// POST /api/payments/razorpay/verify - Verify cryptographic HMAC signature & record transaction
router.post("/razorpay/verify", optionalAuth, async (req, res) => {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return res.status(503).json({ message: "RAZORPAY_KEY_SECRET is missing." });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      planId = "pro",
      billingCycle = "annual",
      promoCode = "",
      email,
      userName,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Incomplete Razorpay payment verification payload." });
    }

    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Payment signature verification failed." });
    }

    const cleanEmail = (email || req.user?.email || "").trim().toLowerCase();
    const pricing = computePricing(planId, billingCycle, promoCode) || {
      planName: "Forge Pro",
      total: 0,
      discountAmount: 0,
      tax: 0,
      promoApplied: null,
    };

    const activatedAt = new Date();
    let emailSent = false;
    if (transporter && cleanEmail) {
      try {
        await transporter.sendMail({
          from: `"CodeForge Billing" <${process.env.EMAIL_USER}>`,
          to: cleanEmail,
          subject: `CodeForge Receipt: ${pricing.planName} (${razorpay_payment_id})`,
          html: `
            <div style="font-family:Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:16px;background:#ffffff;color:#0f172a;">
              <h2 style="margin:0 0 8px;color:#0f172a;">Payment Confirmed — ${pricing.planName}</h2>
              <p style="margin:0 0 18px;color:#475569;font-size:14px;">Your Razorpay payment was verified and your subscription is active.</p>
              <table style="width:100%;border-collapse:collapse;font-size:13px;background:#f8fafc;border-radius:10px;">
                <tr><td style="padding:10px 14px;color:#64748b;">Payment ID</td><td style="padding:10px 14px;text-align:right;font-weight:700;">${razorpay_payment_id}</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;">Order ID</td><td style="padding:10px 14px;text-align:right;">${razorpay_order_id}</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;">Plan &amp; Cycle</td><td style="padding:10px 14px;text-align:right;font-weight:700;">${pricing.planName} (${billingCycle})</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;border-top:1px solid #e2e8f0;font-weight:700;">Total Paid</td><td style="padding:10px 14px;text-align:right;border-top:1px solid #e2e8f0;font-weight:800;color:#0d9488;">$${pricing.total.toFixed(2)}</td></tr>
              </table>
            </div>
          `,
        });
        emailSent = true;
      } catch (mailErr) {
        console.error("Razorpay receipt email failed:", mailErr.message);
      }
    }

    let dbSaved = false;
    let savedTransaction = null;
    if (mongoose.connection.readyState === 1) {
      try {
        const targetUser = req.user
          ? await User.findById(req.user._id).maxTimeMS(3000)
          : cleanEmail
          ? await User.findOne({ email: cleanEmail }).maxTimeMS(3000)
          : null;

        if (targetUser) {
          targetUser.subscription = {
            plan: planId,
            billingCycle,
            txnId: razorpay_payment_id,
            amountPaid: pricing.total,
            activatedAt,
          };
          await targetUser.save();
        }

        savedTransaction = await Transaction.create({
          transactionId: razorpay_payment_id,
          userId: targetUser?._id || req.user?._id || null,
          userName: targetUser?.fullName || userName || cleanEmail.split("@")[0],
          userEmail: cleanEmail,
          type: "Subscription",
          description: `${pricing.planName} (${billingCycle === "annual" ? "Annual" : "Monthly"} Plan)`,
          amount: pricing.total,
          currency: "USD",
          paymentMethod: "Card",
          status: "Successful",
          orderRef: razorpay_order_id,
          metadata: {
            planId,
            planName: pricing.planName,
            billingCycle,
            promoCode: pricing.promoApplied,
            discountAmount: pricing.discountAmount,
            tax: pricing.tax,
            paymentDetail: "Razorpay Checkout",
            emailSent,
          },
        });
        dbSaved = true;
      } catch (dbErr) {
        console.warn("Razorpay DB save skipped:", dbErr.message);
      }
    }

    res.json({
      success: true,
      dbSaved,
      emailSent,
      transaction: savedTransaction,
      receipt: {
        txnId: razorpay_payment_id,
        orderRef: razorpay_order_id,
        planId,
        planName: pricing.planName,
        billingCycle,
        paymentMethod: "Razorpay",
        email: cleanEmail,
        amountPaid: pricing.total,
        date: activatedAt.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
      },
    });
  } catch (error) {
    console.error("Razorpay verify error:", error.message);
    res.status(500).json({ message: "Payment verification failed.", detail: error.message });
  }
});

// POST /api/payments/checkout
router.post("/checkout", optionalAuth, async (req, res) => {
  try {
    const {
      planId = "pro",
      billingCycle = "annual",
      paymentMethod = "card",
      email,
      cardName,
      promoCode,
      cardNumber,
      upiId,
      selectedBank,
    } = req.body;

    const cleanEmail = (email || req.user?.email || "").trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      return res.status(400).json({ message: "Valid billing email is required." });
    }

    if (!["monthly", "annual"].includes(billingCycle)) {
      return res.status(400).json({ message: "Invalid billing cycle." });
    }

    const pricing = computePricing(planId, billingCycle, promoCode);
    if (!pricing) {
      return res.status(400).json({ message: "Invalid plan selected." });
    }

    if (paymentMethod === "card") {
      const digits = String(cardNumber || "").replace(/\D/g, "");
      if (digits.length < 16) {
        return res.status(400).json({ message: "Valid 16-digit card number is required." });
      }
    } else if (paymentMethod === "upi") {
      if (!upiId || !String(upiId).includes("@")) {
        return res.status(400).json({ message: "Valid UPI ID is required." });
      }
    }

    const txnId = `TXN-CF-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
    const orderRef = `ORD-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const activatedAt = new Date();
    const paymentDetail =
      paymentMethod === "card"
        ? `Card ending in ${String(cardNumber).replace(/\D/g, "").slice(-4)}`
        : paymentMethod === "upi"
        ? `UPI (${upiId})`
        : `NetBanking (${selectedBank || "Bank"})`;

    // Send real confirmation email via Nodemailer
    let emailSent = false;
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"CodeForge Billing" <${process.env.EMAIL_USER}>`,
          to: cleanEmail,
          subject: `CodeForge Receipt: ${pricing.planName} (${txnId})`,
          html: `
            <div style="font-family:Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:16px;background:#ffffff;color:#0f172a;">
              <h2 style="margin:0 0 8px;color:#0f172a;">Welcome to ${pricing.planName}!</h2>
              <p style="margin:0 0 18px;color:#475569;font-size:14px;">Your CodeForge subscription is now active.</p>
              <table style="width:100%;border-collapse:collapse;font-size:13px;background:#f8fafc;border-radius:10px;">
                <tr><td style="padding:10px 14px;color:#64748b;">Transaction ID</td><td style="padding:10px 14px;text-align:right;font-weight:700;">${txnId}</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;">Order Reference</td><td style="padding:10px 14px;text-align:right;">${orderRef}</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;">Plan &amp; Cycle</td><td style="padding:10px 14px;text-align:right;font-weight:700;">${pricing.planName} (${billingCycle})</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;">Payment Method</td><td style="padding:10px 14px;text-align:right;">${paymentDetail}</td></tr>
                <tr><td style="padding:10px 14px;color:#64748b;border-top:1px solid #e2e8f0;font-weight:700;">Total Paid</td><td style="padding:10px 14px;text-align:right;border-top:1px solid #e2e8f0;font-weight:800;color:#0d9488;">$${pricing.total.toFixed(2)}</td></tr>
              </table>
              <p style="margin:18px 0 0;color:#64748b;font-size:12px;">Thank you for learning with CodeForge.</p>
            </div>
          `,
        });
        emailSent = true;
      } catch (mailErr) {
        console.error("Payment receipt email failed:", mailErr.message);
      }
    }

    // Persist subscription & Transaction record in MongoDB
    let dbSaved = false;
    let savedTransaction = null;
    const displayName = (cardName || req.user?.fullName || cleanEmail.split("@")[0]).trim();

    if (mongoose.connection.readyState === 1) {
      try {
        const targetUser = req.user
          ? await User.findById(req.user._id).maxTimeMS(3000)
          : await User.findOne({ email: cleanEmail }).maxTimeMS(3000);

        if (targetUser) {
          targetUser.subscription = {
            plan: planId,
            billingCycle,
            txnId,
            amountPaid: pricing.total,
            activatedAt,
          };
          await targetUser.save();
        }

        savedTransaction = await Transaction.create({
          transactionId: txnId,
          userId: targetUser?._id || req.user?._id || null,
          userName: targetUser?.fullName || displayName,
          userEmail: cleanEmail,
          type: targetUser?.subscription?.plan && targetUser.subscription.plan !== "free" ? "Upgrade" : "Subscription",
          description: `${pricing.planName} (${billingCycle === "annual" ? "Annual" : "Monthly"} Plan)`,
          amount: pricing.total,
          currency: "USD",
          paymentMethod: normalizeMethod(paymentMethod),
          status: "Successful",
          orderRef,
          metadata: {
            planId,
            planName: pricing.planName,
            billingCycle,
            promoCode: pricing.promoApplied,
            discountAmount: pricing.discountAmount,
            tax: pricing.tax,
            paymentDetail,
            emailSent,
          },
        });
        dbSaved = true;
      } catch (dbErr) {
        console.warn("Transaction DB save skipped (DB unavailable):", dbErr.message);
      }
    }

    res.json({
      success: true,
      dbSaved,
      emailSent,
      transaction: savedTransaction,
      receipt: {
        txnId,
        orderRef,
        planId,
        planName: pricing.planName,
        billingCycle,
        paymentMethod,
        email: cleanEmail,
        amountPaid: pricing.total,
        date: activatedAt.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
      },
    });
  } catch (error) {
    console.error("Checkout error:", error.message);
    res.status(500).json({ message: "Payment processing failed.", detail: error.message });
  }
});

// GET /api/payments/transactions - List, search, filter, sort, paginate & summary stats
router.get("/transactions", optionalAuth, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        message: "Database is currently unavailable. Please retry once MongoDB Atlas reconnects.",
      });
    }

    const {
      search = "",
      status = "All",
      type = "All",
      startDate = "",
      endDate = "",
      sortBy = "date_desc",
      page = "1",
      limit = "10",
    } = req.query;

    const query = {};

    if (search.trim()) {
      const q = search.trim();
      query.$or = [
        { transactionId: { $regex: q, $options: "i" } },
        { userName: { $regex: q, $options: "i" } },
        { userEmail: { $regex: q, $options: "i" } },
        { orderRef: { $regex: q, $options: "i" } },
      ];
    }

    if (status && status !== "All") {
      query.status = status;
    }

    if (type && type !== "All") {
      query.type = type;
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.createdAt.$lte = end;
      }
    }

    let sortObj = { createdAt: -1 };
    if (sortBy === "date_asc") sortObj = { createdAt: 1 };
    else if (sortBy === "amount_desc") sortObj = { amount: -1 };
    else if (sortBy === "amount_asc") sortObj = { amount: 1 };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [transactions, totalFiltered, summaryAgg] = await Promise.all([
      Transaction.find(query).sort(sortObj).skip(skip).limit(limitNum).maxTimeMS(4000),
      Transaction.countDocuments(query).maxTimeMS(4000),
      Transaction.aggregate([
        {
          $group: {
            _id: null,
            totalTransactions: { $sum: 1 },
            successfulCount: {
              $sum: { $cond: [{ $eq: ["$status", "Successful"] }, 1, 0] },
            },
            pendingCount: {
              $sum: { $cond: [{ $eq: ["$status", "Pending"] }, 1, 0] },
            },
            failedCount: {
              $sum: { $cond: [{ $eq: ["$status", "Failed"] }, 1, 0] },
            },
            refundedCount: {
              $sum: { $cond: [{ $eq: ["$status", "Refunded"] }, 1, 0] },
            },
            totalRevenue: {
              $sum: { $cond: [{ $eq: ["$status", "Successful"] }, "$amount", 0] },
            },
          },
        },
      ]),
    ]);

    const summary = summaryAgg[0] || {
      totalTransactions: 0,
      successfulCount: 0,
      pendingCount: 0,
      failedCount: 0,
      refundedCount: 0,
      totalRevenue: 0,
    };

    res.json({
      transactions,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: totalFiltered,
        totalPages: Math.max(1, Math.ceil(totalFiltered / limitNum)),
      },
      summary,
    });
  } catch (error) {
    console.error("Fetch transactions error:", error.message);
    res.status(500).json({ message: "Failed to load transactions.", detail: error.message });
  }
});

// GET /api/payments/transactions/:id
router.get("/transactions/:id", optionalAuth, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Database is currently unavailable." });
    }
    const { id } = req.params;
    const tx = mongoose.isValidObjectId(id)
      ? await Transaction.findById(id)
      : await Transaction.findOne({ transactionId: id });

    if (!tx) {
      return res.status(404).json({ message: "Transaction not found." });
    }
    res.json({ transaction: tx });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transaction details." });
  }
});

// POST /api/payments/transactions/:id/refund
router.post("/transactions/:id/refund", optionalAuth, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Database is currently unavailable." });
    }
    const { id } = req.params;
    const tx = mongoose.isValidObjectId(id)
      ? await Transaction.findById(id)
      : await Transaction.findOne({ transactionId: id });

    if (!tx) {
      return res.status(404).json({ message: "Transaction not found." });
    }
    if (tx.status === "Refunded") {
      return res.status(400).json({ message: "Transaction is already refunded." });
    }

    tx.status = "Refunded";
    await tx.save();

    if (tx.userId) {
      await User.findByIdAndUpdate(tx.userId, {
        subscription: { plan: "free", billingCycle: null, txnId: null, amountPaid: 0, activatedAt: null },
      });
    }

    res.json({ success: true, transaction: tx });
  } catch (error) {
    res.status(500).json({ message: "Refund failed.", detail: error.message });
  }
});

// GET /api/payments/status
router.get("/status", protectRoute, async (req, res) => {
  res.json({ subscription: req.user.subscription || { plan: "free" } });
});

// POST /api/payments/cancel
router.post("/cancel", optionalAuth, async (req, res) => {
  try {
    const cleanEmail = (req.body?.email || req.user?.email || "").trim().toLowerCase();

    if (mongoose.connection.readyState === 1) {
      const targetUser = req.user
        ? await User.findById(req.user._id).maxTimeMS(3000)
        : cleanEmail
        ? await User.findOne({ email: cleanEmail }).maxTimeMS(3000)
        : null;

      if (targetUser) {
        targetUser.subscription = {
          plan: "free",
          billingCycle: null,
          txnId: null,
          amountPaid: 0,
          activatedAt: null,
        };
        await targetUser.save();
      }
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: "Failed to cancel subscription." });
  }
});

export default router;
