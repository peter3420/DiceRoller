function rollDice() {
    const numOfDice = document.getElementById("numOfDices").value; 
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const image = [];

    for (let i = 0; i < numOfDice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        image.push(`<img src="dice_images/${value}.png" alt="Dice ${value}">`);
    }

    diceResult.textContent = `You rolled: ${values.join(", ")}`;
    diceImages.innerHTML = image.join(" ");

}

