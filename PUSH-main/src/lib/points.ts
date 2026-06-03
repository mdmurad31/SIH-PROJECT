// @/lib/points.ts

// In-memory store for user's green points.
// In a real application, this would be tied to a user account in a database.

let totalPoints = 1250;

export async function getPoints(): Promise<number> {
  return totalPoints;
}

export async function addPoints(pointsToAdd: number): Promise<number> {
  totalPoints += pointsToAdd;
  return totalPoints;
}

export async function redeemPoints(pointsToRedeem: number): Promise<number> {
  if (totalPoints >= pointsToRedeem) {
    totalPoints -= pointsToRedeem;
  }
  return totalPoints;
}
