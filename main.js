const STUDENT_IDS = {
    "8031": "Player 001",
    "9972": "Player 002",
    "6060": "Player 003",
    "6397": "Player 004",
    "0004": "Player 006",
    "4972": "Player 008",
    "3724": "Player 016",
    "4147": "Player 018",
    "5293": "Player 019",
    "9056": "Player 020",
    "8488": "Player 021",
    "2309": "Player 022",
    "4329": "Player 023",
    "3982": "Player 024",
    "0781": "Player 025",
    "3974": "Player 026",
    "0253": "Player 027",
    "8538": "Player 028" // note to future self; alix
}

function main() {
    var auth = window.localStorage.getItem("auth");

    while (auth == null) {
        auth = prompt("Please enter the last 4 digits of your student ID.");
        if (auth.length != 4 || !(/^\d+$/.test(auth))) {
            alert("Incorrect query. Please try again.");
            auth = null;
        }
    }
    
    let player = STUDENT_IDS[auth];
    window.localStorage.setItem("auth", auth);

    if (player == undefined) {
        alert("Incorrect. You are banned.");
        window.location.href = "ban.html";
        return;
    }

    // found the correct player
    let node = document.createTextNode(player);
    document.getElementById("player-name").appendChild(node);
}

main();