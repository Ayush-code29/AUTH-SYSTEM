import express, { Router } from "express";
import paymentController from "../controllers/payment.controller.js";
const { createorder, verifypayment } = paymentController;
const router = Router()
router.post('/create-order',createorder)
router.post('/verify-payment',verifypayment)