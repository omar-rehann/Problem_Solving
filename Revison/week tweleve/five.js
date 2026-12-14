/*
 Problem Statement
Given two players' choices (p1 and p2) — each being "rock", "paper", or "scissors" — determine the result of a Rock Paper Scissors game.

Rules:

Rock beats Scissors

Scissors beats Paper

Paper beats Rock

Same choice = Draw

Return:

"Draw!" if both players choose the same

"Player 1 won!" if Player 1 wins

"Player 2 won!" if Player 2 wins

*/
const rps = (p1, p2) => {
    if (p1 === p2) {
        return "Draw!";
    }

    if (
        (p1 === "scissors" && p2 === "paper") ||
        (p1 === "paper" && p2 === "rock") ||
        (p1 === "rock" && p2 === "scissors")
    ) {
        return "Player 1 won!";
    }

    return "Player 2 won!";
};