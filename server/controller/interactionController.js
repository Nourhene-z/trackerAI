import Interaction from "../model/interactionModel.js";
import User from "../model/userModel.js";
import mongoose from "mongoose";



//bch tzid interaction
export const createInteraction = async (req, res) => {
  try {
    const interaction = new Interaction(req.body);
    await interaction.save();
    res.status(201).json(interaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
  //tgeti inter
export const getInteractions = async (req, res) => {
  try {
    const interactions = await Interaction.find();
    res.json(interactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
  //recuperi les dattes
export const getAllDatesFromCreatedAt = async (req, res) => {
  try {
    const result = await Interaction.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      labels: result.map((r) => r._id),
      values: result.map((r) => r.count),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//kadech mn click par jour
export const getClicksPerDay = async (req, res) => {
  try {
    const clicksPerDay = await Interaction.aggregate([
      {
        $match: {
          type: { $regex: /^click_/ }, // inclut click_left, click_right, etc.
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }, //////
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      labels: clicksPerDay.map((item) => item._id),
      values: clicksPerDay.map((item) => item.count),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getInteractionsByUserId = async (req, res) => {
  try {
    const { id } = req.params;
    const interactions = await Interaction.find({ userId: id }).sort({//avec tri
      createdAt: -1, 
    });
    res.status(200).json(interactions);
  } catch (err) {
    res.status(500).json({
      error: "Erreur lors de la récupération des interactions utilisateur.",
    });
  }
};

export const getUserInteractionsStats = async (req, res) => {
  try {
    const agg = await Interaction.aggregate([
      { $group: { _id: "$userId", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const userIds = agg.map((e) => e._id);
    const users = await User.find({ _id: { $in: userIds } });
    const userMap = {};
    users.forEach((u) => {
      userMap[u._id] = u.username || u.email || u._id.toString();
    });
    res.json({
      labels: agg.map((e) => userMap[e._id] || e._id.toString()),
      values: agg.map((e) => e.count),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Interactions par jour pour un utilisateur donné //zeyda id al lokhra
export const getInteractionsPerDayByUser = async (req, res) => {
  try {
    const { id } = req.params;
    const matchUserId = mongoose.Types.ObjectId.isValid(id)
      ? new mongoose.Types.ObjectId(id)
      : id;

    const result = await Interaction.aggregate([
      { $match: { userId: matchUserId } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      labels: result.map((r) => r._id),
      values: result.map((r) => r.count),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Nombre d'interactions par type pour un utilisateur donné
export const getInteractionsCountByTypeByUser = async (req, res) => {
  try {
    const { id } = req.params; // string
    const userObjectId = new mongoose.Types.ObjectId(id); // conversion ici

    const result = await Interaction.aggregate([
      { $match: { userId: userObjectId } }, // match correct
      { $group: { _id: "$type", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      labels: result.map((r) => r._id),
      values: result.map((r) => r.count),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
