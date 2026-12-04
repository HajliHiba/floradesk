export function validatePlant({ name, scientificName, category, exposition, quantity, prix, image }) {
  if (!name || !scientificName || !category || !exposition || quantity === '' || !prix) {
    alert("Veuillez remplir tous les champs obligatoires");
    return false;
  }
  if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(name)) {
    alert("Nom invalide");
    return false;
  }
  if (!/^[A-Za-zÀ-ÿ' -]{2,60}$/.test(scientificName)) {
    alert("Nom scientifique invalide");
    return false;
  }
  if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(category)) {
    alert("Catégorie invalide");
    return false;
  }
  if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(exposition)) {
    alert("Exposition invalide");
    return false;
  }
  if (!/^(0|[1-9]\d{0,3})$/.test(quantity)) {
    alert("Quantité invalide");
    return false;
  }
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(prix)) {
    alert("Prix invalide");
    return false;
  }
  if (!/^$|^https?:\/\/\S+$/i.test(image)) {
    alert("URL image invalide");
    return false;
  }
  return true;
}