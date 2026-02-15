# Bank Run Simulator - High-Stakes Liquidity Game 🏦

**Theme**: Classic bank run game theory meets DeFi  
**Target**: Crypto traders, game theory enthusiasts, degens  
**Tier**: 2 (Architecture Spec)

---

## Concept

**"Get in early. Get out faster. Or lose everything."**

Bank Run Simulator is a high-stakes liquidity game where players deposit into a shared pool that generates yield. The catch: withdrawals deplete the pool. Get out early and you profit. Wait too long and you're left with nothing.

### Core Loop

```
1. Round starts → Deposit window opens (24 hours)
2. Players deposit $BANK tokens into shared pool
3. Pool generates "yield" (increases 5%/hour for 8 hours)
4. Withdrawal window opens
5. First withdrawals get full deposit + yield share
6. Pool depletes with each withdrawal
7. Last withdrawals get nothing (pool runs dry)
8. Winners split the pot, losers lose everything
```

**Classic game theory**: Leave early = guaranteed profit but smaller. Wait = risk losing everything for bigger gains.

---

## Architecture

### Components

```
┌─────────────────┐
│  Web App        │ (Next.js - deposit/withdraw UI)
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Smart Contract │ (Solana/Base - pool logic)
│  - Deposit phase│
│  - Yield accrual│
│  - Withdrawal   │
│  - Drain logic  │
└────────┬────────┘
         │
         ↓
┌──────────────────────────────┐
│  Pool State                   │
│  - Total deposits             │
│  - Current pool balance       │
│  - Withdrawal queue           │
│  - Player balances            │
└──────────────────────────────┘
```

### Data Model

```typescript
interface Round {
  id: string;
  startTime: Date;
  depositDeadline: Date;          // 24h after start
  withdrawalStart: Date;           // After deposit deadline
  withdrawalDeadline: Date;        // 12h after withdrawal starts
  status: 'deposit' | 'yield' | 'withdrawal' | 'complete';
  totalDeposited: number;          // Total $BANK deposited
  currentPool: number;             // Current pool balance (after withdrawals)
  yieldRate: number;               // 5% per hour
  maxYieldHours: number;           // 8 hours max (40% total yield)
}

interface Deposit {
  roundId: string;
  userId: string;
  amount: number;                  // $BANK deposited
  depositedAt: Date;
  withdrawn: boolean;
  withdrawnAt?: Date;
  withdrawnAmount?: number;        // Actual amount received
}

interface Withdrawal {
  roundId: string;
  userId: string;
  requestedAt: Date;
  poolBalanceAtTime: number;       // Pool balance when withdrawn
  shareOfPool: number;             // % of pool user is entitled to
  amountReceived: number;          // Actual tokens received
  profitLoss: number;              // vs. original deposit
}
```

---

## Game Mechanics

### Phase 1: Deposit (24 hours)
- Players deposit $BANK tokens into the pool
- Minimum deposit: 10 $BANK, Maximum: 10,000 $BANK
- All deposits locked until withdrawal phase

### Phase 2: Yield Accrual (8 hours)
- Pool "generates" yield at 5% per hour
- Max yield: 40% (after 8 hours)
- No deposits or withdrawals allowed

### Phase 3: Withdrawal (12 hours)
- **Withdrawal formula**: 
  ```
  userPayout = (userDeposit / totalDeposited) * currentPoolBalance
  ```
- Pool depletes with each withdrawal
- Race to withdraw before pool runs dry

---

## Strategic Examples

**Early Withdrawers (First 20%)**:
- Pool: 1,400,000 $BANK (after 40% yield)
- User deposited: 10,000 $BANK (1% of pool)
- Payout: 14,000 $BANK (+40% profit)

**Late Withdrawers (70-100%)**:
- Pool: 200,000 $BANK (86% depleted)
- User deposited: 10,000 $BANK (1% of pool)
- Payout: 2,000 $BANK (-80% loss)

**Last Withdrawers**:
- Pool: 0 $BANK (completely drained)
- Payout: 0 $BANK (100% loss)

---

## Token Economics

**$BANK Token** (1B supply):
- Entry currency for rounds
- Launched via apps.fun bonding curve
- Fees: 0.5% entry fee per deposit
- 50% burned, 50% to next round yield

---

## Anti-Gaming

- Minimum $BANK stake to participate
- Wallet age requirement (7+ days)
- Max deposit: 10,000 $BANK (whale limit)
- First-come-first-serve withdrawals (no queue manipulation)

---

## UI Features

**Real-Time Dashboard**:
- Pool balance countdown
- Withdrawals completed
- Pool drain rate
- Your estimated payout
- Panic meter (withdrawal speed indicator)

**Historical Stats**:
- Past rounds (winners, losers)
- Your win/loss record
- Leaderboard (most profitable players)

---

## Why This Works

Bank runs are one of the most famous game theory problems. Everyone knows the optimal strategy (withdraw early), but human psychology makes coordination impossible.

**The tension**:
- Greed (waiting for max yield)
- Fear (watching the pool drain)
- FOMO (seeing others profit)

You can see the disaster unfolding and still be unable to resist.

---

**Status**: Spec complete, awaiting feedback  
**Next**: Smart contract implementation + UI prototype
