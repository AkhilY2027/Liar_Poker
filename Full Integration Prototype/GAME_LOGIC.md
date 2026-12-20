# Liar's Poker game rules

**Every bid is a claim about the cards held by all active players combined.** You can see only your own hand. On your turn, raise the bid or call **Liar** if you think the table can't make the last bid. Bluffing is legal, even if you hold none of the cards you name.

The goal is to avoid accumulating cards. Each loss increases your hand size by one until you reach the card limit and give up your seat. The table plays continuous rounds. Each challenge has a winner and a loser, but there is no overall match winner.

## A round at a glance

1. **Deal.** The table seats 2–8 players. Play starts automatically when the second player joins. Each new player starts with three cards. Every round uses one freshly shuffled 52-card deck, dealt without replacement. Everyone can see hand sizes.
2. **Open.** The first active player in table order opens every round with any valid bid. There's no bid to challenge yet.
3. **Raise or call.** Turns cycle through active players in table order. Only the player whose turn it is can act. A raise must be strictly higher and can skip any number of bids. There is no manual pass or fold. A rejected move leaves the turn and bid unchanged.
4. **Reveal.** Calling Liar ends bidding. Everyone sees the hands for five seconds while the server settles the challenge. Only the latest bid matters.
5. **Redeal.** Apply the loss, fill open seats, clear the bid and deal fresh hands. With fewer than two active players, the table waits.

### Example

Maya holds Q♥, 7♣, 2♦. Leo holds Q♣, 9♠, 4♥. Maya opens with **a pair of queens**.

- If Leo calls Liar, **Leo loses**. Each player holds one queen, so together they make the pair. Leo gets four cards next round and Maya gets three.
- If Leo raises to **a pair of kings** and Maya calls Liar, **Leo loses as the bidder**. The queens still exist, but the only question now is whether the table has two kings.

## Bid order and what proves a bid

The table runs from weakest to strongest. Hand type takes priority over rank, so even a pair of twos beats an ace high card. At reveal, the table must contain the specific cards claimed. Extra cards never invalidate a match, and a stronger unrelated hand cannot substitute for the claim.

| Order | Bid | What the table must contain |
| --- | --- | --- |
| 1 | High card | At least one card of the named rank. It can be lower than other cards in play. |
| 2 | Pair | At least two cards of the named rank. |
| 3 | Two pair | At least two cards of each of two distinct named ranks. |
| 4 | Three of a kind | At least three cards of the named rank. |
| 5 | Straight | Five consecutive ranks ending at the named high card, in any suits. |
| 6 | Flush | Five cards of the named suit with the declared highest ranks. |
| 7 | Full house | Three cards of the **higher** named rank and two of the **lower** rank. |
| 8 | Straight flush | A straight ending at the named high card, all in the named suit. |

These are the only eight bid types. Four of a kind has no separate bid. A royal flush is an ace-high straight flush, the highest possible bid.

### Comparing bids of the same type

- Ranks run from 2 through 10, J, Q, K, A. Compare the declared ranks from highest to lowest. The first difference decides. For two pair, aces and twos beat kings and queens, and aces and threes beat aces and twos.
- If all shared ranks match, the longer declaration wins. A Q–9 flush beats a Q-high flush.
- Only a flush or straight flush takes a suit. The suit determines which cards count at reveal. Changing only the suit ties the current bid, so the server rejects it as a raise.

### Three details that affect challenges

**Straights.** The lowest straight is A–2–3–4–5, bid as five-high. The highest is 10–J–Q–K–A. An ace can be low only in the five-high sequence. The same rule applies to straight flushes.

**Full houses.** The server sorts both ranks before assigning the three and the pair. Selecting 4 and K in either order means kings over fours. Three fours and two kings alone fail that bid.

**Flushes.** Name a suit and one to five distinct top ranks. All declared cards must be present. Fill the remaining places with cards of that suit strictly below the lowest declared rank. The server rejects declarations that even a full deck couldn't complete, so six-high is the lowest single-rank flush bid.

For example, **Q–9 of hearts** needs Q♥, 9♥ and three hearts below 9. The 7♥, 4♥ and 2♥ complete it. Replacing 2♥ with A♥ leaves only two hearts below 9, so the bid fails. An extra A♥ alongside all five qualifying cards is harmless.

The table abbreviates flushes with three or more declared ranks. To raise **A-K-J-8-6** to **A-K-J-8-7**, match the first four ranks and raise the fifth. The first four alone are too low to submit.

## Resolving a challenge

The server checks only cards held by active players at the time of the call. Undealt cards and inactive hands never count. A timeout pass leaves the bid with the player who made it.

| Can the table make the bid? | Winner | Loser |
| --- | --- | --- |
| Yes | Last bidder | Caller |
| No | Caller | Last bidder |

After the reveal, only the loser increases their hand size by one. The winner keeps their current count. All players get fresh cards.

### Card limit and open seats

The default limit is **6**, adjustable from **6 to 8**. Reaching the limit triggers removal before the next deal. Under the default rules, successive losses take a new player from 3 to 4 to 5 cards. The third loss sends them to the back of the viewer queue with their count reset to 3. They never receive a six-card hand at this limit.

Anyone joining during bidding or reveal, or while the table is full, joins as a viewer. Viewers can watch the reveal but cannot bid or call. At a normal redeal, waiting viewers take open seats in queue order and start with three cards. To seat more than two players for your first round together, have everyone join and then select **Reset round**.

- **Rejoin if a seat is open** (default) lets the loser return immediately if a seat remains after earlier viewers have been seated.
- **Force viewer for next round** skips the loser during the next refill. At a two-player table with nobody waiting, this leaves one active player and play stops until another player joins or a reset fills the seat.

## Timers and table controls

Each turn lasts **60 seconds** by default, adjustable from 20 to 120 seconds in five-second steps.

| Timeout setting | What happens when time expires |
| --- | --- |
| Auto-bid next highest (default) | Open with high card 2 or make the next higher bid on the server's list. At an ace-high straight flush, automatically call Liar. |
| Auto-fold | Pass the turn. The player stays active, their cards still count and the bid stays unchanged. |
| Kick to viewer and reset round | Move the timed-out player to the viewer queue and redeal without promoting any viewers on that reset. |

Automatic bids use clubs for both suited hand types and declare only one high rank for flushes. This can skip raises available to a human player.

- **Reset round** clears bidding, fills open seats and redeals at current hand sizes. Changing any game setting also resets the round immediately.
- **Reset Game** in Game Settings fills open seats and returns everyone playing to three cards. The table keeps its settings.
- **Disconnects** make a player inactive by default. Their cards stop counting. If it was their turn, the first remaining active player takes over. The server can instead remove the player or pause the game.

## Implementation notes for contributors

Keep these prototype limitations separate from the rules when changing the game.

- The default timeout setting says the highest bid triggers an auto-fold. The server calls Liar.
- The server checks all five cards for a successful flush and highlights only the declared ranks.
- Any participant, including a viewer, can currently reset the table or change settings. A reset during the five-second reveal cancels the pending penalty.
- With an eight-card limit, eight players could need 56 cards. The server deals in table order until the deck runs out, so a later player can receive fewer cards than their target.

Use [gameLogic.js](server/src/gameLogic.js) for dealing, bid validation, comparisons and card matching. Use [socketServer.js](server/src/socketServer.js) for turns, timers, challenges, penalties and seating. When changing a rule, check the [bid controls](client/src/components/ActionPanel.jsx), [hand formatting and comparison](client/src/handUtils.js), [settings](client/src/components/GameSettingsPanel.jsx) and [rule checks](server/src/loadTest.js) against these examples.
