#!/usr/bin/env bash

target=$((RANDOM % 10 + 1))

while true; do
  read -r -p "Guess a number between 1 and 10: " guess

  # Ensure it's an integer 1–10
  if ! [[ "$guess" =~ ^[0-9]+$ ]]; then
    echo "Please enter a whole number."
    continue
  fi

  if (( guess < target )); then
    echo "Wrong guess! Too Low!"
  elif (( guess > target )); then
    echo "Wrong guess! Too High!"
  else
    echo "Correct! Good job!"
    break
  fi
done

