
// This file pretends to be a server.

// Bring in the member list from data.js
import { members } from "./data.js";

// Returns a Promise: the member list after 800 ms, or an error about 20 % of the time
export function fetchInitialData() {
  // Create a new Promise, resolve = success, reject = failure
  return new Promise((resolve, reject) => {
    // Wait 800 ms to act like a slow server
    setTimeout(() => {
      // Math.random() gives a number from 0 to 1, so below 0.2 is 20 % of the time
      if (Math.random() < 0.2) {
        // Failure: the Promise becomes rejected with an error message
        reject(new Error("Palvelin ei vastaa..."));
      } else {
        // Success: send a copy of the list, like data from a real server
        resolve(structuredClone(members));
      }
    }, 800);
  });
}