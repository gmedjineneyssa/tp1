
const prixunitaire = 10; // Prix unitaire d'un produit
const quantite = 5; // Quantité de produits
const total = prixunitaire * quantite; // Calcul du total
const taxe = total * 1.10; // Calcul de la taxe (10%)
console.log("Le prix total avec taxe est : " + taxe.toFixed(2)); // Affichage du prix total avec taxe
const sup1000 =taxe > 1000;
console.log(`Le prix total avec taxe est supérieur à 1000 : ${sup1000}`); // Affichage du résultat de la comparaison