
import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

const validateShippingAddress = (address) => {
  if (!address || typeof address !== "object" || Array.isArray(address)) {
    return "Please provide shipping details.";
  }

  const fields = [
    "fullName",
    "phone",
    "addressLine",
    "city",
    "state",
    "postalCode",
    "country",
  ];

  for (const field of fields) {
    if (
      typeof address[field] !== "string" ||
      !address[field].trim()
    ) {
      return `Please provide ${field}.`;
    }
  }

  if (address.fullName.trim().length > 80) {
    return "Full name must be 80 characters or fewer.";
  }

  if (address.addressLine.trim().length > 200) {
    return "Address must be 200 characters or fewer.";
  }

  if (!/^[0-9]{10}$/.test(address.phone.trim())) {
    return "Please enter a valid 10-digit Indian mobile number.";
  }

  if (!/^[1-9][0-9]{5}$/.test(address.postalCode.trim())) {
    return "Please enter a valid 6-digit Indian PIN code.";
  }

  for (const field of ["city", "state", "country"]) {
    if (address[field].trim().length > 80) {
      return `${field} must be 80 characters or fewer.`;
    }
  }

  return null;
};

// POST /api/orders/checkout
export const checkout = async (req, res, next) => {
  const addressError = validateShippingAddress(
    req.body?.shippingAddress
  );

  if (addressError) {
    return res.status(400).json({
      success: false,
      message: addressError,
    });
  }

  const session = await mongoose.startSession();

  try {
    let createdOrder = null;

    await session.withTransaction(async () => {
      const cart = await Cart.findOne({
        user: req.user._id,
      }).session(session);

      if (!cart || cart.items.length === 0) {
        const error = new Error("Your cart is empty.");
        error.statusCode = 400;
        throw error;
      }

      const productIds = cart.items.map((item) => item.product);

      const products = await Product.find({
        _id: { $in: productIds },
      }).session(session);

      const productMap = new Map(
        products.map((product) => [
          product._id.toString(),
          product,
        ])
      );

      const orderItems = [];
      let subtotal = 0;

      for (const cartItem of cart.items) {
        const productId = cartItem.product.toString();
        const product = productMap.get(productId);

        if (!product) {
          const error = new Error(
            "A product in your cart is no longer available. Please update your cart."
          );
          error.statusCode = 400;
          throw error;
        }

        if (
          !Number.isInteger(cartItem.quantity) ||
          cartItem.quantity < 1
        ) {
          const error = new Error(
            `Invalid quantity for ${product.name}.`
          );
          error.statusCode = 400;
          throw error;
        }

        // Conditional update prevents stock from becoming negative.
        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: product._id,
            stock: { $gte: cartItem.quantity },
          },
          {
            $inc: { stock: -cartItem.quantity },
          },
          {
            new: true,
            session,
            runValidators: true,
          }
        );

        if (!updatedProduct) {
          const error = new Error(
            `Insufficient stock for ${product.name}. Only ${product.stock} unit(s) were available when checkout started. Please update your cart.`
          );
          error.statusCode = 400;
          throw error;
        }

        const itemTotal = product.price * cartItem.quantity;

        orderItems.push({
          product: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: cartItem.quantity,
          itemTotal,
        });

        subtotal += itemTotal;
      }

      const shippingFee = 0;
      const totalAmount = subtotal + shippingFee;

      const [order] = await Order.create(
        [
          {
            user: req.user._id,
            items: orderItems,
            shippingAddress: {
              fullName: req.body.shippingAddress.fullName.trim(),
              phone: req.body.shippingAddress.phone.trim(),
              addressLine: req.body.shippingAddress.addressLine.trim(),
              city: req.body.shippingAddress.city.trim(),
              state: req.body.shippingAddress.state.trim(),
              postalCode: req.body.shippingAddress.postalCode.trim(),
              country: req.body.shippingAddress.country.trim(),
            },
            subtotal,
            shippingFee,
            totalAmount,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            orderStatus: "Placed",
          },
        ],
        { session }
      );

      // Clear the cart only inside the same transaction.
      cart.items = [];
      await cart.save({ session });

      createdOrder = order;
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order: {
        _id: createdOrder._id,
        items: createdOrder.items,
        shippingAddress: createdOrder.shippingAddress,
        subtotal: createdOrder.subtotal,
        shippingFee: createdOrder.shippingFee,
        totalAmount: createdOrder.totalAmount,
        paymentMethod: createdOrder.paymentMethod,
        paymentStatus: createdOrder.paymentStatus,
        orderStatus: createdOrder.orderStatus,
        createdAt: createdOrder.createdAt,
      },
    });
  } catch (error) {
    next(error);
  } finally {
    await session.endSession();
  }
};
