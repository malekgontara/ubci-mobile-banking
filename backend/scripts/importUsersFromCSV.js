const fs = require('fs');
const csv = require('csv-parser');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI manquant dans .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI).then(() => {
  console.log(' Connected to MongoDB');

  const results = [];

  fs.createReadStream('./logintst.csv')
    .pipe(csv())
    .on('data', (row) => {
      console.log('Ligne CSV lue :', row);
      results.push(row);
    })
    .on('end', async () => {
      for (let row of results) {
        const id = row.id?.trim();
        const code = row.code?.trim();

        // Vérification des données
        if (!id || !code) {
          console.warn('Ligne ignorée (incomplète) :', row);
          continue;
        }

        try {
          const hashedPassword = await bcrypt.hash(code, 10);
          await User.create({
            identifier: id,
            password: hashedPassword,
          });
          console.log(`Utilisateur inséré : ${id}`);
        } catch (err) {
          if (err.code === 11000) {
            console.warn(`Doublon ignoré : ${id}`);
          } else {
            console.error(`Erreur lors de l"insertion de ${id}:`, err.message);
          }
        }
      }

      console.log('Importation terminée');
      process.exit();
    })
    .on('error', (err) => {
      console.error('Erreur de lecture du fichier CSV :', err.message);
      process.exit(1);
    });
});
