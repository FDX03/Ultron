import express from "express";
import mongoose from "mongoose";
import fetch from "node-fetch";
import cors from "cors";

mongoose.connect("mongodb://127.0.0.1/ultron");

const Memoria = mongoose.model("Memoria",
  new mongoose.Schema({ conocimientos:Object })
);

const app = express();
app.use(cors());
app.use(express.json());

app.get("/buscar", async (req,res)=>{
  const r = await fetch(
    `https://api.duckduckgo.com/?q=${req.query.q}&format=json`
  );
  const j = await r.json();
  res.json({ resumen: j.AbstractText || "Sin resultados." });
});

app.post("/memoria", async (req,res)=>{
  let m = await Memoria.findOne();
  if (!m) m = await Memoria.create(req.body);
  else m.conocimientos = req.body.conocimientos;
  await m.save();
  res.json({ ok:true });
});

app.listen(3000);
