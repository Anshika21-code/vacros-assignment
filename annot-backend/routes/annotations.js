const router = require("express").Router();
const Annotation = require("../models/Annotation");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  res.json(await Annotation.find({ userId: req.userId }));
});

router.post("/", auth, async (req, res) => {
  res.json(await Annotation.create({ ...req.body, userId: req.userId }));
});

router.put("/:id", auth, async (req, res) => {
  res.json(await Annotation.findByIdAndUpdate(req.params.id, req.body));
});

router.delete("/:id", auth, async (req, res) => {
  await Annotation.findByIdAndDelete(req.params.id);
  res.sendStatus(200);
});

module.exports = router;
