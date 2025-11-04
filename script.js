const generateBtn = document.getElementById("generate");
const usernameInput = document.getElementById("username");
const amountSelect = document.getElementById("amount");
const output = document.getElementById("output");
const offersSection = document.getElementById("offers");
const offerButtons = document.querySelectorAll(".offer");

generateBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const amount = amountSelect.value;

  if (!username) {
    output.textContent = "⚠️ Por favor insira um nome de usuário!";
    return;
  }

  output.textContent = `🔄 Conectando-se aos servidores do Roblox...`;

  setTimeout(() => {
    output.textContent = `💸 Injecting ${amount} Robux into ${username}'s account...`;

    setTimeout(() => {
      output.textContent = `⚠️ Verification Required!`;
      offersSection.classList.remove("hidden");
    }, 2000);
  }, 1500);
});

offerButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    output.textContent = `✅ Offer completed! Robux will appear shortly.`;
    offersSection.classList.add("hidden");
  });
});