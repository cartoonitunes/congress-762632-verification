<!-- Verified by EthereumHistory (https://ethereumhistory.com) -->
# Congress DAO — Verified Source (Dec 28, 2015, block 762632)

Bytecode verification proof for the **Congress** DAO contract deployed by [avsa](https://github.com/alexvandesande) (Alex Van de Sande) on Ethereum mainnet.

## Contract

| Address | Block | Date |
|---------|-------|------|
| [`0xb3d47f987c3ffbdf946e356794bbaa054d7c6c0c`](https://etherscan.io/address/0xb3d47f987c3ffbdf946e356794bbaa054d7c6c0c) | 762,632 | Dec 28, 2015 |

Deployer: `0xd1220a0cf47c7b9be7a2e6ba89f429762e7b9adb`

## Compiler

| Field | Value |
|-------|-------|
| Compiler | Solidity 0.1.7 (Emscripten/soljson JS build) |
| Commit | `b4e666cc` |
| Full version string | `0.1.7-b4e666cc/.-Emscripten/clang/int linked to libethereum-1.1.0-50c8568b/.-Emscripten/clang/int` |
| Optimizer | ON (`1` run) |
| Runtime | 3,590 bytes |
| Runtime SHA-256 | `c81c2dccce68241804c80adb06cab54a4cadd378e96882415e28412d9eca8509` |
| Match type | Exact bytecode match |

## Key source details

This is an intermediate version of avsa's Congress DAO, deployed two blocks before the simpler `congress_v3` variant (blocks 762770–771). It adds member tracking on top of the basic voting framework:

- **`mapping(uint => Member) public members`** — member registry keyed by index (mapping, not array, so no bounds check)
- **`uint public numberOfMembers`** — manual member count (separate from proposals counter)
- **`struct Member { address member; bool canVote; uint memberSince; }`** — 2-slot struct (address+bool packed in slot 0, uint in slot 1)
- **`mapping(address => bool) public isMember`** — boolean membership check (kept alongside member mapping)
- **`changeMembership(address, bool)`** — simple owner-only membership toggle
- Vote struct includes `string justification` (same as congress_v3)
- `p.amount * 1 ether` in `executeProposal` (ETH denomination)
- `p.currentResult` (not `result`) in `ProposalTallied`

## Storage layout

| Slot | Variable |
|------|----------|
| 0 | `owner` (inherited) |
| 1 | `minimumQuorum` |
| 2 | `debatingPeriodInMinutes` |
| 3 | `majorityMargin` |
| 4 | `proposals` (array length) |
| 5 | `numProposals` |
| 6 | `isMember` (mapping) |
| 7 | `members` (mapping) |
| 8 | `numberOfMembers` |

## Historical context

This contract was deployed ~2.5 hours before the simpler `congress_v3` variants. It represents avsa's initial iteration of adding member tracking to the Congress DAO, before he simplified back to the plain `isMember` bool mapping for the subsequent deployments.

The evolution across this group of Dec 28, 2015 contracts:
1. **Block 762632** (this contract): `isMember` bool + `members` mapping + `numberOfMembers` counter
2. **Blocks 762770–771**: Stripped back to just `isMember` bool (simpler, matches ethereum.org wiki example)
3. **Block 762848**: Full `memberId` + `Member[]` array with vote weights (congress_test.sol)
