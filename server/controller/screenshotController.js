import Screenshot from "../model/screenshotModel.js";
  //add screenshot
export const createScreenshot = async (req, res) => {
  try {
    const screenshot = new Screenshot(req.body);
    await screenshot.save();
    res.status(201).json(screenshot);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//tgeti scr
export const getScreenshots = async (req, res) => {
  try {
    const screenshots = await Screenshot.find();
    res.json(screenshots);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

 //bel id donne
export const getScreenshotsByUserId = async (req, res) => {
  try {
    const { id } = req.params;
    const screenshots = await Screenshot.find({ userId: id }).sort({ timestamp: -1 });
    res.status(200).json(screenshots);
  } catch (err) {
    console.error("Erreur getScreenshotsByUserId:", err);
    res.status(500).json({ error: "Erreur lors de la récupération des captures d’écran de l’utilisateur." });
  }
};

