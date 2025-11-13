async function wait(delay) {
  delay = 2000;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Temps écoulé !");
    }, delay);
  });
}
