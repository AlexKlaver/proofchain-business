# Overview

This is a basic blockchain implementation in Node.js that demonstrates fundamental blockchain concepts including block creation, cryptographic hashing, and proof-of-work mining. The system creates an immutable chain of blocks where each block contains data, a timestamp, and a cryptographic link to the previous block.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Core Components

### Block Structure
- **Design Decision**: Each block contains timestamp, data payload, previous block hash, nonce, and calculated hash
- **Rationale**: This structure ensures data integrity and creates an immutable chain where any modification to historical blocks would break the chain
- **Hash Calculation**: Uses SHA-256 cryptographic algorithm from Node.js crypto module to generate deterministic, collision-resistant hashes

### Proof-of-Work Mining
- **Design Decision**: Implements a difficulty-based mining system using nonce iteration
- **Mechanism**: Blocks must find a hash starting with a specific number of zeros (determined by difficulty level)
- **Rationale**: Provides computational cost to adding blocks, preventing spam and ensuring chain security
- **Current Configuration**: Difficulty set to 2 (requiring hashes to start with "00")

### Blockchain Chain Management
- **Design Decision**: Array-based chain storage with genesis block initialization
- **Genesis Block**: First block created automatically with hardcoded previous hash of "0"
- **Block Linking**: Each new block references the hash of the previous block, creating cryptographic chain integrity

## Data Flow

1. New blocks are created with data payload and timestamp
2. Previous block's hash is assigned to new block
3. Mining process iterates nonce values until valid hash is found
4. Successfully mined block is appended to chain array

## Design Patterns

- **Class-based Architecture**: Separate Block and Blockchain classes for clear separation of concerns
- **Encapsulation**: Block hashing logic contained within Block class
- **Chain Integrity**: Blockchain class manages overall chain state and validates block connections

# External Dependencies

## Node.js Built-in Modules
- **crypto**: Provides SHA-256 cryptographic hashing functionality for block hash generation
- **Rationale**: Native Node.js module chosen for reliability, performance, and zero external dependencies

## Current Implementation Status
The blockchain implementation is complete with a web interface and REST API:

### Core Blockchain (blockchain.js)
- **Block Class**: Fully implemented with timestamp, data, previousHash, nonce, and hash properties
- **Blockchain Class**: Complete with createGenesisBlock(), getLatestBlock(), addBlock(), and isChainValid() methods
- **Proof-of-Work Mining**: mineBlock() method implements difficulty-based mining by iterating nonce values
- **Chain Validation**: isChainValid() verifies hash integrity and linkage between blocks
- **Module Export**: Classes exported for use in server application

### Express Web Server (server.js)
- **REST API Endpoints**:
  - GET /api/chain - Returns complete blockchain with metadata
  - POST /api/add-block - Mines and adds new blocks with user data
  - GET /api/validate - Validates blockchain integrity
- **Security Measures**:
  - Request size limit (100kb)
  - Data length validation (max 2048 characters)
  - XSS protection via HTML escaping in frontend
- **Port Configuration**: Runs on port 5000 (Replit-compatible)

### Web Interface (public/index.html)
- **Modern UI Design**: Purple gradient theme with card-based layout
- **Features**:
  - Add new blocks with custom data via form
  - Real-time blockchain visualization
  - Chain validation status display
  - Mining progress indicator
  - Refresh and validate controls
- **Security**: HTML escaping prevents XSS attacks

All blockchain data exists in-memory only (no persistence layer). External dependencies limited to Express.js for web server functionality.