import WebHistory from "../model/webHistoryModel.js";
import mongoose from "mongoose";

export const createWebHistory = async (req, res) => {
  try {
    const webHistory = new WebHistory(req.body);
    await webHistory.save();
    res.status(201).json(webHistory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getWebHistories = async (req, res) => {
  try {
    const webHistories = await WebHistory.find();
    res.json(webHistories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getWebHistoryByUserId = async (req, res) => {
  try {
    const { id } = req.params;
    const history = await WebHistory.find({ userId: id }).sort({
      timestamp: -1,
    });
    res.status(200).json(history);
  } catch (err) {
    console.error("Erreur getWebHistoryByUserId:", err);
    res.status(500).json({
      error:
        "Erreur lors de la récupération de l’historique web de l’utilisateur.",
    });
  }
};

export const getMostVisitedByUser = async (req, res) => {
  try {
    const { id } = req.params;
    const agg = await WebHistory.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(id) } },
      { $group: { _id: "$url", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    res.json({
      labels: agg.map(e => e._id),
      values: agg.map(e => e.count)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getMostVisited = async (req, res) => {
  try {
    const mostVisited = await WebHistory.aggregate([
      {
        $group: {
          _id: "$url",
          title: { $first: "$title" }, // titre du site
          visits: { $sum: 1 },          // nombre total de visites
        },
      },
      { $sort: { visits: -1 } },
      { $limit: 10 },
    ]);

    // Format pour le frontend
    res.json({
      labels: mostVisited.map((item) => item.title || item._id),
      values: mostVisited.map((item) => item.visits),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMostVisitedGlobal = async (req, res) => {
  try {
    const agg = await WebHistory.aggregate([
      { $group: { _id: "$url", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    res.json({
      labels: agg.map(e => e._id),
      values: agg.map(e => e.count)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
