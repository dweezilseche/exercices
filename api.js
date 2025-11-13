// ======================================================
// 1. Fonction "render" : affiche loading / erreur / produits
// ======================================================

const render = ({ loading, error, products }) => {
  // Supprime l'ancien container s'il existe déjà
  const existing = document.getElementById("container");
  if (existing) existing.remove();

  // Nouveau container
  const container = document.createElement("div");
  container.id = "container";

  // ================== LOADING ==================
  if (loading) {
    const loader = document.createElement("h2");
    loader.textContent = "Chargement des produits...";
    container.appendChild(loader);
    document.body.appendChild(container);
    return;
  }

  // ================== ERREUR ==================
  if (error) {
    const errorMessage = document.createElement("h2");
    errorMessage.textContent =
      "Une erreur est survenue lors du chargement des produits.";
    container.appendChild(errorMessage);
    document.body.appendChild(container);
    return;
  }

  // ================== AFFICHAGE DES PRODUITS ==================

  container.style.cssText = `
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
    max-width: 1100px;
    margin: 40px auto;
  `;

  products.forEach((product) => {
    const card = document.createElement("div");
    card.style.cssText = `
      border: 1px solid #ccc;
      border-radius: 5px;
      padding: 10px;
      text-align: center;
      background: #fff;
    `;

    // ==== Image du produit ====
    const img = document.createElement("img");
    img.src = product.thumbnail;
    img.alt = product.title;
    img.style.cssText = `
      max-width: 100%;
      height: auto;
      border-radius: 5px;
    `;

    // ==== Titre ====
    const title = document.createElement("h3");
    title.textContent = product.title;

    // ==== Prix ====
    const price = document.createElement("p");
    price.textContent = `${product.price} €`;

    // ==== Ajout dans la carte ====
    card.append(img);
    card.appendChild(title);
    card.appendChild(price);

    container.appendChild(card);
  });

  document.body.appendChild(container);
};

// ======================================================
// 2. Appel API + gestion loading / error / success
// ======================================================

(async () => {
  // Loader ON
  render({ loading: true });

  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();

    // Affichage produits
    render({
      loading: false,
      error: false,
      products: data.products,
    });
  } catch (error) {
    // Erreur
    render({
      loading: false,
      error: true,
    });
  }
})();
