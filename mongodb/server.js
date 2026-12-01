require("dotevn").config();
const express = require ("express");
const mongoose = require("mongoose");
const student = require("./student");
const app = express();
app.use(express.json());