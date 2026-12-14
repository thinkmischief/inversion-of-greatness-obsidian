# The Shape of Reality

The **S5** system of modal logic sets the rules for weighing possibilities: what *could* be true, what *can’t* be, what *must* be, what could go *either way*, and what really *is*.

### Key operators

| ◇ | □ | ¬ | ∧ | ∨ | → | ∴ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| possible | necessary | not | and | or | implies | therefore |

### Key letters

| *R* | *C* | *T* | *S* | *Φ* | *N* | *∅* |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Reality | change | time | space | substance | Nature | absence |

*P* stands for any proposition. *∅* is the total absence of *T, S, Φ*, not merely “no things.” A formula with no operator is asserted as actual, the book’s convention for the fifth modal status ([[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]).

*Each line gives a definition, premise, or result, with its source underneath.*

## The S5 Bottleneck 
(Chapter 1; [[2.1 The S5 Bottleneck|§2.1]])

1. **Real or not real; no third option.**  
   A thing is either real or it isn’t. If it’s real, it belongs to Reality.  
   *Definition · [[1.1 Reality|§1.1]]*

2. **∴ There is no beyond Reality.**  
   Anything real already belongs to it; what isn’t in Reality isn’t real at all.  
   *From 1 · ¬◇Beyond(R) · [[1.1 Reality|§1.1]] · Lean `noRealContentOutsideReality`*

3. **To be possible is to have a real way to be.**  
   For any claim, about anyone or anything, Reality either has room for it or it doesn’t. Necessary means there’s no real way for it to be otherwise.  
   *Definition · ◇P ∨ ¬◇P · [[1.2 Modal Status|§1.2]], [[2.1 The S5 Bottleneck#2.1.1 Possible or Not|§2.1.1]] · Lean `modalStatusExhaustive`*

4. **If Reality has the capacity for something, it’s possible, whether it’s within reach or not.**  
   ◇P means Reality has the capacity for P; ¬◇P means it doesn’t.  
   *Definition · [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]], [[2.1 The S5 Bottleneck#2.1.4 Why Real Possibility Can’t Change|§2.1.4]], [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]*

5. **There is no real way to be except in Reality.**  
   The room doesn’t depend on what fills it.  
   *Premise, [[To be possible is to be within Reality’s capacity|Modal Constitution]] · [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]*

6. **∴ What is and isn’t possible cannot vary.**  
   There’s only one Reality to check against, and nothing outside it to make an exception. Whether something is possible comes out the same from anywhere.  
   *From 2 and 4; 3 exhausts the cases; 5 explains the boundary · (◇P → □◇P) ∧ (¬◇P → □¬◇P) · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]], [[2.1 The S5 Bottleneck#2.1.6 Local Horizons|§2.1.6]] · Lean `modalStatusInvariant`, `possibilityInvariantOverOneRange`*

7. **∴ Whatever is possible, its possibility is necessary.**  
   Whether physical stuff is all there is or was spoken into being by a creator, whatever makes it possible is necessary. If something can happen, it is really possible, and there’s no real way for that to change. Even if a particular possibility falls outside of reach, the capacity itself remains.  
   *◇P → □◇P*, where *P* could be: Nature alone; God and Nature; God created Nature; mind alone; or any account not yet given.  
   *From 6 · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]] · Lean `modalStatusInvariant`*

## The Cogito-to-S5 Pipeline

1. **Change is happening.**  
   One state, then another. No denial can stop it.  
   *Starting point · C · [[2.2 Cartesian Certainty|§2.2]]*

2. **∴ Change is possible.**  
   If something happens, it could happen, so it’s really possible.  
   *From 1 · ◇C · [[1.2 Modal Status#1.2.4 Actuality|§1.2.4]], [[2.2 Cartesian Certainty|§2.2]]*

3. **∴ The possibility of change is necessary.**  
   Because change is possible, Reality has the capacity for it. And since that capacity is necessary, the possibility of change is necessary.  
   *From Bottleneck 7 and 2 · □◇C · [[2.3 Necessary Possibility of Change|§2.3]] · Lean `changeNecessarilyPossible`*

4. **Without time, space, or substance, there is no possibility of change.**  
   Change needs a *when* to take place, a *where* to resolve, and a *what* that undergoes it.  
   *Result from §2.4, used here as a premise · □(◇C → (T ∧ S ∧ Φ)) · [[2.4 What Change Needs|§2.4]] · Lean `changeRequiresThreeConditionsFromReflection`, `movementRequiresThreeConditions`*

5. **∴ Time, space, and substance are necessary.**  
   The possibility of change is necessary, and time, space, and substance are necessary *for it*.  
   *From 3 and 4 · □(T ∧ S ∧ Φ) · [[2.5 Triconditional Necessity|§2.5]] · Lean `threeConditionsNecessary`, `necessityOfEachCondition`*

6. **Nature is time, space, and substance, working as one.**  
   Nature is the joint work of all three. Take any one away, and the rest go with it.  
   *Definition, with co-entailment premise · [[1.4 Three Conditions#1.4.4 Triconditional Structure|§1.4.4]], [[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]], [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]] · Lean `natureNamesJointComplex`, `conditionsMutuallyImplicateInRealizers`*

7. **∴ Absolute Absence never was and never could be.**  
   *∅* is no time, no space, and no substance at all. All three are necessary, so that absence is impossible. And putting it in the past already uses a time.  
   *From 5 · ¬◇∅ ∧ ¬Past(∅) · [[2.7 Nothing to Consider|§2.7]] · Lean `absoluteAbsenceImpossible`*

8. **∴ Reality is Nature.**  
   Abstract order doesn’t order anything around. It only tells us how things would be ordered, if anything were there to order. If the foundation does concrete work, it already has a before and after, a here and there, and something carried between them.  
   *From 5 and 6, with the premises of [[2.8 Reality–Nature Identity|§2.8]] · N = R · Lean `realityIsNature`*

9. **∴ Reality is Nature, and Nature is necessary.**  
   *From 5 and 8 · (N = R) ∧ □(T ∧ S ∧ Φ) · [[2.9 Together#2.9.1 Necessity of Nature|§2.9.1]] · Lean `natureIsNecessaryFromOneRange`*

## Push and Pull

Key: *Phase* is one stage of the cycle (the bounce, the expansion, or the contraction), and *Next(Phase)* is the stage after it; *Cycle* is the whole round, repeating; *ChangelessStretch* is time with no change in it; *LastingWithoutSpace* is the whole lasting with no here and there inside it; *FirstMoment* is a first moment of time. The Lean names point to the machine-checked proofs in the book’s Lean repository.

10. **No stretch of time is without change.**  
   One moment differs from the next only by what fills it. Two moments with nothing changed between them would be one moment.  
   *Premise · ¬◇ChangelessStretch · [[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]], [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

11. **If the whole lasts at all, it has a here and a there.**  
   Lasting takes time, time takes change, and change takes somewhere to go.  
   *From 4 and 10 · ¬◇LastingWithoutSpace · [[4.6 Singularity|§4.6]], [[4.6 Singularity#4.6.3 Predictions|§4.6.3]]*

12. **There never was a first moment.**  
   Beginning is something that happens in time, so a beginning of time would need a before.  
   *From 10 · ¬◇FirstMoment (on passage, also ¬◇LastMoment) · [[4.2 Time#4.2.2 Requirements|§4.2.2]]; The First-State and Last-State Dilemmas, [[4.6 Singularity|§4.6]]*

13. **Same complete state, same laws, same next phase.**  
   If each stage starts the same, under the same laws, it leads into the same next stage. What happens inside a stage can still go many ways.  
   *Premise · □(Phase → Next(Phase)) · [[2.9 Together#2.9.4 Necessity Precedes Contingency|§2.9.4]], [[4.6 Singularity#4.6.3 Predictions|§4.6.3]], [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]] · Lean `sufficientConditionsBindNecessarily`, `realizedSufficientConditionGuaranteesResult`*

14. **Every squeeze packs everything to the same limit.**  
   The pull draws everything together until there’s no space left between. Once the whole is fully packed, it can’t get any smaller. Even if everything built before dissolves in the squeeze, the same laws set the same limit every time. If the same history goes on and there’s no way to keep changing at that size, the next change has to make it larger. The outward push is just the release: once the between collapses, there’s no pull between left, only push against. A full physical account still has to show that release across the whole, and track the energy carried by motion, matter, and fields.  
   *Physical premise, with 10 · [[4.6 Singularity#4.6.3 Predictions|§4.6.3]], [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]], [[3.5 What Math and Physics Confirm|§3.5]]*

15. **No single phase fills the whole past.**  
   The past wasn’t one long stillness, and it didn’t start at a first moment. Every other single-phase past fails on the physics, some with a probability of zero.  
   *From 10 and 12, with physical premises, No Past-Eternal Phase · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

16. **A contraction came before this expansion.**  
   Suppose the Bang opened from a full squeeze. It wasn’t a first moment, and it wasn’t a static state. Something about it had to change, and that change had somewhere to come from: something hadn’t compacted into place *yet*. Something on the far side of the Bang was converging.  
   *From 12, with [[A contraction came before the bounce|Earlier-Side Convergence]] · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

17. **There is no first cycle.**  
   Time had no first moment, and no one stage fills the whole past. Bounce, expansion, and contraction are the only stages there are. Trace any contraction back, and there’s an expansion before it and a bounce before that, with no end to the tracing.  
   *From 12 and 15, [[Every state of the whole is expanding, contracting, or bouncing|Total Phase Quotient]] · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]] · Lean `finitePastDepthRecurrence`*

18. **There is no last cycle.**  
   Things are already pulling together even as the whole expands. If the pull slows the spreading enough, it brings it to a stop and turns it back inward. The bounce comes later, at the tightest squeeze. If each squeeze restores the laws and conditions that turned the last expansion around, there’s no way it can end.  
   *From 13, 14 and 17 · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]] · Lean `periodicDominanceOrderFromEarlierTurnaround`*

19. **∴ The universe cycles.**  
   No first cycle, no last, and every squeeze ends in a bounce: the whole goes round and round. If the universe has cycled even once, it can always cycle again. Not that it has to, only that it always can.  
   *From Bottleneck 7, 14, 17 and 18 · Cycle ∧ □◇Cycle · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]] · Lean `theUniverseCycles`, `theCycleIsNecessarilyPossible`*

*Corollary.* **No region can keep the entropy of infinitely many earlier cycles.**  
How much the bounce restores is a question for physics; the corollary doesn’t wait on the answer.  
*From 17 · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

## From Within

20. **∴ Change is registered from within.**  
   The change in step 1 isn’t watched from outside. Even denying it, we feel one thought give way to the next.  
   *From 1 · [[5. Expanding the Field|Chapter 5]]*

21. **Life regulates toward its own continuation.**  
   Life is the same push and pull folded back on itself. A living system makes and repairs what keeps it going.  
   *Premise, [[Life regulates toward its own continuation|Living Directionality]] · [[4.8 Life|§4.8]], [[5.1 Consciousness|§5.1]]*

22. **Only a self-producing system has a stake.**  
   Better or worse needs a standard: a machine’s is given by its builder, while a living system’s is its own continuation.  
   *Premise · [[5.1 Consciousness|§5.1]]*

23. **Consciousness is what such life is like from within.**  
   It’s happening right now, in order, with its parts told apart, carried by a living body.  
   *Identification (abductive), from 20–22 · [[5.1 Consciousness|§5.1]]*

24. **∴ Whatever we actually do, its possibility is necessary.**  
   If you can know, imagine, reason, or speak, Reality already has the capacity for the type of being who can do those things, even when no such being is around. An imaginary dragon shows that dragons can be imagined, not that they can be anything more.  
   *From Bottleneck 7 and 20 · [[5.18 Synthesis|§5.18]]*

## Morality

25. **No arbitrary self-exemption.**  
   Anyone who claims they shouldn’t be harmed asks others to count that harm as a reason. The same harm counts just as much the other way. Treating the two differently takes a difference that matters.  
   *Premise · [[5.14 Morality|§5.14]]*

26. **Wronging works against what a person can reach or what they can see.**  
   Coercion, confinement, and deprivation take real options out of reach; deception corrupts the map a person chooses by.  
   *Analysis, [[Wronging narrows what a person can reach or see|Two Modes of Wronging]] · [[5.14 Morality|§5.14]]*

## Maximum Possibility

27. **An option is open only if it is within reach and mapped.**  
   A person has to be able to reach it, and to see how it compares.  
   *Analysis, [[An option is open only if it is within reach and mapped|The Two Axes of Participation]] · [[6. Maximum Possibility|Chapter 6]]*

28. **Authority answers to those it binds.**  
   A rule backed by force is legitimate only if the people it binds agree to it or could be given reasons they can accept, with like stakes counted alike, whoever bears them.  
   *Premise · [[6. Maximum Possibility|Chapter 6]]*

29. **No one’s foundation is traded for others’ gains above it.**  
   If an institution can secure everyone’s foundation, the reach and the map no one can choose without, it can’t deny one person theirs just to raise others higher.  
   *Principle, [[No one’s foundation is traded for others’ gains above it|Foundation Priority]] · [[6. Maximum Possibility|Chapter 6]]*

30. **Whoever sets the rules owes the foundation first.**  
   First in line, not alone: individuals keep their own duties.  
   *Principle, [[Whoever sets the rules owes the foundation first|The Rule-Setter’s Duty]] · [[6. Maximum Possibility|Chapter 6]]*

31. **∴ Maximum Possibility: a secured foundation for everyone, and distinct lives above it.**  
   People keep their own ends and plenty of room, and keep the foundation up together, through institutions they can hold to account.  
   *From 27–30, [[Distinct lives can share one foundation they all keep up|Convergent Individuality]] · [[6. Maximum Possibility|Chapter 6]]*

## Dependencies

The Bottleneck rests on the definitions of Chapter 1.

- **Part I** adds three things: the two starting points for change behind Pipeline 1–2, the doubting and movement; for Pipeline 6, the premise that a formal description depends on the work it describes ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]); and for Pipeline 8, the argument’s account of existence ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]).
- **Lines 10–12** rest on Chapter 2’s results and the account of time ([[4.2 Time|§4.2]]). These strict exclusions hold even if the cosmic history in lines 13–19 fails.
- **Lines 13–19** take the bounce route. What we see is a hot early expansion. The premises are that every stage is a bounce, an expansion, or a contraction, and that every squeeze reaches the same limit, restores what sets the next stage, and opens outward ([[4.6 Singularity#4.6.3 Predictions|§4.6.3]]).
- **A forward route** is weighed in Chapter 4 too: things would have to pull together enough to turn the expansion around, and the whole would have to contract all the way to that limit. Whether physics bears those out is still open ([[4.6 Singularity#4.6.3 Predictions|§4.6.3]]).
- **A second route** to lines 12 and 15 runs through *[[Every contingent fact is explained within Nature|Modal PSR Within Nature]]*. It is a second route, not the only one.
- **Lines 20–31** add the account of life ([[4.8 Life|§4.8]]). Line 23’s identity is abductive, not strict; line 25 binds only agents who make claims on others; lines 28–30 govern institutions that set shared rules and can secure the foundation.

Chapter 3 tests these results by other roads. Without Pipeline 1 and 4, anything in view, an act, a fact, or an arrangement, shows order, difference, and bearing. Getting from those to time, space, and substance still takes Pipeline 4 ([[3.6 What the Convergence Shows#3.6.3 From Roles to Time, Space, and Substance|§3.6.3]]).
