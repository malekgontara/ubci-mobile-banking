const express = require('express');
const router = express.Router();
const { loginUser } = require('../controllers/loginController');
const ResetRequest = require('../models/ResetRequest');
const User = require('../models/User');

// Connexion
router.post('/login', loginUser);

// Mot de passe oublié
router.post('/forgot-password', async (req, res) => {
  const { identifier } = req.body;

  if (!identifier) {
    return res.status(400).json({ message: 'Identifiant requis.' });
  }

  try {
    const user = await User.findOne({ id: identifier });

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable.' });
    }

    const existing = await ResetRequest.findOne({
      userId: user._id,
      status: 'pending',
    });

    if (existing) {
      return res.status(409).json({ message: 'Demande déjà envoyée.' });
    }

    const request = new ResetRequest({
      userId: user._id,
      identifier,
    });

    await request.save();

    res.status(200).json({ message: 'Demande envoyée à l’admin.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
});

module.exports = router;
