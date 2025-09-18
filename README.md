# Web3 Wallet - Learning Assignment

## Overview
This project is a **simple web-based wallet** built with **React, Vite, and Tailwind CSS**.  
It is designed as a **learning assignment** to understand the basics of:

- Generating mnemonics (seed phrases) using `bip39`
- Creating **Solana** and **Ethereum** wallets from a mnemonic
- Displaying public addresses
- Adding interactive UI features like copy-to-clipboard

> ⚠️ This project is **not for production**. It’s purely for learning and experimentation.

---

## Features

- Generate a **new mnemonic (seed phrase)**
- Add multiple **Solana wallets** from the mnemonic
- Add multiple **Ethereum wallets** from the mnemonic
- Show **public addresses** for each wallet
- **Copy address** to clipboard
- Simple and responsive **dark-themed UI**

---

## Tech Stack

- **React** – UI framework  
- **Vite** – Build tool for fast development  
- **Tailwind CSS** – Styling & responsive design  
- **bip39** – Mnemonic generation  
- **ed25519-hd-key** – Key derivation for Solana  
- **tweetnacl** – Keypair creation for Solana  
- **ethers.js** – Ethereum wallet
- **@solana/web3.js** – Solana wallet

---

## Installation

1. Clone the repository:  
```bash
git clone <your-repo-url>
cd web3-wallet
