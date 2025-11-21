const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    mode_emploi: String,
    price: { type: Number, required: true },
    currency: { type: String, default: "MAD" },
    category: String,
    stock: { type: Number, default: 0 },
    imageURL: String,
    guaranty: { type: Number, default: 1 }, //en mois
    livraison: { type: String, default: 'Gratuite'},
    retour: {type: Number, default: 30}, //en jours
    createdAt: { type: Date, default: Date.now },
    modifiedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null }
});
productSchema.methods.verifyPrice = (price) => {
    this.price = (this.price > 0) ? price : 0; 
}
// Le schema definit la structure des documents a stocker
// Pour utiliser le schema, nous devons le convertir en model.
// Un model est une classe qui permet d'interagir avec la base de données
// C'est a travers le modèle qu'on peut effectuer les différentes opérations
module.exports = mongoose.model('Product', productSchema);