# Arguments

All of the book’s argument boxes, in book order: 79 arguments, 118 disjunctions, 28 diagnostics, and 19 dissolutions. The section beside each one is where the prose explains it.

## Key

| Kind | What it does |
| --- | --- |
| **Argument** | Numbers its steps, so anyone who disagrees can point to the one they reject. |
| **Disjunction** | Lists every way a view could go and what each way costs. Each way is a *branch* or a *horn*. |
| **Diagnostic** | Runs a test on one claim. It says what the result shows and where it stops showing anything. |
| **Dissolution** | Shows that what a view pictures can’t exist, or that a question rests on something that isn’t there. |

| Label | What it gives |
| --- | --- |
| ***Scope*** | How far the result reaches and what it leaves open. |
| **Depends on** | The results it needs. |
| **Dependency routes** | The results each branch or route needs. |
| **Applies to** | The views it covers. |
| **Dissolves**, **Diagnoses** | The objection it removes, or the gap it finds. |
| **Feeds into** | Where the result gets used. |

| Symbol | Read it as |
| --- | --- |
| ∴ | Therefore: this step is drawn from the ones before it. |
| □P | Necessarily P: it holds however Reality could be. |
| ◇P | Possibly P: Reality has the capacity for it. |
| ¬P | Not P. |
| P ∧ Q | P and Q. |
| P ∨ Q | P or Q, or both. |
| P → Q | If P, then Q. |
| P ↔ Q | P if and only if Q. |
| ∀x, ∃x | For every x; there is an x. |
| ⊤, ⊥ | A claim that can’t be false; a claim that can’t be true. |

| The book’s letters | What they name |
| --- | --- |
| T | Temporality: ordered succession, one state and then another. |
| S | Spatiality: crossable separation, one place apart from another. |
| Φ | Substantiality: bearing across a change, something that carries on from the one state to the other. |
| O, D, B | Order, difference, and bearing of any kind. They fall short of T, S, and Φ: order isn’t yet succession in time, difference isn’t yet separation in space, and bearing isn’t yet persistence across a change. |
| C, M | Change: one state, then another. Movement: change of place. |
| N, R | Nature: T, S, and Φ as one structure. Reality: the whole that anything real belongs to. |
| ∅ | Absolute Absence: no time, no space, no substance. |

| Phrase | What it means |
| --- | --- |
| *As the proof derives them* | T, S, and Φ at the full strength Chapter 2 earns, not just order, difference, and bearing. |
| *Concrete work* | Changing, acting, causing, or sustaining. Whatever does any of these has a when, a where, and a what at that work (§2.4.7). |
| *Differs in nothing* | No difference at all: every difference is a difference in something (§2.8.2). |
| *Locally reachable* | What can happen from a particular starting point, which is narrower than what is possible. |

# Chapter 2 · The Argument

## The S5 Bottleneck

*[[Outline|The S5 Pipeline]] · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]*

1. **Real or not real; no third option.**  
   A thing is either real or it isn’t. If it’s real, it belongs to Reality.  
   *Definition · [[1.1 Reality|§1.1]]*

2. **∴ There is no beyond Reality.**  
   Anything real already belongs to it; what isn’t in Reality isn’t real at all.  
   *From 1 · ¬◇Beyond(R) · [[1.1 Reality|§1.1]] · Lean `noRealContentOutsideReality`*

3. **To be possible is to have a real way to be.**  
   For any claim, about anyone or anything, Reality either has the capacity for it or it doesn’t. Necessary means there’s no real way for it to be otherwise.  
   *Definition · ◇P ∨ ¬◇P · [[1.2 Modal Status|§1.2]], [[2.1 The S5 Bottleneck#2.1.1 Possible or Not|§2.1.1]] · Lean `modalStatusExhaustive`*

4. **If Reality has the capacity for something, it’s possible, whether it’s within reach or not.**  
   ◇P means Reality has the capacity for P; ¬◇P means it doesn’t.  
   *Definition · [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]], [[2.1 The S5 Bottleneck#2.1.4 Why Real Possibility Can’t Change|§2.1.4]], [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]*

5. **There is no real way to be except in Reality.**  
   Reality’s capacity doesn’t depend on what fills it.  
   *Premise, [[To be possible is to be within Reality’s capacity]] · [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]*

6. **∴ What is and isn’t possible cannot vary.**  
   There’s only one Reality to check against, and nothing outside it to make an exception. Whether something is possible comes out the same from anywhere.  
   *From 2 and 4; 3 exhausts the cases; 5 explains the boundary · (◇P → □◇P) ∧ (¬◇P → □¬◇P) · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]], [[2.1 The S5 Bottleneck#2.1.6 Local Horizons|§2.1.6]] · Lean `modalStatusInvariant`, `possibilityInvariantOverOneRange`*

7. **∴ Whatever is possible, its possibility is necessary.**  
   Whether physical stuff is all there is or was spoken into being by a creator, whatever that possibility requires is necessary. If something can happen, it is really possible, and there’s no real way for that to change. Even if a particular possibility falls outside of reach, the capacity itself remains.  
   *◇P → □◇P*, where *P* could be: Nature alone; God and Nature; God created Nature; mind alone; or any account not yet given.  
   *From 6 · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]] · Lean `modalStatusInvariant`*

## The Cogito-to-S5 Pipeline

*[[Outline|The S5 Pipeline]] · [[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]*

8. **Change is happening.**  
   One state, then another. No denial can stop it.  
   *Starting point · C · [[2.2 Cartesian Certainty|§2.2]]*

9. **∴ Change is possible.**  
   If something happens, it could happen, so it’s really possible.  
   *From 8 · ◇C · [[1.2 Modal Status#1.2.4 Actuality|§1.2.4]], [[2.2 Cartesian Certainty|§2.2]]*

10. **∴ The possibility of change is necessary.**  
   Because change is possible, Reality has the capacity for it. And since that capacity is necessary, the possibility of change is necessary.  
   *From 7 and 9 · □◇C · [[2.3 Necessary Possibility of Change|§2.3]] · Lean `changeNecessarilyPossible`*

11. **Without time, space, or substance, there is no possibility of change.**  
   Change needs a *when* to take place, a *where* to resolve, and a *what* that undergoes it.  
   *Result from §2.4, used here as a premise · □(◇C → (T ∧ S ∧ Φ)) · [[2.4 What Change Needs|§2.4]] · Lean `changeRequiresThreeConditionsFromReflection`, `movementRequiresThreeConditions`*

12. **∴ Time, space, and substance are necessary.**  
   The possibility of change is necessary, and time, space, and substance are necessary *for it*.  
   *From 10 and 11 · □(T ∧ S ∧ Φ) · [[2.5 Triconditional Necessity|§2.5]] · Lean `threeConditionsNecessary`, `necessityOfEachCondition`*

13. **Nature is time, space, and substance, working as one.**  
   Nature is the joint work of all three. Take any one away, and the rest go with it.  
   *Definition, with co-entailment premise · [[1.4 Three Conditions#1.4.4 Triconditional Structure|§1.4.4]], [[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]], [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]] · Lean `conditionsMutuallyImplicateInRealizers`*

14. **∴ Absolute Absence never was and never could be.**  
   *∅* is no time, no space, and no substance at all. All three are necessary, so that absence is impossible. And putting it in the past already uses a time.  
   *From 12 · ¬◇∅ ∧ ¬Past(∅) · [[2.7 Nothing to Consider|§2.7]] · Lean `jointAbsenceImpossibleFromNecessity`, `absenceNeverPast`*

15. **∴ Reality is Nature.**  
   Abstract order doesn’t order anything around. It only tells us how things would be ordered, if anything were there to order. If the foundation does concrete work, it already has a before and after, a here and there, and something carried between them.  
   *From 12 and 13, with the premises of [[2.8 Reality–Nature Identity|§2.8]] · N = R · Lean `realityIsNature`*

16. **∴ Reality is Nature, and Nature is necessary.**  
   *From 12 and 15 · (N = R) ∧ □(T ∧ S ∧ Φ) · [[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]] · Lean `natureIsNecessaryByEitherRoute`*

## Possibility and impossibility are never empty

*[[Possibility and impossibility are never empty · The Positive Direction|The Positive Direction]] · [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]*

Let P range over propositions.
1. However Reality could be, ⊤ holds: a claim that can’t be false, such as *the coin lands heads or it doesn’t*.
1. Whatever holds is possible.
1. ∴ Something is always possible, namely ⊤: □◇⊤. Equivalently, □∃P(◇P).

## Possibility and impossibility are never empty

*[[Possibility and impossibility are never empty · The Negative Direction|The Negative Direction]] · [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]*

Let P range over propositions.
1. However Reality could be, ⊥ never holds: a claim that can’t be true, such as *the chest is full and not full*.
1. So ⊥ is impossible, however Reality could be: □¬◇⊥.
1. ∴ Something is always impossible, namely ⊥: □∃P(¬◇P).

## Possibility and impossibility never vary

*[[Possibility and impossibility never vary · The S5 Bottleneck|The S5 Bottleneck]] · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]*

1. Anything is real or not real; there is no third option. Reality is what anything real belongs to ([[Reality]], [[1.1 Reality|§1.1]])
1. ∴ Reality has no beyond: what isn’t in Reality isn’t real at all (*No Beyond*, [[1.1 Reality|§1.1]])
1. To be possible is to have a real way to be. Held to one meaning, every claim is possible or not: ◇P ∨ ¬◇P (*[[Reality either has the capacity for something, or it doesn’t]]*, [[2.1 The S5 Bottleneck#2.1.1 Possible or Not|§2.1.1]])
1. There is a real way to be if it fits in Reality’s range, whether or not it is locally reachable: ◇P means P is inside that range, ¬◇P that it is outside ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]], [[2.1 The S5 Bottleneck#2.1.4 Why Real Possibility Can’t Change|§2.1.4]])
1. There is no real way apart from Reality’s range: its capacity doesn’t depend on what fills it (*[[To be possible is to be within Reality’s capacity]]*, [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]])
1. ∴ Possibility and impossibility cannot vary. Whether P is possible depends only on whether P fits in Reality’s one range, and that range is the same whichever configuration obtains, so every configuration gives the same verdict. A real exception would already belong to Reality’s complete range. Whichever verdict applies holds throughout: (◇P → □◇P) ∧ (¬◇P → □¬◇P) (from lines 2 and 4; line 3 covers every case; line 5 explains the boundary)
1. ∴ Whatever is possible, its possibility is necessary: ◇P → □◇P (from line 6)

*Scope.* P keeps one meaning throughout, whether it is about a kind or about one particular thing. What can be reached, where a claim is checked from, and what counts as the same thing elsewhere may all vary; the verdict for that fixed P doesn’t. Reading ◇ as possibility from one world rejects line 4 rather than giving a counterexample, and comparing what is possible from two worlds already places both in Reality’s one range ([[2.1 The S5 Bottleneck#2.1.6 Local Horizons|§2.1.6]]).

## Modal Stability

*[[Modal Stability · Fixed Capacity|Fixed Capacity]] · [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]*

1. Whatever is possible, its possibility is necessary; whatever is impossible, its impossibility is necessary: (◇P → □◇P) ∧ (¬◇P → □¬◇P) (*[[Possibility and impossibility never vary]]*)
1. If P is necessary, Reality has no capacity for P to fail. Had it failed, the failure would prove the capacity. So P holds: □P → P (*reflexivity*)
1. Whatever is necessary, its failure is impossible, and by line 1 that impossibility is necessary, so whatever is necessary is necessarily necessary: □P → □□P (*transitivity*)
1. Whatever is actual is possible, and by line 1 its possibility is necessary: P → □◇P (*symmetry*)
1. ∴ Added to the standard base logic **K**, reflexivity, transitivity, and symmetry make the modal logic called **S5**.

## Change is necessarily possible

*[[Change is necessarily possible · The Lift|The Lift]] · [[2.3 Necessary Possibility of Change|§2.3]]*

1. Whatever is possible, its possibility is necessary. ◇P → □◇P (*[[Possibility and impossibility never vary]]*, [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]])
1. Change is possible; denying it would itself be one, granted that the doubting had an actual predecessor ([[2.2 Cartesian Certainty|§2.2]]). ◇C (*[[Change is really possible]]*, [[2.2 Cartesian Certainty|§2.2]])
1. ∴ The possibility of change is necessary. □◇C

## Change requires time, space, and substance

*[[Change requires time, space, and substance · The Temporality Reductio|The Temporality Reductio]] · [[2.4 What Change Needs#2.4.1 One Thing After Another Needs Time|§2.4.1]]*

Let Begin(x) mean *x begins*.
1. Any beginning requires temporality, since *begins* presupposes a before/after distinction (∀x(Begin(x) → T)).
1. Something has begun: the present argument’s own utterance is one beginning (∃xBegin(x)).
1. Temporality is instantiated (∴ T; from 1, 2).
1. If temporality had ever been absent, it would have to begin, since a transition from its absence to its presence is itself a beginning (Begin(T)).
1. **Time cannot have begun from its own absence, because a beginning needs a before.** A beginning of temporality would need temporality already there on the before side of its own start, because line 1’s reason, that *begins* presupposes a before and an after on either side of the start, applies to T itself (Begin(T) → T-before-Begin(T)).
1. ∴ Temporality was never absent: the supposed start puts T before the first T (T-prior-to-T), a contradiction (from 4 and 5, by reductio).

## Change requires time, space, and substance

*[[Change requires time, space, and substance · From Displacement|From Displacement]] · [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]*

1. [[Movement is really possible]]. ◇M
1. Whatever is really possible, its possibility is necessary. ◇P → □◇P (*[[Possibility and impossibility never vary]]*, [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]])
1. From (1) and (2), the possibility of movement is necessary. □◇M.
1. Necessarily, if displacement is really possible, Reality’s constitution includes the real separation a displacement crosses. □(◇M → S) (*Displacement*, with *[[Capacity is the structure that allows a change]]*)
1. ∴ From (3) and (4): what a necessary truth necessarily brings is necessary too (axiom K and modus ponens). Space is necessary. □S.

## Change requires time, space, and substance

*[[Change requires time, space, and substance · The Spatiality Reductio|The Spatiality Reductio]] · [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]*

Let Place(x) mean *x is placed*.

1. Any placing requires spatiality, since *placed* presupposes a relational interval between positions (∀x(Place(x) → S)).
1. Something is placed: any actual displacement is a placing (*[[Movement is really possible]]*) (∃xPlace(x)).
1. Spatiality is instantiated (∴ S; from 1, 2).
1. Suppose spatiality emerged from its total absence. That emergence would be a real transition from no spatiality to spatiality.
1. **Any real transition requires spatiality.** *From Displacement* establishes that space is necessary (□S), so no change occurs where Reality lacks the crossable separation that is S as the proof derives it (*[[Space is relational distinctness]]*). The step doesn’t rest on the bare distinctness of the transition’s terms: a change of quality crosses no interval between red and blue, and □S supplies the spatiality, not that difference.
1. ∴ Spatiality cannot emerge from no spatiality. The alleged onset would instantiate S in the very transition by which S was supposed first to appear.

## Change requires time, space, and substance

*[[Change requires time, space, and substance · The Substantiality Reductio|The Substantiality Reductio]] · [[2.4 What Change Needs#2.4.3 Something Has to Carry It|§2.4.3]]*

Let Borne(x) mean *x is borne across an interval*.

1. Any bearing requires substantiality, since *borne* presupposes something that persists across the interval it is carried over (∀x(Borne(x) → Φ)).
1. Something is borne: the thinker holding the present thought while it occurs is one bearing (∃xBorne(x)).
1. Substantiality is instantiated (∴ Φ; from 1, 2).
1. Suppose substantiality emerged from its total absence. That emergence would be a real transition from no substantiality to substantiality.
1. **Any real transition requires substantiality.** Something has to make the later state carry on the earlier one instead of merely replacing it, and whatever fills that role of bearing across the interval satisfies Φ as the proof derives it (*[[Substance is cross-interval persistence]]*).
1. ∴ Substantiality cannot emerge from no substantiality. The alleged onset would instantiate Φ in the very transition by which Φ was supposed first to appear.

## The Onset Fork

*[[The Onset Fork|Disjunction]] · [[2.4 What Change Needs#2.4.4 Nothing Starts from Nothing|§2.4.4]]*

Take time, space, or substance as X. A history in which X arises from its total absence (¬X outside X’s own domain) makes no sense. Where does the absence sit?

- **If the negation is domain-internal,** then X remains instantiated. An empty stretch of road still takes up space.
- **If it is not,** then the proposed onset already uses X. Getting from no space at all to space would itself be a change, and change requires space.

No third onset is available.

**Depends on:** [[No condition can begin from its own absence]] ([[2.4 What Change Needs#2.4.4 Nothing Starts from Nothing|§2.4.4]])

## Time, space, and substance are necessary

*[[Time, space, and substance are necessary · From Movement|From Movement]] · [[2.4 What Change Needs#2.4.6 From Movement|§2.4.6]]*

1. [[Movement is really possible]]. ◇M ([[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]])
1. Whatever is really possible, its possibility is necessary. ◇P → □◇P (*[[Possibility and impossibility never vary]]*, [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]])
1. From (1) and (2): the possibility of movement is necessary. □◇M
1. A displacement occupies a before and an after (T), crosses an interval between positions (S), and is undergone by what persists across it (Φ). Necessarily, if movement is really possible, the three conditions hold. □(◇M → T ∧ S ∧ Φ) (*Containment*, by *[[Capacity is the structure that allows a change]]*)
1. ∴ From (3) and (4): what a necessary truth necessarily brings is necessary too (axiom K and modus ponens). The three conditions hold of necessity. □(T ∧ S ∧ Φ)

## What tells things apart is structure

*[[What tells things apart is structure · The Concrete Individuation Fork|The Concrete Individuation Fork]] · [[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]*

1. **Let x and y be two concrete items.** By [[Any plurality has real difference]], x ≠ y is a determinate difference.
1. **Each is concrete, so it stands in a when, a where, and a what: it has them of its own, or it takes on all three in the work it does** ([[Concrete work incurs the conditions]], [[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]). **Its existing is its occupying, nothing added on top** ([[1.5 Being|§1.5]]). **For a concrete thing, that occupying is the standing just named, not an extra ingredient it could have or lack while the standing stays fixed.**
1. **Either x and y differ in some temporal, spatial, substantial, or relational respect, or they differ in none.**
1. **If they differ in one,** that difference individuates them, whether it is an order (T), an interval (S), a difference in what is borne (Φ), or a difference in how they stand to other things (the difference role D). It is structure.
1. **If they differ in none, they share one when, one where, one what, and every relation.** Two moments are two by their order, and two positions are two by a real interval between them, or else they are one position wearing two names ([[1.4 Three Conditions#1.4.2 Space|§1.4.2]]).
1. **Then, counting existing as step 2 does, there is one standing.** By step 2, a concrete thing’s existing is its standing in a when, a where, and a what. A standing is counted by those, not by the occupant it is assigned to, so if the whens, wheres, and whats aren’t two, neither is the existing.
1. **To count two anyway is to count one standing twice.** Step 2 left nothing on top of that standing: apart from it and the work done in it ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), neither occupant has anything of its own for *this* to apply to. Two that share every when, where, what, and relation stand to everything else in exactly the same way. The extra count is empty, and the definition of existence (§1.5) never makes it.
1. **Even granted, the count leaves the conditions untouched.** Each of the alleged two still has its when, its where, and its what; a bare plurality needs time, space, and substance as much as any other, so the count would sit inside Nature, not add an item or a domain outside it.
1. **And nothing could count for two over one.** Evidence favors one hypothesis over another only where they predict or explain something differently, and by hypothesis one and two predict and explain the same.
1. **∴ One concrete item is individuated from another only by a difference in T, S, or Φ, or a relational difference of some kind: structure, belonging to their complete profile.** A count apart from structure counts nothing (step 7).

*Scope.* The fork counts things that stand somewhere or do some work. A thing may be able to act and never do so. If it also has no when, where, or what, it comes to no more than Reality’s capacity for the act ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]). Every physical plurality lands in structure (steps 1–4). Even if such a count were granted, it would stand inside Nature (step 8), with □(T ∧ S ∧ Φ) untouched.[^physical-plurality-cases] Bare thisness for instants is a separate question, carried by the lemma that moments differ only by what fills them ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]).

**Depends on:** [[Any plurality has real difference]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]); [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]); [[Existence]] ([[1.5 Being|§1.5]]); the temporality and spatiality conditions, on which moments are distinct by order and positions by a real interval ([[1.4 Three Conditions#1.4.1 Time|§1.4.1]], [[1.4 Three Conditions#1.4.2 Space|§1.4.2]])

[^physical-plurality-cases]: Standard physical pluralities sort cleanly across the fork. Black’s spheres differ by an interval (S) <sup>[[Bibliography#^ref-black1952|2]]</sup>; if, as Hawley and others argue, an irreflexive relation presupposes the distinctness it is used to show <sup>[[Bibliography#^ref-hawley2009|3]],[[Bibliography#^ref-ladymanLinneboPettigrew2012|4]]</sup>, they land at steps 7–9 with the conclusion unchanged. Two fermions in an antisymmetric joint state, such as two electrons sharing one orbital, have been called weakly discernible, by a relation neither bears to itself: *having opposite spin to* <sup>[[Bibliography#^ref-saunders2006|5]]</sup>. Such a relation marks no place and leaves its terms alike, so it describes them without telling them apart. Bosons in one mode aren’t discernible even weakly. In both cases the plurality is a quantity the state bears (Φ, n = 2), leaving open whether individual quanta exist as two items at all. For the pluralist, statue and clay differ by what each would bear through change (Φ); for the monist they are one, and the fork agrees. Duplicates in separated regions differ by an interval (S). Only alleged pluralities with no basis at all fall on the second branch, where a modal realist denying the identity of indiscernibles <sup>[[Bibliography#^ref-lewis1986|6]]</sup> lands at steps 7–9, with a bare count of occupants added to the definition of existence in [[1.5 Being|§1.5]].

## A frozen world has no history

*[[A frozen world has no history|Dissolution]] · [[2.4 What Change Needs#2.4.10 The Frozen-World Test|§2.4.10]]*

A permanently frozen world isn’t a world instantiating T, S, and Φ with change subtracted; it is a description whose clauses delete one another. Where no occupant ever differs, its moments are one moment, and temporality and substantiality fall with the succession. Where nothing can move, no gap can be crossed, and spatiality falls as well.

**Depends on:** [[Moments differ only by what fills them]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]); [[Space is relational distinctness]] ([[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]])

**Dissolves:** the frozen-world countermodel to the converse, [[Time, space, and substance make change possible]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]])

## The conditions cannot be universally masked

*[[The conditions cannot be universally masked|Dissolution]] · [[2.4 What Change Needs#2.4.11 The Masking Test|§2.4.11]]*

The conditions can’t be masked everywhere. Masking relates a disposition to an interference, and both work *within* a structural setting: something bears the disposition (Φ) at a place (S) over time (T). T, S, and Φ are that setting, not dispositions inside it, so a mask for them would need a structural outside to work from, and there is none.

The global-constraint version needs no outside and fails another way. If it prevents every change, what tells one moment from the next? By the lemma that moments differ only by what fills them, no succession is left for the constraint to govern.

**Depends on:** [[Moments differ only by what fills them]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]])

**Dissolves:** the dispositionalist masking reply to the converse, [[Time, space, and substance make change possible]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]), in both its local and global-constraint forms

## Change has no hidden essence

*[[Change has no hidden essence|Dissolution]] · [[2.4 What Change Needs#2.4.14 No Room for a Gap|§2.4.14]]*

The objection to constitutive necessity needs a gap between concept and essence, and at the structural level none opens. The Kripkean case turns on a surface description whose deep nature is found elsewhere: *water* fixes reference by clear-and-drinkable while the microstructure stays hidden behind the appearance. *Change* has no place to hide. It refers to a before-state and an after-state, one giving way to the other, and that distinction isn’t a surface feature waiting for a deeper essence to explain it; it is what change consists in.

One test separates the two cases: could something else have filled the role? *The clear drinkable liquid in our lakes* is H₂O here and could have been XYZ, which is what makes that definition descriptive: the role leaves the essence open. *Ordered succession* has no such alternative, since anything filling the role *is* ordered succession, and the same holds of relational extension and cross-interval bearing.

Where role and essence coincide, the definition doesn’t describe the nature; it is the nature, and *outside the conditions* names no undiscovered essence behind the role.

*Scope.* The result holds for any realizable essence. It doesn’t by itself reach the reading on which a simple ground holds the dependence-role eminently or virtually rather than filling it, which is engaged as dialectical work in Chapter 10.

**Dissolves:** the concept/essence gap the constitutive-necessity objection requires

## Time, space, and substance are necessary

*[[Time, space, and substance are necessary · Lines 8–12 of the Cogito-to-S5 Pipeline|Lines 8–12 of the Cogito-to-S5 Pipeline]] · [[2.5 Triconditional Necessity|§2.5]]*

8. **Things change even in the *doubting*.** C ([[2.2 Cartesian Certainty|§2.2]])
9. **Therefore, change is possible.** Whatever is actual is possible ([[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]). ◇C (*[[Change is really possible]]*, [[2.2 Cartesian Certainty|§2.2]]; *[[Movement is really possible]]*, [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]])
10. **Therefore, the possibility of change is necessary.** The S5 Bottleneck carries it across every evaluation. □◇C (*[[Change is necessarily possible]]*, from line 9 and *[[Possibility and impossibility never vary]]* ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]), [[2.3 Necessary Possibility of Change|§2.3]])
11. **Without time, space, or substance, there is no possibility of change.** □(◇C → (T ∧ S ∧ Φ)) (*[[Change requires time, space, and substance]]*: [[Time is ordered succession]]; [[Space is relational distinctness]], met by displacement (*From Displacement*, [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]); [[Substance is cross-interval persistence]]; and [[Capacity is the structure that allows a change]], [[2.4 What Change Needs|§2.4]])
12. **∴ Time, space, and substance are necessary.** □(T ∧ S ∧ Φ) (from 10 and 11: what a necessary truth necessarily brings is necessary too)

## Each condition brings the other two

*[[Each condition brings the other two · The Ground’s Instantiation|The Ground’s Instantiation]] · [[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]*

1. **An ongoing experience has phases that occur in order.** That succession is part of the experience itself, even when the experience represents something motionless ([[2.2 Cartesian Certainty|§2.2]]).
1. **That succession is temporality doing its work in a concrete change.** Its phases don’t only follow one another. A later one takes up what an earlier one left ([[2.4 What Change Needs#2.4.3 Something Has to Carry It|§2.4.3]]), so something does the changing and something is changed ([[2.6 Three Conditions, One Change#2.6.2 Succession’s Two Conditions|§2.6.2]]). Spatiality and substantiality must already be at work in that same change by the theorem that [[Each condition brings the other two|each condition brings the other two]].
1. **If the experience is a state of its ground, the ground itself undergoes that change.** The structure of the experience is therefore instantiated by the ground in that state ([[A state’s structure belongs to what it is a state of]]).
1. ∴ **If an ongoing experience is a state of its ground, the ground instantiates all three conditions in that state.**

*Scope.* Whether weak or strong, emergence may relocate where a feature is first instantiated; it cannot convert actual instantiation into mere encoding.

## The nature of anything within Nature is a feature of Nature

*[[The nature of anything within Nature is a feature of Nature · The Nature of Anything|The Nature of Anything]] · [[2.6 Three Conditions, One Change#2.6.12 The Nature of X|§2.6.12]]*

1. **Nature names time, space, and substance working together, T ∧ S ∧ Φ.** That is the defining clause of the theorem that Nature is time, space, and substance; the biconditional ◇C ↔ T ∧ S ∧ Φ fixes the same structure from the side of change ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]; [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]).
1. **Restrict X to a structural feature, instance, or abstraction of N.** Within that range, X is what it is by how it stands to T, S, and Φ, not merely by how speakers inside the structure describe or know it.
1. **“The nature of X” comes down to the feature of N that X spells out.** In the limit case, *[[Nature is necessary]]* is a predication, while *the nature of necessity* names the invariant structure that necessity consists in ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]).
1. **The schema doesn’t take in a candidate said to lie wholly outside N.** Such a candidate owes a definite constitutive relation by which talk of its nature refers; a relation of knowing alone doesn’t meet that burden ([[2.7 Nothing to Consider|§2.7]]; [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]).
1. ∴ For any X within that range, the nature of X is the feature of N that X describes. An alleged X outside it gets only a burden to specify, not the same identity theorem.

## Describing a thing’s conditions describes its essence

*[[Describing a thing’s conditions describes its essence|Dissolution]] · [[2.6 Three Conditions, One Change#2.6.12 The Nature of X|§2.6.12]]*

For any X that spells out a region of N’s structure, the essence of X is fully given by the conditions on T, S, and Φ that X requires, provided that criterion survives Fine’s hyperintensional tests ([[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]).

Within that scope, the Lockean gap between *real essence* (the hidden inner constitution) and *nominal essence* (the description by which a thing is identified through its properties) closes. If a description captures the profile of conditions, it describes the essence itself, not an approximation to some inaccessible essence behind it. The result doesn’t settle the essence of a candidate wholly outside N by definition.

**Dissolves:** the Lockean real/nominal gap

## Nothing never was and never could be

*[[Nothing never was and never could be · The Modal Form|The Modal Form]] · [[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]*

1. A possible world is a determinate way Reality could be.
1. A definite way has to be able to serve as a point of evaluation: it has to hold at least one fact (something obtaining rather than not), and so a truth about how Reality is ([[3.2 Time, Space, and Substance - All the Way Down#3.2.1 Something Is the Case|§3.2.1]]; [[2.4 What Change Needs#2.4.16 Something Must Be|§2.4.16]]).
1. ∅ is the joint absence of T, S, and Φ ([[2.7 Nothing to Consider#2.7.1 Absolute Absence (∅)|§2.7.1]]). Read as the absence of the three conditions the proof derives, it is ruled out by □(T ∧ S ∧ Φ) ([[2.5 Triconditional Necessity|§2.5]]): if all three are necessary, their joint absence is impossible, a step valid in the basic modal logic **K**. Read as absolute nothingness, with no fact at all, it fails step 2.
1. ∴ On the proof’s reading, ∅ is not a possible world because it is excluded by the necessity already in hand. On the absolute-nothingness reading, it is not a possible world because it supplies no determinate way Reality could be. Either way: ¬◇∅.

*Scope.* That the two readings come to the same thing is the no-free-standing-residue thesis ([[2.7 Nothing to Consider#2.7.4 What Stays Open|§2.7.4]]), which isn’t used here. An empty world where ‘nothing exists’ is true still supports that fact, so it counts as ∅ only on the proof’s reading, and only if it lacks T, S, and Φ.

## Nothing never was and never could be

*[[Nothing never was and never could be · The Temporal Form|The Temporal Form]] · [[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]*

1. To be a past time at all, t has to stand in relations of succession, which are facts of temporality at t. Past(∅) entails T at t.
1. By definition, ∅ is the joint absence of T, S, and Φ; for ∅ to obtain at t is for temporality to be absent at t. Past(∅) entails ¬T at t.
1. ∴ If there was once Absolute Absence, time both existed and didn’t exist at that very moment. Past(∅) entails both T and ¬T at the same evaluation point t. ∅ obtained at no past time: ¬Past(∅).

## Nothing isn’t an alternative to something

*[[Nothing isn’t an alternative to something|Dissolution]] · [[2.7 Nothing to Consider#2.7.3 Why Something Rather Than Nothing?|§2.7.3]]*

*Why is there something rather than nothing?* assumes a coherent alternative to measure existence against. ∅ isn’t one ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]), so the question has nothing to contrast with, and what it calls for is giving up its own assumption, not an answer. Three further demands are separate questions, met elsewhere:

- PSR within Nature, over contingent configurations
- Pruss’s Big Conjunctive Contingent Fact, which draws its force from the contingency of the totality rather than from comparison with an empty world
- the question why there are concrete occupants rather than none, which Baldwin’s subtraction argument presses: necessarily something changes, and change needs a concrete bearer ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]])

**Depends on:** [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]])

**Dissolves:** the structure-versus-nothing form of the demand for a Sufficient Reason

## The Absolute Absence reductio needs two further premises

*[[The Absolute Absence reductio needs two further premises|Conditional Diagnostic]] · [[2.7 Nothing to Consider#2.7.4 What Stays Open|§2.7.4]]*

Possible change and the three conditions are one fact, but that result says only that if change is impossible (¬◇C), at least one of the three conditions fails. It doesn’t show that all three fail together. At a world where nothing is changing, the next step goes beyond the theorem that the three conditions cannot come apart, which covers the roles at work together inside a thing that changes, not the modal structure as a whole.

To reach Absolute Absence (∅), the failure of any one condition would have to take the other two with it across the whole modal structure (**Structural Co-Failure**). And nothing else, even an abstract structure, could stand on its own once all three were gone (the no-free-standing-residue thesis). Neither premise is established here. The attempted reductio therefore does not confirm the necessary possibility of change (□◇C).

**Depends on:** [[Possible change and the three conditions are one fact]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]); [[The three conditions cannot come apart]] ([[2.6 Three Conditions, One Change#2.6.5 Each Brings the Other Two|§2.6.5]]), for the limit of its domain; [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]])

**Diagnoses:** the missing structure-wide bridge

## The Absolute Absence reductio needs two further premises

*[[The Absolute Absence reductio needs two further premises · Conditional Form|Conditional Form]] · [[2.7 Nothing to Consider#2.7.4 What Stays Open|§2.7.4]]*

1. Suppose ¬□◇C. Then there is a possible world w₀ in which ◇C fails: change isn’t even possible at w₀.
1. Since possible change and the three conditions are one fact ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]), □(◇C ↔ (T ∧ S ∧ Φ)), with the three conditions read as the proof derives them ([[2.4 What Change Needs|§2.4]]). At w₀, ¬◇C entails ¬(T ∧ S ∧ Φ): at least one of T, S, and Φ as the proof specifies them fails. This isn’t yet the absence of directed order, difference, and bearing, and therefore not yet ∅.
1. The argument stops here. When any one condition is at work in a concrete thing that changes, the other two are at work in that same thing ([[2.6 Three Conditions, One Change#2.6.5 Each Brings the Other Two|§2.6.5]]). At w₀, though, nothing is changing. That result doesn’t say that one condition failing across the whole structure makes all three fail, and it doesn’t license a move from an empty domain of work to the modal structure.
1. **Conditional continuation only.** Add Structural Co-Failure: across the whole modal structure, the failure of any one of T, S, and Φ as the proof specifies them entails the failure of all three. Then w₀ lacks temporality, spatiality, and substantiality together.
1. Add the further no-free-standing-residue thesis: nothing abstract, analogical, or otherwise structured can stand when all three conditions as the proof specifies them fail. Only then does w₀ collapse into ∅; the theorem that [[Nothing never was and never could be|Absolute Absence never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]) excludes it.
1. ∴ **Conditionally**, Structural Co-Failure plus no free-standing residue yields the necessary possibility of change (□◇C). Without those added premises, no reductio follows.

## No independent abstract realm

*[[No independent abstract realm · The Abstract Object Fork|The Abstract Object Fork]] · [[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]*

1. **To tell Reality apart from Nature, an abstractum A must have a definite identity.** Numerals, counting acts, and proofs are real configurations. The Platonist claims something more: A as *this* abstractum rather than another.
1. **A’s identity is fixed either by its position in a structure, or by something over and above that position.** The two are exhaustive.
1. **First horn, instantiated.** If A’s identity is its position in a structure, A belongs to one that existing things have, considered apart from them, and is distinguished from other positions by its relations to them ([[1.5 Being|§1.5]]). It is then an abstraction from the ways Nature is articulated, and Nature includes those ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§§2.6.10]], [[2.6 Three Conditions, One Change#2.6.12 The Nature of X|2.6.12]]).
1. **First horn, uninstantiated.** If nothing actual has the structure, A is what things *could* have: Nature’s own modal standing, since real possibility is Reality’s standing capacity and has no outside ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]). If no concrete things could have it, the structure is content fixed by formal specifications (axioms, definitions, proofs), and their logical consequences were always fixed in Nature’s modal standing ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]). To hold A definite beyond every specification is either to enter the second horn or to refuse the account of existence in [[1.5 Being|§1.5]].
1. **Second horn.** Whatever fixes A’s identity beyond its place in the structure carries no mathematical content, since being prime, being a successor, and order all belong to the first horn. On the account in [[1.5 Being|§1.5]], a difference between abstracta is a difference among things that have or could have the structure. An extra marker setting A apart from a structural duplicate describes no such difference, and nothing is left to make them two ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]).
1. **The sui generis reply collapses into the first horn.** Denying that A is a set sidesteps Benacerraf’s competing reductions <sup>[[Bibliography#^ref-benacerraf1965|7]]</sup> yet still distinguishes a sui generis seven from an eight only by its place in the sequence, which is structural position again.
1. **∴ Every real abstractum is an abstraction of Nature’s articulations or Nature’s own modal standing, and none is a positive differentiator between Reality and Nature.** No individuator survives beyond its structural position.

*Scope.* The fork rests on the account of abstracta in [[1.5 Being|§1.5]]. Holding a number real in its own right outside time, space, and substance either denies that [[Every difference is a difference in something|every difference is a difference in something]] (*[[Existence has one sense · The Univocity of Existence|Existence has one sense]]*, step 5) or, on Gödel’s uninstantiable horn, posits a structure outside Reality’s capacity, standing beyond Reality where there is no beyond ([[1.1 Reality|§1.1]]).[^abstracta-fork-scope]

**Depends on:** [[Nature is time, space, and substance]] ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]) and [[The nature of anything within Nature is a feature of Nature]] ([[2.6 Three Conditions, One Change#2.6.12 The Nature of X|§2.6.12]]), for Nature including its articulations and their abstractions; [[Necessary co-extension is uninformative]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]); [[Possibility]] ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]), with real possibility entailing logical possibility ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]); [[Possibility and impossibility never vary]] ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]); the account of abstracta in [[1.5 Being|§1.5]]

[^abstracta-fork-scope]: Writing formal axioms doesn’t make their theorems true: because every real possibility is logically possible ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]), whatever specifies the axioms fixes what follows from them necessarily, and because specifying them is really possible it was always really possible ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]), so their consequences were fixed in Nature’s modal standing before anyone wrote them down. Formally specified systems can still be investigated without proving their structures really possible; the Platonist rivals face full tests in [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]. On Gödel’s uninstantiable horn, mathematical structure tracks what can be counted and measured, whereas a structure no possible plurality could ever have falls outside Reality’s capacity, neither actual nor really possible ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]), and so would have to stand beyond Reality, where there is no beyond ([[1.1 Reality|§1.1]]).

## Mathematics fits Nature because it describes Nature

*[[Mathematics fits Nature because it describes Nature|Dissolution]] · [[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]*

Given that there is no independent abstract realm, mathematics and Nature aren’t two domains whose fit needs explaining. Mathematics spells out the quantifiable aspect of Nature, so it applies there by what it is, not by a coincidence between separate realms. The puzzle of mathematics’ unreasonable effectiveness in the natural sciences <sup>[[Bibliography#^ref-wigner1960|8]]</sup> then dissolves at the level of what it assumes. Empirical work settles which mathematics applies to which physical domain.

**Dissolves:** the Wigner applicability puzzle

## Existence has one sense

*[[Existence has one sense · The Univocity of Existence|The Univocity of Existence]] · [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]*

1. **A rival holds that some g exists with no when, where, or what of its own**: a Platonic object or an atemporal ground. Either *exists* here has the sense in which a stone exists, or another.
1. **If another, the second sense is no exit.** If g does concrete work, it takes on time, space, and substance in that work, whatever it is called ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]; inside one bearer, spatiality follows by cross-entailment, [[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]). If g does no concrete work, it falls under *abstract existence* in [[1.5 Being|§1.5]], sorted at step 4.
1. **If the same, the rival holds that something exists as a stone does while lacking any when, where, or what.** The witnesses of [[2.2 Cartesian Certainty|§2.2]], [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]], and [[2.5 Triconditional Necessity|§2.5]] don’t settle the rival’s case; steps 4 and 5 ask what making that case good requires.
1. **Any offered case makes a difference in and of itself, or only in what depends on it, or none.** Making a difference in and of itself is doing something (changing, acting, experiencing, producing, or sustaining productively), and that incurs the full conditions ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]). Making no difference anywhere is no difference at all, since every difference is a difference in something. An item said to do nothing and yet have a content of its own goes with the middle case: beside the structure with that same content, it differs in nothing (step 5). In the middle case, grounding that produces nothing (granted as its own kind <sup>[[Bibliography#^ref-fine2012|9]],[[Bibliography#^ref-schaffer2009|10]]</sup>), g shows up only in what depends on it, and that is structure the conditions already describe.
1. **In that middle case, calling g concrete marks no difference.** Set beside the matching structure, g differs in no when, where, bearing, operation, or content, and not in the direction of grounding either. What a thing is settles which way grounding runs, and g is no different from the structure in what it is. Such a ground shows up only in the same dependents (for classical theism, the mixed relation <sup>[[Bibliography#^ref-aquinas1947|11]]</sup>), so whatever fixes the direction for g fixes it for the structure. If that content is a way those configurations are, g depends on what it is meant to ground ([[1.5 Being#1.5.4 Ground and Dependence|§1.5.4]]). A bare count gives *this* g nothing to apply to ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]), and since a difference in nothing is no difference, g comes back to structure.
1. **∴ Existence is univocal: its one sense is occupying Reality ([[1.5 Being|§1.5]]),** and to occupy Reality is to stand in time, space, and substance. Any alleged exception either relabels concrete work or collapses into structure under another name.

*Scope.* The defense deferred in [[1.5 Being|§1.5]] rests on every difference being a difference in something, not on confirmation. Sui generis grounding is granted throughout. Subsistence differs from structure only as pure act, and steps 4 and 5 sort that case too. Pure act incurs the conditions if it makes a difference in itself, and comes back to structure if it shows up only in its dependents: either way, Nature under another name. [[10.2.2 Via Negativa|§10.2.2]] works this through against Aquinas.[^univocity-grounding-and-subsistence]

**Depends on:** [[Existence]] ([[1.5 Being|§1.5]]); [[Grounding]] ([[1.5 Being#1.5.4 Ground and Dependence|§1.5.4]]); [[Time, space, and substance are necessary]] ([[2.5 Triconditional Necessity|§2.5]]); [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]); [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); [[What tells things apart is structure]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]); [[Every difference is a difference in something]] ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]); *[[No independent abstract realm · The Abstract Object Fork|The Abstract Object Fork]]* ([[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]); [[Necessary co-extension is uninformative]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]])

[^univocity-grounding-and-subsistence]: Grounding direction is fixed by what the terms are (as {Socrates} depends on Socrates because a singleton is the set whose member he is [<sup>[[Bibliography#^ref-fine1994|1]]</sup>; [[1.5 Being#1.5.4 Ground and Dependence|§1.5.4]]]). What a thing is settles what it can’t be without, to be at all. Where a non-productive ground shares every content with the matching structure and shows up in the same dependents, nothing in either term favors the ground over the structure. (Nothing could confirm the ground over its absence either, but that is a further epistemic point, not the basis of the proof.) A direction held as brute would still be a difference in how the ground stands to its dependents, and that is structure ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]). On classical subsistence (existing in itself, not in another), Nature shares two of the marks: it exists in no other ([[1.1 Reality|§1.1]]), and its necessity is unreceived ([[2.4 What Change Needs#2.4.5 Possible Change Needs All Three|§2.4.5]]). Pure act is the one mark left, and every way of holding it ends either in differentiated structure or in Nature under another name ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]], steps 4–5; [[10.2.2 Via Negativa|§10.2.2]]; particular divine descriptions face direct tests in [[10.2 Doctrines of the Divine Nature|§10.2]]).

## Univocal Existence

*[[Univocal Existence · The Concreteness Fork|The Concreteness Fork]] · [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]*

1. **Let g be any real candidate other than the field itself.** Either g has a when, a where, and a what of its own, or it is assigned a concrete operation (change, action, experience, creation, sustaining, intervention, efficient production), or it has one or two of the three and no operation, or it has neither.
1. **If it has a when, a where, and a what,** it stands in time, space, and substance and is an occupant ([[1.5 Being|§1.5]]).
1. **If it is assigned a concrete operation,** it takes on the full conditions in that operation: order, separation, and bearing ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]; inside one bearer, spatiality by cross-entailment, [[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]). It too is an occupant.
1. **If it has neither but has determinate content,** it lacks both marks of concreteness. Definite abstract content with no operation is an abstractum, which the Abstract Object Fork places within Nature. Grounding that produces nothing shows up only in what depends on it, and that is structure the conditions already describe (*[[Existence has one sense · The Univocity of Existence|Existence has one sense]]*, step 4).
1. **Calling such a candidate concrete adds nothing.** A concreteness with no location and no operation differs in nothing from the matching structure, and a difference in nothing is no real difference.
1. **If it has neither but is said to be able to act,** the ability is no third mark. In the act itself it would take on the full conditions (step 3). With the act never performed, and no when, where, or what of its own, it differs from Reality’s standing capacity for that act only in being called *this* one, and *this* has nothing to apply to ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]). The ability is then Nature’s own modal standing ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]). Whatever can make or undergo a real change is therefore an occupant.
1. **If it has one or two of the three and no operation,** either the rest come with them or it has none. *With a where*, it stands apart from other places across a gap that can be crossed ([[1.4 Three Conditions#1.4.2 Space|§1.4.2]]). Time, space, and substance allow a crossing only together ([[2.4 What Change Needs#2.4.5 Possible Change Needs All Three|§2.4.5]]). Structure isn’t a thing apart from what it structures ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]), and none of the three is a vacancy waiting to be filled ([[1.4 Three Conditions#1.4.4 Triconditional Structure|§1.4.4]]). The candidate therefore has a when and a what as well, and it is an occupant. *With no where*, nothing ties it to any moment: it does nothing, and it stands near nothing that does. Every item and every relation would be the same whether it had a when or not, and a difference in nothing is no difference. If its what carries nothing from one state to the next, that is content alone, and steps 4 to 6 sort it.
1. **If it has no determinate content,** it is no candidate at all: to exist is to occupy Reality ([[1.5 Being|§1.5]]), and nothing is there to occupy it.
1. **∴ Every real item other than the field is an occupant standing in time, space, and substance, or an abstractum within Nature.** That derives Univocal Existence, premise 4a of [[Reality is Nature]] ([[2.8 Reality–Nature Identity#2.8.3 Reality Is Nature|§2.8.3]]), rather than assuming it.

*Scope.* Non-causal grounding falls under step 4 as structure and cannot stand as a rival ground ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); *[[No independent abstract realm · The Abstract Object Fork|The Abstract Object Fork]]* ([[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]); [[Every difference is a difference in something]] and Existence has one sense ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]); [[Existence]] ([[1.5 Being|§1.5]]); [[Concrete]] ([[1.5 Being#1.5.7 Concrete and Abstract|§1.5.7]]); [[Possibility]] ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]); [[Change requires time, space, and substance]] ([[2.4 What Change Needs#2.4.5 Possible Change Needs All Three|§2.4.5]]); [[Spatiality]] ([[1.4 Three Conditions#1.4.2 Space|§1.4.2]]); the account of a condition ([[1.4 Three Conditions#1.4.4 Triconditional Structure|§1.4.4]]); the account of structure ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]); [[What tells things apart is structure]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]); [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]])

## Reality is Nature

*[[Reality is Nature · Line 15 of the Cogito-to-S5 Pipeline|Line 15 of the Cogito-to-S5 Pipeline]] · [[2.8 Reality–Nature Identity#2.8.3 Reality Is Nature|§2.8.3]]*

1. **Reality is the whole within which any real content belongs** ([[1.1 Reality|§1.1]]).
2. **Anything real has a determinate possible way to be, and every such way lies within Nature’s modal structure.** Any actual or nonactual candidate must at minimum have a really possible way to be ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]), and Reality’s necessary modal constitution is Nature, the joint complex T ∧ S ∧ Φ ([[1.4 Three Conditions#1.4.4 Triconditional Structure|§1.4.4]]; [[2.5 Triconditional Necessity|§2.5]]; [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]).
3. **A concrete occupant within change-realizing structure is not a second ingredient added to the conditions.** It is those conditions in determinate operation, articulating Nature rather than standing alongside it ([[2.6 Three Conditions, One Change#2.6.8 Read as Being|§2.6.8]]).
4. **Abstracta belong to Nature** (the Abstract Object Fork, [[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]). Every real abstractum is an abstraction of Nature’s articulations or Nature’s own modal standing, with no individuator beyond structural position ([[2.6 Three Conditions, One Change#2.6.12 The Nature of X|§2.6.12]]).

4a. **Any real non-abstract item besides the modal structure is an occupant in time, space, and substance** (*[[Univocal Existence · The Concreteness Fork|Univocal Existence]]*, [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]], via the Concreteness Fork from [[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]], [[Every difference is a difference in something]], and [[1.5 Being|§1.5]]). The modal structure is what existents stand in, not another occupant ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]); every other non-abstract item stands in ordered succession, crossable separation, and cross-interval bearing, placing it under premise 3 whether or not it changes. Every other real item is therefore an occupant (premise 3) or an abstractum (premise 4).

5. **A putative internal residue cannot be both positively individuating and absent from the complete structure.** Any positive differentiator belongs to the complete structural profile (in the [[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]] sense); without one, two realizers share one when, where, and what, and what tells things apart is structure excludes their being two ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]).
6. **Calling a candidate Nature’s ground does not move it outside the field.** Any real ground g still needs a determinate way to be inside Nature’s modal structure ([[1.5 Being#1.5.4 Ground and Dependence|§1.5.4]]), and any asserted grounding relation is itself structured dependence.

6a. **Read as the totality, Nature is the field together with all its determinate articulations and their abstractions; and maximal wholes with the same contents and no positive differentiator are one.** The first extends Nature’s definitional clause to whatever articulates it ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§§2.6.10]], [[2.6 Three Conditions, One Change#2.6.12 The Nature of X|2.6.12]]); the second applies the no-surplus clause of [[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]] to Reality and Nature, with [[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]] excluding a bare numerical remainder.

7. **∴ No domain beyond Reality and no nonstructural residue within it remains.** Every real content is the modal structure itself, a determinate articulation of it, or an abstraction of one (premises 1–6 and 4a), and every such content belongs to Reality (premise 1). By 6a, for the modal structure and the maximal totality, Nature is identical to Reality: **N = R**.

**Depends on:** [[Time, space, and substance are necessary]] ([[2.5 Triconditional Necessity|§2.5]]); [[Nature is time, space, and substance]] ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]); [[To be in Nature is to be time, space, and substance at work]] ([[2.6 Three Conditions, One Change#2.6.8 Read as Being|§2.6.8]]); [[The nature of anything within Nature is a feature of Nature]] ([[2.6 Three Conditions, One Change#2.6.12 The Nature of X|§2.6.12]]); [[No independent abstract realm|No Independent Abstract Realm]] ([[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]); [[Univocal Existence · The Concreteness Fork|Univocal Existence]] ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]); [[Any plurality has real difference]] and [[What tells things apart is structure]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]); [[Necessary co-extension is uninformative]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]])

## Nothing differs by nothing

*[[Nothing differs by nothing|Disjunction]] · [[2.8 Reality–Nature Identity#2.8.4 What Could Remain Alongside Nature?|§2.8.4]]*

If someone denies that what tells things apart is structure, the denial either supplies something by which two concrete realizers of one complete profile are two, or supplies nothing.

- **If it supplies something,** then that individuator is a feature or constituent of a concrete occupant, so it lies in the field and, by premise 5 of [[Reality is Nature]], in the complete profile.
- **If it supplies nothing,** then the realizers differ by number alone, which is determinate nonidentity already, since [[Any plurality has real difference|any plurality has real difference]]. If any further fact concerns which is which, it either differs in some permission, prohibition, relation, ground, operation, or character, and is then the individuator of the first case, or differs in none, and is then idle.

Either way the refusal adds no operative residue: nothing that could ground Nature, compete with it, or occupy a role Nature leaves open. It might still add an inoperative one, and that is exactly what the theorem denies: what tells things apart is structure. This concerns concrete realizers only; abstracta are carried by the Abstract Object Fork (premise 4 of the same argument). Non-individuating categorical character is placed in [[9.3 Russellian Monism|§9.3]] as the character of substance’s occupant; its character in and of itself is a realization question.

**Depends on:** [[Any plurality has real difference]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]); [[What tells things apart is structure]] for the step from idle to absent. A claim of concrete operation is a separate matter, met by [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]).

## The Necessity of Nature

*[[The Necessity of Nature · The Cogito-to-S5 Pipeline|The Cogito-to-S5 Pipeline]] · [[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]*

8. **Things change even in the *doubting*.** C ([[2.2 Cartesian Certainty|§2.2]])
9. **Therefore, change is possible.** Whatever is actual is possible ([[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]). ◇C (*[[Change is really possible]]*, [[2.2 Cartesian Certainty|§2.2]]; *[[Movement is really possible]]*, [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]])
10. **Therefore, the possibility of change is necessary.** The S5 Bottleneck carries it across every evaluation. □◇C (*[[Change is necessarily possible]]*, from line 9 and *[[Possibility and impossibility never vary]]* ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]), [[2.3 Necessary Possibility of Change|§2.3]])
11. **Without time, space, or substance, there is no possibility of change.** □(◇C → (T ∧ S ∧ Φ)) (*[[Change requires time, space, and substance]]*: [[Time is ordered succession]]; [[Space is relational distinctness]], met by displacement (*From Displacement*, [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]); [[Substance is cross-interval persistence]]; and [[Capacity is the structure that allows a change]], [[2.4 What Change Needs|§2.4]])
12. **Therefore, [[Time, space, and substance are necessary|time, space, and substance are necessary]].** □(T ∧ S ∧ Φ) (from 10 and 11: what a necessary truth necessarily brings is necessary too, [[2.5 Triconditional Necessity|§2.5]])
13. **Nature is the one structure the three conditions make together.** Given the premise that formal descriptions depend on operative work, wherever the three operate in a concrete change they are three sides of that structure, each bringing the other two, not three requirements that happen to coincide. The naming is definitional ([[1.4 Three Conditions#1.4.4 Triconditional Structure|§1.4.4]]); the premise is stated in [[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]] (*[[Nature is time, space, and substance]]*, [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]])
14. **Therefore, Absolute Absence never was and never could be.** Absolute Absence is the total absence of time, space, and substance. All three are necessary, so that absence is impossible, and putting it in the past already uses a time. ¬◇∅ ∧ ¬Past(∅) (*[[Nothing never was and never could be]]*, from 12, [[2.7 Nothing to Consider|§2.7]])
15. **Therefore, Reality is Nature.** Nothing real lies outside Nature or alongside it. By Univocal Existence, *[[What tells things apart is structure]]*, and the Abstract Object Fork, three things follow. Every real non-abstract item besides the modal structure occupies T, S, and Φ ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]). Every real abstractum is abstracted from Nature’s articulations or modal standing ([[2.8 Reality–Nature Identity#2.8.1 No Independent Abstract Realm|§2.8.1]]). Every positive concrete individuator belongs to complete structure ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]). N = R (*[[Reality is Nature]]*, from 12 and 13, [[2.8 Reality–Nature Identity|§2.8]])
16. **∴ Reality is Nature, and its temporal, spatial, and substantial structure is necessary.** The theorem does not determine which configurations occupy that structure. (N = R) ∧ □(T ∧ S ∧ Φ) (from 12 and 15)

## Subsistent Grounding

*[[Subsistent Grounding · Substantiality Is Not Fundamental|Substantiality Is Not Fundamental]] · [[2.9 Necessity of Nature#2.9.6 No Privileged Floor|§2.9.6]]*

1. **Nature just is the three conditions taken together.** Nature names time, space, and substance taken together, T ∧ S ∧ Φ (*[[Nature is time, space, and substance]]*, [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]])
1. **Inside anything concrete that changes, no condition at work stands under the other two.** Under the premise that formal descriptions depend on operative work, Φ doing its work of bearing requires T and S, and each condition at work likewise brings the other two (*[[Each condition brings the other two]]*, [[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]])
1. **That mutual requirement is co-constitutive, not merely symmetric.** Each operative condition fails its own role without the other two. A bearer with nothing to last through isn’t a lesser Φ; it isn’t a bearer at all ([[2.6 Three Conditions, One Change#2.6.4 Persistence’s Two Conditions|§2.6.4]]), and the same holds for T and S. Bare symmetric necessitation isn’t enough, since things that necessitate each other can still stand in one-way grounding, as Socrates and his singleton do <sup>[[Bibliography#^ref-fine1994|1]]</sup>. Fundamentality physicalism needs substance specified on its own, without time and space; co-constitution rules that out.
1. **Fundamentality physicalism needs exactly the asymmetry the conditions don’t have.** In the form targeted here, it requires an asymmetric priority claim: substance (Φ) grounds time (T) and space (S) while not being co-grounded or co-constituted by them.
1. **∴ Substantiality isn’t fundamental.** That priority claim is incompatible with the co-constitutive structure in which each condition brings the other two. The view here is therefore not fundamentality physicalism, and it can’t make Φ alone fundamental.

*Scope.* This doesn’t by itself refute every thesis called *physicalism*. It rejects the specific thesis that one condition is fundamental and the others derive from it, for things that really change, by the theorem that each condition brings the other two.

The premise is earned from the account of existence ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]), so the result rests on it, not on the predicate Φ alone.

# Chapter 3 · Convergence

## Grounding requires differentiated terms

*[[Grounding requires differentiated terms · The Ground Is Not Exempt|The Ground Is Not Exempt]] · [[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]*

1. **Grounding anything already requires difference and a bearer; grounding change also requires order.** Any grounding relation Grounds(x,y) needs x really distinct from y (D) and a real fact or realizer in which the relation obtains (B). Even where two things depend on each other, they are two, and their dependence obtains. Add **G-Order**: grounding of change is a strict partial order, so if g grounds c, c doesn’t ground g, and no item grounds itself. If c also grounded g, citing g wouldn’t explain why c obtains rather than not, since g’s own obtaining would await c. A ground of change therefore also has a priority that runs one way (O).
1. **That requirement holds at every level of the stack, including the bottom one.** Wherever Grounds(x,y) holds, at any level of the stack, the ground fills those roles: it is distinct from what it grounds (D), stands in a dependence that obtains (B), and, under G-Order, comes first (O). These roles belong to the relation it stands in, not to any inner character of its own.
1. **∴ A ground of change cannot be exempt from what grounding requires.** Any coherent ground of actual change fills the roles of directed order, difference, and bearing, written O ∧ D ∧ B ([[3.2 Time, Space, and Substance - All the Way Down|§3.2]]). These roles are not yet T, S, and Φ as the proof specifies them.

*Scope.* The argument fixes the roles, not what kind of thing fills them. Temporal succession, spatial extension, and persistence across a change take separate realizer arguments.

G-Order is contested for grounding in general. Jenkins <sup>[[Bibliography#^ref-jenkins2011|12]]</sup> questions irreflexivity, but whatever grounds itself in that sense gains no further source ([[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]); Rodriguez-Pereyra <sup>[[Bibliography#^ref-rodriguezpereyra2015|13]]</sup> and Barnes <sup>[[Bibliography#^ref-barnes2018|14]]</sup> defend symmetric grounding, which the explanatory asymmetry in step 1 answers. Without G-Order’s asymmetry the D ∧ B half of the conclusion still stands.

## A ground with no structure grounds nothing

*[[A ground with no structure grounds nothing · The Changeless-Ground Dilemma|The Changeless-Ground Dilemma]] · [[3.1 Change Is Necessarily Possible - From Every Angle#3.1.1 If the Ground Never Changes|§3.1.1]]*

1. Suppose a *changeless* ground, a being or principle on which changes depend but which doesn’t itself undergo transition.
1. Its changelessness doesn’t imply ¬◇C: if grounded changes occur or are possible, they themselves witness ◇C.
1. The open question is whether it can ground anything while lacking every structural role that grounding involves.
1. Grounding is a relation, so the fork runs on the candidate’s relation to the changes, and its three branches are exhaustive.
    - **(a)** The changes don’t depend on it: then, whatever intrinsic character it has, it grounds nothing and isn’t a ground of change.
    - **(b)** They depend on it and it also depends on them, as on symmetric or mutual-dependence views: it is still a distinct relatum (D) of a dependence that obtains (B).
    - **(c)** They depend on it and it doesn’t depend on them: it is then also the prior relatum (O).

    The theorem’s G-Order premise ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]) puts every ground of change on (c); without it, (b) stays open and still concedes D ∧ B. On (b) and (c) the candidate is one of the terms in order, difference, and bearing, D ∧ B on every grounding branch and O ∧ D ∧ B on the directed one. That doesn’t yet establish full temporal succession, spatial extension, or cross-interval persistence in the ground itself.
1. ∴ A wholly unstructured changeless ground cannot ground change: a candidate concedes difference and bearing (D ∧ B) on every branch on which it grounds anything, and order (O) where the grounding runs one way. A structured but non-changing ground remains a live type-level proposal, engaged in [[10.2.3 The Changeless Ground|§10.2.3]]. The mixed-relations reply, on which the relation is real only on the side of what is grounded, is met in [[10.2.1 Divine Simplicity|§10.2.1]]. The dilemma therefore reinforces the requirement of order, difference, and bearing.

## A state that can’t change can’t start changing

*[[A state that can’t change can’t start changing · Capacity Cannot Switch On|Capacity Cannot Switch On]] · [[3.1 Change Is Necessarily Possible - From Every Angle#3.1.2 It Was Capacity All Along|§3.1.2]]*

1. Suppose an initial state s₀ with no local transition-capacity: no transition available from s₀ realizes C.
1. For the capacity to arrive within the same history, some state s₁ that has it must follow s₀, so local transition-capacity passes from absent at s₀ to present at s₁.
1. That passage is itself a change, one state and then another ([[1.3 Change|§1.3]]).
1. But s₀ was stipulated to host no transition that realizes change, so it cannot host the passage that would bring local transition-capacity.
1. ∴ Local transition-capacity cannot originate, within a single history, from a state that lacks it. Brute onset doesn’t help: an uncaused passage is still a passage, and s₀ still cannot host it.

*Scope.* Only the local claim is closed. If a later state in the same history changes, a transition realizing C was available all along, so the world was already ◇C. The history doesn’t move from ¬◇C to ◇C; it uses, at a later point, a ◇C that held from the start.

## A proposed ground matches Nature, does nothing, or owes an account

*[[A proposed ground matches Nature, does nothing, or owes an account|Diagnostic]] · [[3.1 Change Is Necessarily Possible - From Every Angle#3.1.3 Whatever the Ground, It Has to Be Possible|§3.1.3]]*

If a proposed ground has time, space, and substance (T, S, and Φ) as the proof derives them, it confirms Nature’s structural profile. A zero-content ground leaves nothing to perform grounding work. A ground with only order, difference, and bearing, or an analogue of them, isn’t ruled out by the test. It owes an account of how that determinacy reaches concrete Reality without taking on T, S, and Φ in disguise, and [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]] rules it out as a rival ground. The partition is a burden map, not a definition-level elimination or a proof that the surviving candidate is possible.

**Depends on:** [[Possibility and impossibility never vary]] ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]); the distinction between T, S, and Φ as the proof derives them and order, difference, and bearing, fixed in [[2.4 What Change Needs|§2.4]]

## Any fact requires difference and bearing

*[[Any fact requires difference and bearing · Something Is the Case|Something Is the Case]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.1 Something Is the Case|§3.2.1]]*

1. Something is the case ([[2.4 What Change Needs#2.4.16 Something Must Be|§2.4.16]]).
1. Any state is *borne, not merely described*: there is a fact or realizer in which its obtaining consists. That is bearing, not yet persistence across an interval.
1. Any state of affairs is *this rather than that*, and the distinction is real, not merely a contrast with a non-obtaining alternative. That is already the role of determinate difference, not yet spatiality: [[1.4 Three Conditions|§1.4]] sets spatiality’s kind, with positions that can be occupied, apart from difference without position.
1. Any state *obtains rather than not*. That supplies exclusion, but not yet succession in time or a direction for influence to travel: the contrast between P and ¬P isn’t a before and an after.
1. ∴ Facthood alone secures difference and bearing of some kind. Directed order needs a further premise, of directed dependence or of succession, and time, space, and substance as the proof derives them need Chapter 2’s bilateral identification.

*Scope.* The result about ∅, which needs no thinker, is narrower. Possibility ranges over ways Reality could be, and ∅ takes away not only the occupants but the way itself and the world. That yields ¬◇∅ ([[3.2 Time, Space, and Substance - All the Way Down#3.2.6 Subtract Everything|§3.2.6]]), not □(T ∧ S ∧ Φ) from facthood alone.

## Determinate worlds require difference and bearing

*[[Determinate worlds require difference and bearing · No Bare Possibilities|No Bare Possibilities]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.2 No Bare Possibilities|§3.2.2]]*

1. A possible world is a total way things could be, and being total, it is fully determinate: it leaves no relevant matter open.
1. *The representation distinction* ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]): keep apart the representation, its represented content, and the instantiation of what is represented. Structure in the representation alone proves nothing about what the represented way instantiates.
1. A determinate way, even as represented, must still specify contrasts and a subject matter for its truths to hold of. A truth’s obtaining rather than not is an exclusion between true and false, not by itself ordered succession (T).
1. ∴ A world’s determinate content supplies some of order, difference, and bearing. Where the represented way contains change or ordered variation, the separate analysis of the roles supplies T as the proof derives it, with the S and Φ realizers that go with it. Determinacy alone doesn’t re-derive the necessity of the full conjunction.

**Depends on:** [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]])

## Determinate content requires difference

*[[Determinate content requires difference · This Rather Than That|This Rather Than That]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.3 This, Not That|§3.2.3]]*

1. Take anything that is the case at all. Its content must be determinate: *this*, excluding *not-this*. That exclusion doesn’t require both alternatives to be really possible.
1. ∴ The settled contrast means determinate content needs distinction: it can’t be a blank with no differences in it. It therefore supports difference of some kind, and the positional kind needs the premise that [[Space is relational distinctness|space is relational distinctness]] ([[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]).

*Scope.* Settled content alone supplies difference; temporality and substantiality need the further bridges of [[2.4 What Change Needs|§2.4]]. The neighboring lines add partial support for order, difference, and bearing, and the backstop against Absolute Absence. Chapter 2 supplies the bilateral identification with T, S, and Φ and the full theorem for Nature’s three conditions.

## Nihilism preserves articulation

*[[Nihilism preserves articulation · The Bare-Simples Constraint|The Bare-Simples Constraint]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.4 Down to Bare Simples|§3.2.4]]*

1. Suppose mereological nihilism: only simples, no composites.
1. If simples are arranged or contrasted, they are individuated from one another.
1. The arrangement’s obtaining rather than not supplies a contrast between true and false, not by itself ordered succession (T).
1. If the arrangement is instantiated rather than merely encoded, its features are borne by the simples or mosaic. Persistence across an interval, Φ as the proof derives it, is a separate burden, developed in [[2.4 What Change Needs#2.4.3 Something Has to Carry It|§2.4.3]]; its stronger, productive form is tested against Humean contingency in [[8.2 Contingency, Necessity, and Nothingness#8.2.2 Humean Contingency|§8.2.2]].
1. ∴ Nihilism doesn’t eliminate distinction or bearing. A static arrangement gives no independent support for T.

*Scope.* Mereological nihilism leaves difference and bearing standing, so it is no counterexample to them. The full theorem that time, space, and substance are necessary still rests on the separate bridges for change, direction, and co-instantiation.

## Possibility requires a determinate way

*[[Possibility requires a determinate way · What “Possible” Means|What “Possible” Means]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]*

1. To be possible is to be a way things could be.
1. Any such way is a total way or part of one, and a total way is determinate ([[3.2 Time, Space, and Substance - All the Way Down#3.2.2 No Bare Possibilities|§3.2.2]]); a determinate way has content rather than being an undifferentiated blank.
1. ∴ Possibility analytically requires the role of difference. Direction and bearer require further premises; they don’t follow from the word *possible* alone.

## Every possibility involves difference

*[[Every possibility involves difference · The Possibility Pole|The Possibility Pole]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]*

1. Every candidate possibility must have determinate content, so every adequate description of a world uses D (determinate difference). The constraint falls on candidate content within the modal structure; it doesn’t yet say that what each world holds locally includes spatiality.
1. If a world is additionally understood as a directed arrangement, O (directed order) is engaged.
1. If its determinate content must be borne or realized rather than merely listed, B (bearing or realization) is engaged.
1. ∴ The full O ∧ D ∧ B conclusion follows only with the directed-arrangement and bearer premises made explicit. Modal vocabulary alone establishes D, not the whole conjunction.

## Contentful necessity requires a contrast-space

*[[Contentful necessity requires a contrast-space · The Necessity Pole|The Necessity Pole]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]*

1. **The symbol □ can be interpreted on a reflexive one-point modal frame.** There’s only one case to check, and it counts itself among the possibilities. In that frame, however, □P and P hold in exactly the same cases: necessity marks no contrast with actuality.
1. **For “necessarily P” to say more than “P,” it must hold P fixed across admissible alternatives.** The contrast need not include a ¬P-world; P may hold throughout. But the range over which P stays fixed must hold more than one case.
1. **Necessity with real content therefore commits whoever uses it to a range of admissible ways to contrast.** The commitment points to a modal range of more than one case, but using the operator doesn’t by itself show that the range really has those ways in it.
1. **Since possible means there is a way, each admissible possibility is a determinate way.** Determinacy supplies D (determinate difference). O (directed order) needs the premise, defended on its own, that the way is directed; B (bearing or realization) needs the separate premise of a bearer or realizer.
1. **∴ The necessity pole also reaches the role of difference, and O ∧ D ∧ B too once the direction and bearer premises are added.** It does not establish □(T ∧ S ∧ Φ), identify order, difference, and bearing with the conditions, or prove that there is more than one admissible way. A separate result ([[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]) proves that neither modal pole is empty.

## Possibility rests on structure

*[[Possibility rests on structure · One Complete Boundary|One Complete Boundary]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]*

1. **Reality’s modal structure has two occupied sides: the possible and the impossible.** However Reality could be, at least one claim is possible and at least one is impossible ([[Possibility and impossibility are never empty]], [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]).
1. **Every claim held to one definite meaning lands on one of those two sides.** Every claim is possible or not, so the two sides leave nothing out, and a fixed meaning keeps the same claim in view throughout ([[2.1 The S5 Bottleneck#2.1.1 Possible or Not|§2.1.1]]; [[2.1 The S5 Bottleneck#2.1.4 Why Real Possibility Can’t Change|§2.1.4]]).
1. **One complete boundary settles which side a claim lands on.** Falling inside Reality’s capacity means it is possible; falling outside means it is impossible. The answer comes from that whole boundary rather than from a local setup, and [[A constraint allows some changes and rules out others|a constraint allows some changes and rules out others]], so the same boundary does both jobs ([[2.1 The S5 Bottleneck#2.1.2 Two Verdicts|§2.1.2]]).
1. **The two opposed answers supply difference (D). The one complete boundary fixes each answer, while one answer needn’t fix the boundary: that one-way fixing supplies directed order (O).** The two terms are the whole boundary and one claim’s answer, so the step needs no gap between ◇P and Reality’s standing capacity for P, which are one fact ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]). The direction is in what fixes what, not in time (*[[To be possible is to be within Reality’s capacity]]*, [[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]).
1. **That settling holds as a real modal fact about Reality’s capacity.** It isn’t a floating label or an answer with no subject. Because any determinate fact must be borne as what obtains, Reality’s complete capacity carries the inclusion or exclusion that fixes each answer, supplying B ([[3.2 Time, Space, and Substance - All the Way Down#3.2.1 Something Is the Case|§3.2.1]]).
1. **∴ The way Reality settles what is possible and impossible carries order, difference, and bearing (O ∧ D ∧ B) for the field as a whole.** The result concerns Reality itself: it requires no thinker, no act of denial, no grounding relation, and no local change.

*Scope.* This establishes order, difference, and bearing in how Reality fixes what is possible and impossible. It does not identify O/D/B with T/S/Φ, put three local occupants in every world, or independently prove □◇C or □(T ∧ S ∧ Φ). Its O-limb is the one-way fixing in the “answers to” of *[[To be possible is to be within Reality’s capacity]]* ([[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]): the whole boundary fixes each answer, and one answer needn’t fix the boundary. That holds whatever explains the boundary. The brute holdout keeps it, since it keeps the “answers to” and denies only a ground (§2.1.3), and so does a view on which the answers make up the boundary, since one answer still needn’t fix the rest.

**Depends on:** [[Reality either has the capacity for something, or it doesn’t]] ([[2.1 The S5 Bottleneck#2.1.1 Possible or Not|§2.1.1]]); [[A constraint allows some changes and rules out others]] ([[2.1 The S5 Bottleneck#2.1.2 Two Verdicts|§2.1.2]]); [[Possibility and impossibility are never empty]] and *[[To be possible is to be within Reality’s capacity]]* ([[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]); that capacity belongs to Reality as a whole and a claim keeps one meaning throughout ([[2.1 The S5 Bottleneck#2.1.4 Why Real Possibility Can’t Change|§2.1.4]]); [[Any fact requires difference and bearing · Something Is the Case|Any fact requires difference and bearing]]

## Consequence carries structure

*[[Consequence carries structure · A Real Constraint|A Real Constraint]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]*

1. **Keep each content fixed and compare what Reality admits.** P entails Q where Q holds in every admissible way in which P holds. This is the necessary consequence expressed by □(P → Q), not a sequence of inscriptions ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]; [[1.2 Modal Status#1.2.2 Necessity|§1.2.2]]).
1. **The comparison is strict where P’s admitted range is properly contained in Q’s.** Necessary implication puts every admissible P-case among the Q-cases; proper containment adds a countercase, Q holding where P fails: □(P → Q) ∧ ◇(Q ∧ ¬P). The second clause shows that the entailment fails in reverse, rather than merely leaving that unproved.
1. **Strict inclusion supplies directed order.** No admitted range is properly contained in itself. If P’s range is properly contained in Q’s and Q’s in U’s, P’s is properly contained in U’s: all its cases are U-cases, while a Q-case outside P is also a U-case outside P. The relation is therefore irreflexive and transitive, a strict order at the level of admissibility. Unlike difference, which holds both ways, inclusion runs one way: P’s range sits inside Q’s, and Q’s doesn’t sit inside P’s. This supplies O without making consequence temporal.
1. **Strictness also supplies determinate difference.** The admitted Q-case lies outside P’s range and so distinguishes their ranges, supplying D. Necessarily equivalent contents are a separate, limiting case: they admit the same range and tie, with no strict comparison between them and no claim that they are identical in every respect.
1. **The order obtains as a fact about Reality’s capacity.** These are real admissions and exclusions, not cases made admissible by our description. Their comparison is a real modal fact, borne as what obtains under *Something Is the Case*, supplying B ([[3.2 Time, Space, and Substance - All the Way Down#3.2.1 Something Is the Case|§3.2.1]]).
1. **The order has an established instance.** A contradiction ⊥ has no admissible case; a logical truth ⊤ holds in every admissible case. Actuality supplies an admissible evaluation, so the first range is properly contained in the second. Equivalently, □(⊥ → ⊤) holds while ◇(⊤ ∧ ¬⊥) supplies the countercase to its reverse. These two limits hold at every real evaluation, because possibility and impossibility are never empty ([[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]; [[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]).
1. **∴ Reality’s modal-consequence structure contains order, difference, and bearing (O ∧ D ∧ B) in its ordering of admissible ranges.** The instance requires neither a terminal state nor alternative complete histories. Every strict comparison exhibits the same order, difference, and bearing, and the admitted and excluded limits ensure that the order has at least one strict comparison.

*Scope.* The witness has an impossible antecedent. Its conclusion concerns the nontrivial order of real admissibility, not production of an outcome by an attainable antecedent. If a strict consequence has a really possible antecedent, it additionally establishes occupied contingency; that stronger witness still needs its own warrant ([[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]]). No ordering of occurrences, traversable interval, material bearer, or T/S/Φ identification is inferred here. The argument relies on the account in Chapters 1 and 2 of what Reality admits and excludes, and on the result that any fact requires difference and bearing.

**Depends on:** the real-modal interpretation and fixed-content account ([[1.2 Modal Status|§1.2]]); [[Actuality]] and the Actuality-Possibility principle ([[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]); [[Possibility and impossibility are never empty]] ([[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]); the semantic definitions of necessity and possibility ([[1.2 Modal Status|§1.2]]); [[Any fact requires difference and bearing · Something Is the Case|Any fact requires difference and bearing]] ([[3.2 Time, Space, and Substance - All the Way Down#3.2.1 Something Is the Case|§3.2.1]]); classical consequence and the strict-inclusion argument stated here.

## Nothing never was and never could be

*[[Nothing never was and never could be · The No-World Reductio|The No-World Reductio]] · [[3.2 Time, Space, and Substance - All the Way Down#3.2.6 Subtract Everything|§3.2.6]]*

1. Define ∅ as Absolute Absence: no time, no place, no thing, no domain, no bearer, no fact-profile, no evaluation structure, and no Reality there to be one way rather than another. It is not an objectless world; it is the withdrawal of worldhood.
1. By [[Possible means there is a way]], ◇P iff there is a determinate way Reality could be such that P. A modal witness is the represented way itself, not the representation used to describe it.
1. Suppose ◇∅. Then there is a determinate way Reality could be in which there is no Reality, no way, and nothing with which worldhood could consist.
1. That supposition cancels its own witness. If anything remains to be the way, to carry truths, or to tell it apart from another, the candidate is a *world*, sparse or even without objects, not ∅. If nothing remains, there is no member of the modal range.
1. An ersatz description or empty formal model doesn’t restore the witness. It is a structured item in Reality whose syntax may *say* “nothing”; its existence and structure belong to the representation, while the represented no-world supplies no way for it to represent. Treating the model’s structure as the content instead changes the target back into a structured empty world.
1. ∴ Absolute Absence falls outside Reality’s range (∅ ∉ Reality’s range) and is therefore impossible (¬◇∅).

*Scope.* The ∅ excluded here is the withdrawal of worldhood. Read as the joint absence of T, S, and Φ as the proof derives them, ∅ is excluded as a direct consequence of the necessity of the three conditions ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]).

This conclusion does **not** arise because the meta-level sentence “∅ obtains at w” becomes a fact *inside* w. That inference would confuse a truth about a representation with content represented as internal to the world. Nor does it exclude objectless, abstracta-only, empty-domain, or changeless worlds merely by name; any such candidate is not ∅ if it retains worldhood. A changeless world is excluded on other grounds ([[2.4 What Change Needs#2.4.10 The Frozen-World Test|§2.4.10]]).

Finally, the impossibility of Absolute Absence (¬◇∅) alone doesn’t establish the necessity of time, space, and substance (□(T ∧ S ∧ Φ)). The full conjunction of the three conditions remains the Chapter 2 theorem. From the theorem that each condition brings the other two comes only a further claim about one concrete change-realizer, indexed to the premise that formal descriptions depend on operative work; that theorem cannot be used to lift the Absolute Absence result into structure-wide necessity.

## Denial instantiates structure

*[[Denial instantiates structure · Denial Incurs Structure|Denial Incurs Structure]] · [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.1 Saying No Takes Structure|§3.3.1]]*

1. Denying that time, space, and substance are necessary (□(T ∧ S ∧ Φ)) is a propositional act.
1. The denial comes after a state in which it had yet to be made (O). That earlier state is the predecessor premise from [[2.2 Cartesian Certainty|§2.2]]. The act singles out the claim it denies (D), and a thinker or an utterance bears the denial (B).
1. Any such denial instantiates order, difference, and bearing in the act of denying: ordered enactment (O), distinction (D), and bearing (B).
1. This holds in every world where a denial is so much as formulated (no principle of sufficient reason assumed).
1. A world with no denier is untouched by the performative argument. Its silence doesn’t show that it lacks any condition, and the mere absence of a denial doesn’t make a world with no denier into ∅.
1. ∴ The line establishes O, D, and B wherever someone performs a denial or an inference. It doesn’t establish time, space, and substance as the proof derives them: Chapter 2 supplies those ([[2.4 What Change Needs|§2.4]]), and [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.7 Not Every Route Proves All Three|§3.3.7]] maps how unevenly the routes recover them. Cross-world necessity isn’t the act’s to supply: it is the Chapter 2 result (*[[Possibility and impossibility never vary]]*, [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]], with the result that change requires time, space, and substance, [[2.4 What Change Needs|§2.4]]). The reverse-lift analysis ([[3.6 What the Convergence Shows#3.6.4 No Shortcut Around S5|§3.6.4]]) records how far that result reaches into worlds with no denier, without re-deriving it.

## Time, space, and substance are necessary

*[[Time, space, and substance are necessary · From Reflection|From Reflection]] · [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.1 Saying No Takes Structure|§3.3.1]]*

1. **Whatever is possible, its possibility is necessary; whatever is impossible, its impossibility is necessary.** This holds for every fixed P, qualitative or singular. ◇P → □◇P (*[[Possibility and impossibility never vary]]*, [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]])
2. **Change is actual, therefore possible.** Doubting change itself enacts a transition from not entertaining that doubt to entertaining it, given that the doubting had an actual predecessor (*Predecessor*). C; therefore ◇C (*[[Change is really possible]]*, [[2.2 Cartesian Certainty|§2.2]])
3. **Therefore, the possibility of change is necessary.** □◇C (*[[Change is necessarily possible]]*, from 1 and 2, [[2.3 Necessary Possibility of Change|§2.3]])
4. **Without time, space, or substance, there is no possibility of change.** □(◇C → (T ∧ S ∧ Φ)) (*[[Change requires time, space, and substance]]*: [[Time is ordered succession]]; [[Space is relational distinctness]], with *[[Attention crosses a real separation]]*; [[Substance is cross-interval persistence]]; and [[Capacity is the structure that allows a change]], [[2.4 What Change Needs|§2.4]])
5. **∴ Time, space, and substance are necessary.** □(T ∧ S ∧ Φ) (from 3 and 4: what a necessary truth necessarily brings is necessary too)

## Negation supplies no structureless alternative

*[[Negation supplies no structureless alternative · The Negation Trap|The Negation Trap]] · [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.2 The Negation Trap|§3.3.2]]*

1. Negating T, S, and Φ one after another takes successive operations. Negating their conjunction, ¬(T ∧ S ∧ Φ), denies at least one condition, not necessarily all three. Absolute structural absence is the separate target of the backstop, [[3.2 Time, Space, and Substance - All the Way Down#3.2.6 Subtract Everything|§3.2.6]].
1. Successive operations instantiate O (one negation follows another).
1. Distinguishing what is negated from what remains instantiates D.
1. Sustaining the negating act across the sequence instantiates B.
1. The series never ends at anything beyond structure; pressed toward total absence, it aims only at ∅.
1. Absolute Absence (∅) is incoherent.
1. ∴ No act of negating structure supplies an alternative beyond it.

*Scope.* The closure rests on the act of representing. Negating the conditions enacts order, difference, and bearing (O, D, and B) wherever the negating happens; that alone doesn’t prove every possible world has them.

## Fictionalism is no way out

*[[Fictionalism is no way out · The Fictionalist Test|The Fictionalist Test]] · [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.3 Against Fictionalism|§3.3.3]]*

1. Modal fictionalism treats the claim that time, space, and substance are necessary (□(T ∧ S ∧ Φ)) as internal to the possible-worlds fiction.
1. Formulating that position is an actual change: the thinker, or the process that produces the text, passes from not having formulated it to having done so, while keeping hold of its content and telling it apart.
1. Every actual change requires temporality, spatiality, and substantiality (*[[Change requires time, space, and substance]]*, [[2.4 What Change Needs|§2.4]]; *[[Concrete work incurs the conditions]]*, [[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]).
1. Wherever modal fictionalism is formulated, the formulation instantiates T, S, and Φ. Fictionalism supplies no escape from the conditions through the act of representing.
1. The conditions of the formulation do not by themselves become conditions of the represented object. A fiction may represent impossible or inconsistent contents.
1. ∴ The escape through the act of representing is closed, since [[Change requires time, space, and substance|change requires time, space, and substance]]; an alleged countermodel about the thing itself must independently supply a possible way Reality could be. A representation of ∅ cannot do so, because the structured representation is not the represented no-world (*No-World Reductio*, [[3.2 Time, Space, and Substance - All the Way Down#3.2.6 Subtract Everything|§3.2.6]]).

*Scope.* T, S, and Φ follow here only because formulating the position is actual change and every actual change requires T, S, and Φ, not because order, difference, and bearing have been silently retyped. The conclusion governs the formulation, not everything a fiction can represent.

## Conceiving ∅ instantiates structure

*[[Conceiving ∅ instantiates structure · The Conceivability Trap|The Conceivability Trap]] · [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.4 The Conceivability Trap|§3.3.4]]*

1. Any attempt to conceive ∅ instantiates O (succession in the attempt), D (distinction of what is thought from the thinking of it), and B (a bearer for the act) in the act of conceiving.
1. No act of conceiving ∅ itself exemplifies absolute structural absence: every such act instantiates order, difference, and bearing.
1. The standard objection is that conditions of the *act* need not be conditions of the *object*: the back of the moon exists unperceived. That objection defeats any inference from structured conceiving straight to a structured object. The question about the thing itself must therefore be tested independently: could ∅ be a way Reality is? The No-World Reductio ([[3.2 Time, Space, and Substance - All the Way Down#3.2.6 Subtract Everything|§3.2.6]]) answers no, not because the sentence “∅ obtains” becomes a fact inside ∅, but because ∅ is stipulated to remove Reality, the way, and worldhood rather than to describe an empty world. An external representation remains a representation in Reality, not the represented no-world.
1. ∴ The failure of a representation, as an act, is diagnostic only. The conclusion about the thing itself rests on the no-world criterion ([[3.2 Time, Space, and Substance - All the Way Down#3.2.1 Something Is the Case|§3.2.1]], [[3.2 Time, Space, and Substance - All the Way Down#3.2.6 Subtract Everything|§3.2.6]]), which is shared in substance with [[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]].

*Scope.* The account of what *possible* means ([[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]) adds that any candidate possibility must at least have definite content, and so difference. Direction and a bearer need their own stated premises. The conceivability argument therefore backs up order, difference, and bearing. In [[10.1.3 The Transcendental Argument for God|§10.1.3]], the impossibility of ∅ is used, in “[[The ground fails its own preconditions · The Transcendental Inversion|The ground fails its own preconditions]],” to test a proposed ground of intelligibility.

## Substantial impossibilities remain articulated

*[[Substantial impossibilities remain articulated · The Impossibility Test|The Impossibility Test]] · [[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.5 The Impossibility Escape|§3.3.5]]*

1. Some substantial impossibilities are paradigm cases: the stone too heavy to be lifted, the immovable meeting the irresistible, incompatible complete bodily states at one place and time.
1. Each requires determinate relata and relational profiles: a bearer related to a lifting power, opposed directed powers borne by distinct relata, or incompatible complete bodily states assigned one place and time.
1. Where a case includes an attempted act, collision, or transition, it also requires ordered change; co-location by itself doesn’t.
1. The cases therefore supply no unstructured outside. Each is still spelled out through some of the roles that Chapter 2 identifies as realized by time, space, or substance.
1. The lift from “operative in this case” to “necessary” isn’t made here. The canonical □(T ∧ S ∧ Φ) remains the Chapter 2 result; the ∅-criterion ([[3.2 Time, Space, and Substance - All the Way Down|§3.2]]) and the conceivability diagnosis ([[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.4 The Conceivability Trap|§3.3.4]]) don’t independently derive it.
1. ∴ These substantial impossibilities supply no unstructured outside: each is specified through determinate relata and relational profiles, with ordered change wherever it involves an attempt, collision, or transition. They show it case by case, without the Chapter 2 theorem. They give no route to T ∧ S ∧ Φ that holds apart from the cases, and they don’t extend the theorem’s proof.

## No Second Modal Domain

*[[No Second Modal Domain · No Outside|No Outside]] · [[3.4 Reality Is Nature - Nothing Left Over#3.4.1 No Outside|§3.4.1]]*

1. Reality has no beyond: nothing real lies outside it ([[1.1 Reality|§1.1]]).
1. **Every real possibility is settled inside one modal structure, and that structure is Nature**, constituted by T, S, and Φ. This doesn’t say every world locally contains three corresponding occupants ([[2.8 Reality–Nature Identity|§2.8]]).
1. **Suppose Reality had something left over**: some real content in a second modal domain, outside that structure.
1. **That leftover would still need a determinate way to be, which puts it back inside the one modal structure.** If it has no such way, it supplies no real remainder.
1. **∴ Nothing is left over.** No second modal domain remains: every real content falls within Nature’s modal structure. With the identity results ([[2.8 Reality–Nature Identity|§2.8]]), Reality is identical to Nature, taken as field and as totality (R = N).

**Depends on:** [[Reality is Nature]] ([[2.8 Reality–Nature Identity|§2.8]])

## Role satisfaction is not yet identity

*[[Role satisfaction is not yet identity · The Job and Its Holder|The Job and Its Holder]] · [[3.4 Reality Is Nature - Nothing Left Over#3.4.2 Role Is Not Yet Identity|§3.4.2]]*

1. “Reality” functions as a definite structural description: the whole that anything is part of ([[1.1 Reality|§1.1]]).
1. **“Nature” here names that same totality by its positive structure**, as constituted by T, S, and Φ. It doesn’t name the abstract role-list alone ([[1.4 Three Conditions|§1.4]]).
1. **Reality keeps that structure under every modal evaluation** ([[2.5 Triconditional Necessity|§2.5]]).
1. **Necessarily filling a role isn’t yet being identical with it.** The role-term, the role-list, and the bearer may still fail to refer to the same thing.
1. Maximality fixes the totality that “Reality” names. Every real thing belongs to it.
1. The argument in [[2.8 Reality–Nature Identity|§2.8]] shows why that totality is Nature. Concrete things are determinate ways the three conditions operate. Abstract things are abstractions of those operations or of what Nature makes possible, insofar as they are real. The individuation argument rules out a further concrete item with no structural difference to distinguish it ([[3.4 Reality Is Nature - Nothing Left Over#3.4.1 No Outside|§3.4.1]], [[3.4 Reality Is Nature - Nothing Left Over#3.4.3 No Residue|§3.4.3]]). With those routes closed, “Reality” and “Nature” refer to the same totality.
1. **∴ The identity of Reality and Nature (R = N) rests on the field theorem with maximality and no-surplus**, not on role semantics or Chapter 3’s order, difference, and bearing alone.

**Depends on:** [[Reality is Nature]] ([[2.8 Reality–Nature Identity|§2.8]]); [[What tells things apart is structure]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]])

## No-Individuating-Surplus Criterion

*[[No-Individuating-Surplus Criterion · The Residue Dilemma|The Residue Dilemma]] · [[3.4 Reality Is Nature - Nothing Left Over#3.4.3 No Residue|§3.4.3]]*

1. If Reality held anything left over beyond Nature, that remainder would have to be something real that neither breaks down into nor depends on time, space, and substance (T, S, and Φ).
1. Either that remainder makes a difference to what is the case, or it doesn’t.
1. If it makes a difference, that difference is determinate and is borne or realized. Where it involves change, grounds change (G-Order, [[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]), or runs one way rather than both, it also has direction. The remainder therefore carries distinction and bearing, with order wherever that direction holds ([[1.1 Reality#1.1.3 Reality Holds Everything Together|§1.1.3]], [[1.5 Being#1.5.7 Concrete and Abstract|§1.5.7]]). Moving from those roles to time, space, and substance as the proof derives them takes the role-to-type bridges and direct work on each candidate.
1. If it makes no difference, it adds nothing to tell the two apart. No difference means none in truth, in what can be, in relations, in grounding, in causation, in explanation, or in what things consist in. The single claim that it exists is set aside, because the account of existence in [[1.5 Being|§1.5]] doesn’t count it as a further fact. “Reality plus X” and “Reality without X” are then one profile under two descriptions, not two realities; X isn’t a further real thing.
1. ∴ The no-difference branch rules out a completely idle addition. The difference-making branch shows the rival already carries structure, though it doesn’t by itself place every transcendent candidate, or one carrying only order, difference, and bearing, inside Nature.

*Scope.* The dilemma supplies the no-residue piece, not the full R = N conclusion on its own. Chapter 2’s structure identity establishes that conclusion; examining each candidate directly decides whether a proposed remainder belongs inside Nature, stays an open structured rival, or fails to specify anything real.

**Depends on:** [[Reality]] ([[1.1 Reality|§1.1]]); the account of existence in [[1.5 Being|§1.5]], for setting aside the bare existential truth; the application conditions of the operators in [[1.5 Being#1.5.7 Concrete and Abstract|§1.5.7]]

## No Contentless Outside Ground

*[[No Contentless Outside Ground · The Grounding Trilemma|The Grounding Trilemma]] · [[3.4 Reality Is Nature - Nothing Left Over#3.4.4 No Ground from Outside|§3.4.4]]*

1. Let g be a proposed ground additional to Nature. Relative to Nature, g must either (i) ground Nature, (ii) be grounded by Nature without grounding it in turn, or (iii) stand in no grounding relation to Nature. A grounding relation between g and Nature either holds in some direction or fails to obtain, so the three positions exhaust the field; if mutual grounding is allowed, it falls under (i).
1. If g grounds Nature, alone or mutually, the grounding relation must distinguish g from what it grounds and obtain as a real dependence rather than a verbal pairing: as difference and bearing of some kind, D and B. Where the grounding is also asymmetric, as [[1.5 Being#1.5.4 Ground and Dependence|§1.5.4]] holds and the G-Order premise argues ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]), it is directed from ground to grounded: O. Whether g instantiates T, S, and Φ is a separate question about the move from those roles to the specific conditions ([[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.6 What Lies Behind Experience?|§3.3.6]]).
1. If g is grounded by Nature without grounding it in turn, g is derivative within the dependence order Nature constitutes. It may be a real configuration, but it isn’t an additional ground of Reality over and above Nature.
1. If g stands in no grounding relation to Nature, it doesn’t ground Nature. It may remain an idle posit, but it cannot fill the role under dispute.
1. Therefore no additional candidate occupies the ground-of-Nature position from a contentless outside. Every candidate either takes on difference and bearing in the grounding relation (and directed order, where the grounding runs one way), is derived within the modal structure, or does no grounding work. The role-to-type dispute remains: whether the first horn instantiates the three conditions as the proof derives them.
1. ∴ No candidate supplements Nature in the specific role of grounding Nature from a contentless outside.

*Scope.* The result doesn’t need asymmetry: difference and bearing already rule out a contentless outside. The first horn leaves the role-to-type dispute to [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]] (No unconditioned ground); the third leaves idle surplus to [[2.8 Reality–Nature Identity|§2.8]] (Nothing differs by nothing). The full R = N theorem is inherited from Chapter 2, with the residue argument summarized at [[3.4 Reality Is Nature - Nothing Left Over#3.4.3 No Residue|No Residue (§3.4.3)]].

**Depends on:** [[1.5 Being#1.5.4 Ground and Dependence|Grounding (§1.5.4)]]; [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]])

## Every real transformation has order, difference, and bearing

*[[Every real transformation has order, difference, and bearing · What Every Realization Keeps|What Every Realization Keeps]] · [[3.5 What Math and Physics Confirm|§3.5]]*

1. A non-trivial transformation profile $M_{\Delta}$ contains directed indices and at least two non-identical states: $i_0<i_1$ and $\gamma(i_0)\neq\gamma(i_1)$. Read the two positions in order. The state at the second differs from the state at the first.
1. Every admissible realization of $M_{\Delta}$ therefore preserves directed order and determinate difference: O and D as order and difference of some kind.
1. No really possible realization of $M_{\Delta}$ lacks that order and difference, since anything without them wouldn’t realize it.
1. A *real* realization is something in which the indexed difference obtains. In a real realization it therefore supplies bearing, B; the abstract profile alone does not.
1. ∴ Every really possible real realization of a non-trivial transformation profile instantiates order, difference, and bearing (O ∧ D ∧ B):

$$
\Box\forall x\bigl(\operatorname{Realizes}(x,M_{\Delta})\rightarrow(O(x)\land D(x)\land B(x))\bigr).
$$

## Modal availability cannot be tuned

*[[Modal availability cannot be tuned · Selection Presupposes Availability|Selection Presupposes Availability]] · [[3.5 What Math and Physics Confirm|§3.5]]*

1. Selection among alternatives requires that they already be possible. An act of selection may make one of them actual, but it can’t first make it available to select.
1. If a real realization of a physical profile *M* is actual, that realization is possible: $\exists x\,\operatorname{Realizes}(x,M)\rightarrow\Diamond\exists x\,\operatorname{Realizes}(x,M)$.
1. If a real *M*-realization is possible, that availability is fixed throughout Reality’s modal range, since possibility and impossibility never vary: $\Diamond\exists x\,\operatorname{Realizes}(x,M)\rightarrow\Box\Diamond\exists x\,\operatorname{Realizes}(x,M)$.
1. ∴ Every actual physical profile is necessarily available: $\exists x\,\operatorname{Realizes}(x,M)\rightarrow\Box\Diamond\exists x\,\operatorname{Realizes}(x,M)$.

*Scope.* A selector may still explain why one already available profile is actual rather than another. It cannot, as selector, explain the availability of the alternatives among which it selects.

## No Independent Reverse Lift

*[[No Independent Reverse Lift · The Reverse-Lift Diagnostic|The Reverse-Lift Diagnostic]] · [[3.6 What the Convergence Shows#3.6.4 No Shortcut Around S5|§3.6.4]]*

1. **Chapter 3’s own routes support order, difference, and bearing, but not all to the same reach.** Stage 2’s tests support O, D, and B in overlapping ways. A result about the whole range of possibilities is one thing. A result about every case in that range is another. Grant for the diagnostic that order, difference, and bearing (O ∧ D ∧ B) have all been secured.
1. **Fully typed, the conditions entail that change is possible**: (T ∧ S ∧ Φ) → ◇C ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]], by its crossability argument), with the frozen-world case tested in [[2.4 What Change Needs#2.4.10 The Frozen-World Test|§2.4.10]].
1. **If Chapter 3 independently delivered time, space, and substance (T, S, and Φ) in full under every evaluation, the necessary possibility of change (□◇C) would follow** by universal modus ponens. That would be the Reverse Lift.
1. **It doesn’t. O, D, and B aren’t the conditions under different letters.** Stage 2’s tests reach the conjunction only for the modal structure ([[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]), not as the conditions realized in every world.
1. **And if Chapter 2’s identification closed the gap, it would borrow the very result being re-derived.** To turn O, D, and B into time, space, and substance as the proof derives them, the argument would have to import Chapter 2’s bilateral identification. With it would come the result that change requires time, space, and substance, which rests on S5 ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]), and S5 is what the Reverse Lift was meant to do without. The derivation would be circular.
1. **∴ The Reverse Lift corroborates the necessary possibility of change (□◇C) only conditionally; it doesn’t independently establish it.** The inference is valid; the condition in its third step goes unmet. If a reader independently grants T, S, and Φ as the proof derives them under every evaluation, that reader gets □◇C, by the crossability argument that time, space, and substance make change possible. Chapter 3 doesn’t supply that grant, so it isn’t a new S5-free proof of □◇C.

# Chapter 4 · Nature Alone

## No Entry from Absence

*[[No Entry from Absence · The Three Changes|The Three Changes]] · [[4.5 Binding of the Conditions#4.5.5 Conclusions|§4.5.5]]*

1. **Each condition shows in its own kind of change.** Succession is one state coming after another (T); displacement is a change of position (S); exchange is an earlier state giving way to a later one, borne across by what persists (Φ) ([[2.4 What Change Needs#2.4.1 One Thing After Another Needs Time|§2.4.1]]; the movement route, [[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]; [[2.4 What Change Needs#2.4.3 Something Has to Carry It|§2.4.3]]).
1. **Each kind of change has its condition at both ends.** A succession runs from an earlier state to a later one; a displacement runs from one position to another across the interval between them; an exchange is borne by something present at the earlier end and the later.
1. **A condition’s absence isn’t a term of its kind of change.** The absence of temporality isn’t an earlier state, the absence of places isn’t a position, and the absence of bearers isn’t a bearer, so there is nothing for the change to set out from.
1. **Nothing passes into temporality, moves into spatiality, or is carried into substantiality by the three changes themselves.**
1. **Any other transition into a condition, a coming-to-be or an entry, still requires a when, a where, and a what** (*[[Change requires time, space, and substance]]*, [[2.4 What Change Needs|§2.4]]). Coming-to-be is a change but not a motion (Aristotle, *Physics* V.1; *[[No condition can begin from its own absence]]*, [[2.4 What Change Needs#2.4.4 Nothing Starts from Nothing|§2.4.4]]), so it falls to the premise: its own when, where, or what would already be the condition it claims to reach.
1. **∴ No condition can be entered from its own absence.** If something comes to be dated, located, or borne, it does so within the conditions, not from their absence.

*Scope.* A result about the conditions, not a route to their necessity: □(T ∧ S ∧ Φ) is earned in Chapter 2 and doesn’t depend on it. A transition cannot start from the absence of the condition that makes it possible: succession needs time, displacement needs space, and exchange needs a bearer ([[2.4 What Change Needs#2.4.4 Nothing Starts from Nothing|§2.4.4]]; [[10.1.5 Cosmological Arguments|§10.1.5]]). The movement route starts with actual movement between positions within space; it does not require an entry into spatiality from its absence.

The result closes onsets and entries. Taken alone, it doesn’t exclude a first moment. A first moment is excluded on another ground: every moment holds a change from a before, so a first moment would hold a change with nothing it changed from, or hold nothing and be no moment at all ([[4.2 Time#4.2.2 Requirements|§4.2.2]]; [[4.6 Singularity|§4.6]]). Nor does it reach a ground that never enters the conditions. Such a ground still carries order, difference, and bearing: it is prior to what depends on it, differs from it, and bears that dependence. Doing no concrete work, it is Nature’s own structure or modal standing, or it depends on what it was meant to ground ([[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.6 What Lies Behind Experience?|§3.3.6]]; [[No unconditioned ground]], [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]). Nor does it reach creation *ex nihilo* read as grounding without pre-existing material rather than as a transition ([[4.4 Substance#4.4.5 Conclusions|§4.4.5]]).

## The First-State Dilemma

*[[The First-State Dilemma|Disjunction]] · [[4.6 Singularity|§4.6]]*

Is a first state of physical history contingent or necessary? Under the adopted physical reading of the modal principle of sufficient reason (every contingent fact about Nature has an explanation within Nature, with productive asymmetry realized as objective succession, [[8.2 Contingency, Necessity, and Nothingness#8.2.1 The Principle of Sufficient Reason|§8.2.1]]), each horn closes:

- **Contingent with a producer:** Requires an earlier physical configuration, so the state wasn’t first. Rejecting the realization clause doesn’t rescue a producer: producing a configuration is concrete work ([[2.4 What Change Needs|§2.4]]) and itself a change ([[2.4 What Change Needs#2.4.4 Nothing Starts from Nothing|§2.4.4]]), placing the act and its product in one succession.
- **Necessary:** One particular concrete arrangement must obtain under every evaluation. Necessarily occupying *some* configuration doesn’t make any particular arrangement necessary, and any beginning that could have been otherwise falls on the contingent horn.
- **Contingent with no producer:** Whether held brute or weighted by a quantum-cosmological initial measure, the state sits inside Nature ([[2.8 Reality–Nature Identity|§2.8]]). A measure weights possibilities without selecting among them ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]]), a sufficient necessary ground would make the state necessary ([[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]]), and no prior setup exists to bear a real chance. That leaves an unexplained contrast forbidden by Modal PSR ([[8.2 Contingency, Necessity, and Nothingness#8.2.1 The Principle of Sufficient Reason|§8.2.1]]).

Under the realization premise, a first state survives only as a necessary concrete configuration, which no position engaged here supplies; rejecting that premise yields only an unproduced brute contrast, still supporting no origin from non-time or creator. Independently, because time has no first moment ([[4.2 Time#4.2.2 Requirements|§4.2.2]]) and moments differ only by what fills them ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]), earlier states precede any alleged first state. This settles whether history has a first state, not past duration or cyclicity.

**Dependency routes:** no first moment ([[4.2 Time#4.2.2 Requirements|§4.2.2]]) and moments differ only by what fills them ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]); by a second route, on the premise [[Every contingent fact is explained within Nature]] ([[4.6 Singularity|§4.6]]), contingent horn: [[Reality is Nature]] ([[2.8 Reality–Nature Identity|§2.8]]), [[Necessity permits contingency]] ([[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]]), [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]]), and [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]); producer case: [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); necessary horn: [[Nature is necessary]] ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]])

## The Last-State Dilemma

*[[The Last-State Dilemma|Disjunction]] · [[4.6 Singularity|§4.6]]*

Is there a last state of physical history, a configuration F after which no state follows? If there is, what explains that nothing follows F?

This assumes the premise *[[The First-State Dilemma]]* assumes: contingent facts about Nature have explanations within Nature.

- **If F’s own configuration explains it,** then F is sufficient for there being no later state ([[Metaphysically sufficient conditions bind necessarily]], [[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]]). The framework supplies no such sufficiency for free: the theorem fixes the conditional, and the burden of showing a configuration sufficient falls on whoever identifies it ([[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]]). No physical theory engaged here supplies a state whose own structure forbids any successor, and the heat-death regime is described as micro-differentiated, not as such a state.
- **If nothing explains it,** then the absence of any state after F is a contingent fact about Nature with no explanation within Nature, which the premise excludes. Nor is it a chance outcome: a setup’s outcomes are states, and *nothing follows* reports no state.

Given the premise, a last moment survives only as a configuration whose own structure forbids any successor, and no position engaged here supplies one. If a reader rejects the premise, that reader keeps a last moment only by leaving that fact unexplained, which rejects the principle of sufficient reason defended in [[8.2 Contingency, Necessity, and Nothingness#8.2.1 The Principle of Sufficient Reason|§8.2.1]]. The same result is earned without the premise. Time has no last moment ([[4.2 Time#4.2.2 Requirements|§4.2.2]]), so later moments follow F; [[Moments differ only by what fills them|moments differ only by what fills them]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]), so a later moment holds a state that differs from F. This settles whether physical history has a last state, not how far it extends or what continues in it.

**Depends on:** no last moment ([[4.2 Time#4.2.2 Requirements|§4.2.2]]) and [[Moments differ only by what fills them]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]); by a second route, [[Every contingent fact is explained within Nature]] ([[4.6 Singularity|§4.6]]) and [[Metaphysically sufficient conditions bind necessarily]] ([[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]])

## The Gradient Exhaustion Fork

*[[The Gradient Exhaustion Fork|Disjunction]] · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

An endless history of productive macroscopic change must do at least one of three things:

- **Traverse an unbounded effective range of usable gradients.** No fixed limit bounds the range of differences that can drive change.
- **Realize infinitely many physically distinguishable productive conditions within a bounded asymptotic range.** The range has a limit, but the system can approach it through endlessly many distinguishable states.
- **Occupy some bounded productive macrocondition again or continuously while usable gradients are internally maintained or renewed.** The same large-scale condition returns or persists. That counts as functional phase recurrence whether renewal follows depletion or maintenance prevents depletion.

The fork establishes no ordered cycle by itself.

## The Far-Future Partition

*[[The Far-Future Partition|Disjunction]] · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

What can cosmic history do after any present state?

- **End in a last state,** compressed or not. Excluded by actual continuation, earned from passage ([[4.2 Time#4.2.2 Requirements|§4.2.2]]) and, for a compressed terminus read as lasting, by [[No stable zero-extension|No Stable Zero-Extension]].
- **Run on through a changeless stretch without end.** Excluded by [[No changeless duration|No Changeless Duration]], within the framework.
- **Continue through an everlasting but nonproductive equilibrium tail.** Compatible with bare continuation; excluded because [[Productive change always comes again|productive change always comes again]], as the bounce-recurrence route derives.
- **Continue productively through an unbounded effective gradient range or infinitely fine productive novelty.** Compatible with eternality; excluded because [[Without renewal, productive change runs out|without renewal, productive change runs out]], and by the turnaround: the present expansion turns around as the earlier ones did ([[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]).
- **Maintain or renew usable gradients without totality-scale contraction to the common compression boundary.** Compatible with the theorem that [[The same kind of phase recurs, not the same contents|the same kind of phase recurs, not the same contents]]; excluded because [[Every squeeze packs everything to the same limit|every squeeze packs everything to the same limit]], and by the turnaround and the return to the bound ([[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]).
- **Remain expansion-dominant without end while productive change continues.** Compatible with invariant laws and gravity’s local operation; excluded because [[Every expansion slows to a turn in finite time|every expansion slows to a turn in finite time]], and by the turnaround: the present expansion turns around as the earlier ones did ([[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]).
- **Enter an ordered gradient-restoring phase-cycle without returning through a low-entropy bounce.** Excluded where the whole arrives at the bound: each such arrival is the same kind as the most recent one, and that one was a low-entropy bounce ([[Every squeeze ends in the same packed state]]).
- **Continue while low-entropy bounces recur without end, but only as fluctuation.** It faces the Boltzmann-brain problem <sup>[[Bibliography#^ref-albrechtSorbo2004|15]],[[Bibliography#^ref-carroll2017|16]]</sup>: where most observers with records like ours are fluctuations, the records the theory was built on can’t be trusted, so the theory can’t be both true and believed for good reason. That counts against believing this branch; it doesn’t exclude it.
- **Continue while low-entropy bounces recur without end, delivered in order by the dynamics.** No further epistemic problem in this partition; every bounce is [[Every squeeze ends in the same packed state|the same kind of packed state]] as the most recent one, so each delivers the low-entropy start the most recent one did.

## The Far-Past Partition

*[[The Far-Past Partition|Disjunction]] · [[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]*

What can cosmic history have been before any present state?

- **A first state:** Excluded, since time has no first moment ([[4.2 Time#4.2.2 Requirements|§4.2.2]]) and moments differ only by what fills them ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]). *[[The First-State Dilemma]]*, the second route, leaves only a necessary concrete configuration.
- **Past-unbounded expansion:** Excluded by *[[No past-eternal phase|No Past-Eternal Phase]]*, and past-geodesically incomplete wherever the average rate stays positive <sup>[[Bibliography#^ref-bordeGuthVilenkin2003|17]]</sup>; the earlier physical side comes from time having no first moment ([[4.2 Time#4.2.2 Requirements|§4.2.2]]) and *[[The First-State Dilemma]]*.
- **Past-eternal productive convergence:** Excluded, since [[The past runs through the same three phases|the past runs through the same three phases]]: without renewal, productive change runs out in both temporal directions.
- **Asymptotic static past:** The Einstein static universe is classically unstable to uniform perturbations. For a perfect fluid, small inhomogeneous vector and tensor perturbations are neutrally stable. Adiabatic scalar density perturbations are neutrally stable only where the sound speed satisfies $c_s^2>1/5$ in units with $c=1$ <sup>[[Bibliography#^ref-eddington1930|18]],[[Bibliography#^ref-barrowEllisMaartensTsagas2003|19]]</sup>. Quantum collapse is contested <sup>[[Bibliography#^ref-mithaniVilenkin2012|20]]</sup>. An exactly static geometry falls under the steady-regime case. An expansion approaching a static limit without reaching it falls under the expansion case of *[[No past-eternal phase|No Past-Eternal Phase]]*.
- **Non-classical geometric regime:** Still incurs time, space, and substance wherever it does concrete work ([[2.4 What Change Needs|§2.4]]), with any earlier side governed by no first moment and *[[The First-State Dilemma]]*.
- **Firstless alternation of convergence and expansion:** The cycle itself. Its entropy count and its stability across cycles are earned at the bound ([[4.6 Singularity#4.6.3 Predictions|§4.6.3]]), and cycles of one type carry no net phase growth, so the past-incompleteness of growing cycles doesn’t reach it ([[4.6 Singularity#4.6.1 The Debate|§4.6.1]], <sup>[[Bibliography#^ref-mithaniVilenkin2012|20]]</sup>).

Past-eternal convergence or an autonomous fourth phase reopens if someone denies that productive change runs out without renewal in both temporal directions, that the convergence is productive, or that [[Every state of the whole is expanding, contracting, or bouncing|every state of the whole is expanding, contracting, or bouncing]]. Recurrence holds from the earlier expansion onward (*[[The past runs through the same three phases]]*), and past-unboundedly where the phases also have their defining predecessors (*[[The three phases close into a loop]]*). Traversal objections to a firstless past are met in [[10.1.5 Cosmological Arguments|§10.1.5]].

**Dependency routes:** no first moment, giving every phase an earlier side: [[4.2 Time#4.2.2 Requirements|§4.2.2]]; no first state: the same, with [[Moments differ only by what fills them]] ([[2.4 What Change Needs#2.4.9 All Three Are Enough|§2.4.9]]), and by a second route [[The First-State Dilemma]] ([[4.6 Singularity|§4.6]]); past-unbounded expansion and the static past: [[No past-eternal phase|No Past-Eternal Phase]] ([[4.6 Singularity#4.6.5 Conclusions|§4.6.5]]); non-classical regime: [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); incompleteness of a positive-average-expansion description: Borde–Guth–Vilenkin <sup>[[Bibliography#^ref-bordeGuthVilenkin2003|17]]</sup>; end of past convergence: [[The past runs through the same three phases]] ([[4.6 Singularity#4.6.5 Conclusions|§4.6.5]])

# Chapter 5 · Expanding the Field

## Only a self-producing system has a stake

*[[Only a self-producing system has a stake · Whose Standard|Whose Standard]] · [[5.1 Consciousness|§5.1]]*

1. **A system registers a condition as better or worse only against a standard.** Without one there is difference but no bearing.
1. **The standard is the system’s own, or a builder, a user, or an observer gave it.**
1. **A given standard says how well the mechanism performs the task set for it.** Oil reduces wear on the bearing whether anyone cares about the machine or not. By specifying when the pump should run, the builder has supplied a criterion for judging its performance. Meeting that criterion alone leaves open whether the machine has a stake of its own.
1. **A standard is a system’s own only where the system exists by meeting it.** Its activity produces the organization that carries the activity on, and the organization ends when it loses the capacity to sustain or resume the activity that keeps it going.
1. **A system of that kind is a living closure** ([[4.8 Life|§4.8]]).
1. **∴ Only a living closure registers anything as better or worse for itself.**

*Scope.* Premise 4 is defended, not derived. A functionalist may hold that a standard belongs to a system through its causal role alone, but a causal role counts as succeeding or failing only against an outcome someone specifies, so that standard is a given one (premise 3). Origin isn’t the test: selection gave the organism its standards as surely as a builder gives a machine its goals. The organism’s standards track the conditions of its own continued production, which accounts for the link between valence and fitness. A necessary condition is all that follows. Nothing follows about whether every living closure registers its condition, or whether registration is felt. If a built system came to exist by its own activity, it would meet the condition whatever its material.

**Depends on:** [[Life]] ([[4.8 Life|§4.8]]) and [[Life regulates toward its own continuation]] ([[5.1 Consciousness|§5.1]])

## A claim against harm recognizes that similar harm to others gives reasons

*[[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|The Claim Turned Back]] · [[5.14 Morality#5.14.3 Predictions|§5.14.3]]*

1. **A claims that B ought not to do X to A, on the ground that X would harm A in some respect F**: an aversion, a loss of possibility, a damaged stake.
1. **The claim asks B to count F-in-A as a reason for B.** Otherwise it is not a claim on B but a report, a threat, or an appeal to a concern B already has.
1. **A has recognized that F in one subject gives reasons to another.**
1. **Suppose A refuses to count F-in-B, relevantly similar, as a reason for A.** A can cite only a difference in who bears F. If it is which of them is A, that is first-person location, which gives A access to a reason, not a different ground. If it is A’s rank, kind, or people, that says whose F it is, not what F does.
1. **∴ Unless A can name a relevant difference in F, A’s own claim commits A to giving B’s F the consideration A asks for A’s.** That is the reciprocity/equal-standing bridge, recognized in the act of claiming rather than assumed.

*Scope.* The argument reaches every claimant: every agent who asks others to count a harm as a reason. What about someone who claims only what was promised? A stranger standing on that person’s foot has promised nothing. To object that it hurts is to make the claim the argument turns back. The argument does not by itself reach an egoist who makes no such claim, who threatens or only appeals rather than claims. That speaker gives up any complaint when refused: if B doesn’t share the concern appealed to, B has, by the speaker’s own lights, done no wrong. Evidence, not argument, settles whether a given being bears F.

**Depends on:** the subject-side stakes identified in [[5.2 Drive|§5.2]] and the normative premise that first-person access leaves the ground of the reason intact in otherwise relevantly alike cases (§5.14.3).

# Chapter 6 · Maximum Possibility

## Counting stakes requires hearing them

*[[Counting stakes requires hearing them · First-Person Evidence|First-Person Evidence]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **A coercive institution’s claim to authority succeeds only if it can justify its rules to those they affect, counting relevantly similar stakes comparably, whoever bears them** (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]).
1. **A subject has privileged access to evidence about its own conditions.** Each subject has an access to its own field that no other has, though its report can be mistaken, which is why autonomy tracks the asymmetry of self-access ([[5.14 Morality|§5.14]]; [[5.3 Feeling|§5.3]]).
1. **An institution therefore discards first-person evidence from the unheard if it hears some of those affected and not others.** Mere position is no reason to disregard a subject’s report.
1. **Means and stakes are different questions.** Evidence settles whether an option meets the needs at stake without denying anyone the foundation, and there expertise counts and anyone can be wrong. Reports from those affected provide evidence about their conditions and priorities; hearing those reports does not itself settle how ballots should be weighted.
1. **Stakes, and the evidence about them, change, and every mapping is corrigible** ([[Knowledge]], [[5.4 Knowledge|§5.4]]). If no one affected can reopen a justification, it can’t stay answerable to the stakes it claims to count.
1. **∴ An institution exercising justified authority must justify its rules publicly, hear the subjects its rules affect through direct or accountable channels, and keep its decisions open to their contest.** That earns public justification, affected-interest inclusion, and contestability. Equal ballot weight is earned by *[[No Weigher Above the Voters · The Weighting Regress|No Weigher Above the Voters]]* and *[[Equal Votes for All Who Are Bound · Bound Alike, Weighed Alike|Equal Votes for All Who Are Bound]]*, not by the epistemic argument here.

*Scope.* The argument requires a way for affected stakes to enter and correct public justification; it does not assign ballot weight. Given also that [[Everyone has equal standing over the rules that bind them|everyone has equal standing over the rules that bind them]] and that [[No one’s foundation is traded for others’ gains above it|no one’s foundation is traded for others’ gains above it]] ([[6. Maximum Possibility|Chapter 6]]), majority rule is earned for choices between two admissible options (*[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]). Electoral systems for more options remain underdetermined. Some of those affected can’t vote, such as future people and nonhuman subjects. Accountable channels still count their stakes, as the intergenerational recognition mechanism in [[6.6 Environment|§6.6]] does.

**Depends on:** [[Justified authority counts similar stakes alike]] ([[6. Maximum Possibility|Chapter 6]]); [[Morality]] ([[5.14 Morality|§5.14]]); [[Knowledge]] ([[5.4 Knowledge|§5.4]])

## No Weigher Above the Voters

*[[No Weigher Above the Voters · The Weighting Regress|The Weighting Regress]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **A vote’s weight is a share of the authority a decision claims over those it binds, and giving one voter more weight than another must name a relevant difference in the stake** (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]). Wealth, office, inherited status, geography, and kind name none; expertise speaks to means and is heard as evidence (*[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]).
1. **A larger stake in the decision does name a difference, but weighting by it needs a rule that fixes each voter’s weight before the vote**: by self-report, by an assessor’s estimate, or by a public proxy such as residence or age.
1. **Those bound must be able to contest the rule that fixes their share of authority** (*[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]). Self-reported weights measure what people will claim rather than what they bear, and an assessor’s or a proxy’s weights are a judgment about stakes that any of them can dispute.
1. **Either the contest is decided by a procedure that itself presupposes the contested weights, which reopens the question, or the weights are fixed beyond the contest of those they bind, which breaks the contestability earned in [[6.3 Representation#6.3.2 Requirements|§6.3.2]].**
1. **∴ The regress ends only in a procedure whose weights presuppose no judgment about the size of anyone’s stake: an authorizing procedure in which every vote counts equally.** Membership in it turns on being bound by the rules, to whom authority must answer (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]), not on how much is at stake. At that base, differences in stake enter through who is included in which decision and through the evidence heard, not through extra votes.

*Scope.* The argument earns equal weight at the authorizing base. If a graded weighting is authorized through that equal procedure, names its relevant difference, and stays open to contest, the argument for equal weight doesn’t exclude it; within a decision, *[[Equal Votes for All Who Are Bound · Bound Alike, Weighed Alike|Equal Votes for All Who Are Bound]]* excludes it. The argument doesn’t fix the franchise at its edges, jurisdictional boundaries, or a procedure for three or more options.

**Depends on:** [[Justified authority counts similar stakes alike]] ([[6. Maximum Possibility|Chapter 6]]); *[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]* ([[6.3 Representation#6.3.2 Requirements|§6.3.2]])

## Equal Votes for All Who Are Bound

*[[Equal Votes for All Who Are Bound · Bound Alike, Weighed Alike|Bound Alike, Weighed Alike]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **A vote’s weight is a share of the authority a decision claims over those it binds** (*[[No Weigher Above the Voters · The Weighting Regress|No Weigher Above the Voters]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]), **and that authority is the claim that those it binds ought to comply** (*[[Authority answers to those it binds]]*, [[6. Maximum Possibility|Chapter 6]]).
1. **The claim binds each person it applies to completely.** Compliance is owed in full by each, whatever their stake in the outcome; no one is bound by a rule to a greater or lesser degree than another it binds.
1. **A difference between people warrants different treatment only where it is relevant** (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]). A larger stake is relevant to what the decision must answer to: the decision must be justified to that stake, count it comparably, hear it (*[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]), and never trade anyone’s foundation for it (*[[No one’s foundation is traded for others’ gains above it]]*, [[6. Maximum Possibility|Chapter 6]]). It is not relevant to how far the decision binds, which step 2 fixes as equal.
1. **Weighting votes by stake would count one stake twice**: once in what the decision must answer to, and again in who makes it, giving the larger stake both the protection and a larger share of the power to bind those whose stakes are smaller.
1. **∴ Among those a decision binds, every vote carries equal weight, within each decision as at the authorizing base.**

*Scope.* The reach of a decision’s binding stays open: the franchise at its edges, jurisdictional boundaries, and the procedure for three or more options. Whenever a decision affects people without binding them, such as future people, nonhuman subjects, and people in other regions, where its rules don’t apply, they are owed accountable representation of their stakes, not votes. If a rule binds different people in different respects, it is several decisions, each with its own bound.

**Depends on:** [[Authority answers to those it binds]], [[Justified authority counts similar stakes alike]], and [[No one’s foundation is traded for others’ gains above it]] ([[6. Maximum Possibility|Chapter 6]]); *[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]* and *[[No Weigher Above the Voters · The Weighting Regress|No Weigher Above the Voters]]* ([[6.3 Representation#6.3.2 Requirements|§6.3.2]])

## Coercion is legitimate only with reasons, a hearing, review, and remedy

*[[Coercion is legitimate only with reasons, a hearing, review, and remedy · Reasons, Hearing, Review|Reasons, Hearing, Review]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **Coercive authority claims that those it binds ought to comply**; without that claim it is force, not authority (*[[Authority answers to those it binds]]*, [[6. Maximum Possibility|Chapter 6]]).
1. **To be justified, it must give them its reasons**, the stakes its rules protect, counting relevantly similar stakes comparably (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]).
1. **It must hear those its rules affect and keep its decisions open to their contest** (*[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]). Where people cast ballots, each vote has equal weight and full effective access must be secured (*[[Everyone has equal standing over the rules that bind them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]).
1. **It may not deny anyone the participation foundation merely for others’ gain** (*[[No one’s foundation is traded for others’ gains above it]]*, [[6. Maximum Possibility|Chapter 6]]), so its procedures are bounded by rights.
1. **If review finds that a decision counted someone’s stake for less, the decision imposes a loss the institution can’t justify.** Leaving it in place continues the imposition, so it must be remedied.
1. **∴ Coercive authority is exercised legitimately only through stated reasons, inclusion of those it affects, rights-bounded procedure, review, and remedy, under an authorizing procedure that answers to the direction of those affected.**

*Scope.* Between two admissible options the authorizing procedure is simple majority (*[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]); among more, the procedure remains open, except that an option beating every rival head to head must win (*[[The option that beats each rival wins · Pairwise Majority|The option that beats each rival wins]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]). The argument doesn’t make legitimacy a theorem of the three conditions or a consequence of merely claiming authority. It applies the principle that [[Everyone has equal standing over the rules that bind them|everyone has equal standing over the rules that bind them]] ([[6.3 Representation#6.3.2 Requirements|§6.3.2]]), alongside justified intervention, affected-party hearing, and the chapter’s foundation priority. Non-domination is covered by the same steps: if a power over someone’s field answers to nothing they can contest, it counts their stake for less by position alone.

**Depends on:** [[Authority answers to those it binds]] and [[Justified authority counts similar stakes alike]] ([[6. Maximum Possibility|Chapter 6]]); *[[Everyone has equal standing over the rules that bind them]]* and *[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]* ([[6.3 Representation#6.3.2 Requirements|§6.3.2]]); [[No one’s foundation is traded for others’ gains above it]] ([[6. Maximum Possibility|Chapter 6]])

## Majority Among the Admissible

*[[Majority Among the Admissible · Screen, Then Count|Screen, Then Count]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **Evidence screens the options first.** A proposal that would deny anyone the participation foundation merely to produce above-foundation gains for others is not a candidate (*[[No one’s foundation is traded for others’ gains above it]]*, [[6. Maximum Possibility|Chapter 6]]). How well a proposal meets the needs it targets is for the voters to judge on the evidence.
1. **Among the admissible options, a procedure must return a publicly specified result and count each vote equally** (*[[Everyone has equal standing over the rules that bind them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]): it may not single out any voter, favor either option by its label alone, or ignore a change in what people want.
1. **For a choice between two options, simple majority rule is the only rule that treats every voter alike, treats both options alike, and responds positively to a shift in support** <sup>[[Bibliography#^ref-may1952|21]]</sup>. It chooses the option with more support and records an exact split as a tie.
1. **∴ Between two admissible options, unless a relevant difference is named, the option with a majority wins.** An exact split has no majority winner and requires a separately justified way forward.

*Scope.* The rule does not choose a tie procedure. With three or more options no procedure meets every reasonable condition at once <sup>[[Bibliography#^ref-arrow1951|22]]</sup>, so the choice among electoral systems stays open, constrained by the grounds earned in [[6.3 Representation#6.3.2 Requirements|§6.3.2]] and by the head-to-head case argued next. A relevant difference can justify departing from a simple majority, such as a supermajority or delay for a decision that is irreversible or that puts the foundation itself at risk; the burden is to name it. Supplying the foundation takes no more than a majority, since a higher bar would let a minority keep it from people who are owed it.

Whether rights are owed is not put to the vote: the screen in step 1 removes that from the ballot before it is drawn. Applying the screen is itself an exercise of authority. Officials the equal vote authorizes judge whether a proposal denies someone the foundation; they give their reasons and stay open to review and remedy (*[[Coercion is legitimate only with reasons, a hearing, review, and remedy · Reasons, Hearing, Review|Coercion is legitimate only with reasons, a hearing, review, and remedy]]*). Whether a given proposal breaches a right stays open to contest; whether the right is owed does not.

**Depends on:** [[No one’s foundation is traded for others’ gains above it]] ([[6. Maximum Possibility|Chapter 6]]); *[[Everyone has equal standing over the rules that bind them]]* and *[[Counting stakes requires hearing them · First-Person Evidence|Counting stakes requires hearing them]]* ([[6.3 Representation#6.3.2 Requirements|§6.3.2]]); May’s theorem <sup>[[Bibliography#^ref-may1952|21]]</sup>

## The option that beats each rival wins

*[[The option that beats each rival wins · Pairwise Majority|Pairwise Majority]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **Suppose that among three or more admissible options, X is preferred to each rival by a majority, comparing the two alone.** The ballots record every voter’s comparison of X with each rival.
1. **If a procedure selects some Y instead, it gives the minority that prefers Y to X the result over the majority that prefers X to Y.** With every vote counting alike (*[[Everyone has equal standing over the rules that bind them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]), that requires the X–Y outcome to depend on something besides voters’ comparisons of X and Y; between two options alone, nothing else can enter (*[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]).
1. **For a deterministic procedure that aggregates ranked ballots, the only other input is how voters rank the remaining options**: where X and Y sit relative to third options, and which options are listed.
1. **Reading rank positions as strength gives a voter more pull on the X–Y choice the more listed options it ranks between them.** That counts some votes on the deciding comparison for more than others, which equal weight within a decision excludes when applied to the comparison that decides the result (*[[Everyone has equal standing over the rules that bind them]]*, [[6.3 Representation#6.3.2 Requirements|§6.3.2]]). Because the pull depends on which options are listed, it falls under step 5 as well.
1. **If adding or removing a third option can flip the result between X and Y while no voter’s comparison of X and Y changes, whoever sets the list can change the outcome without changing a vote.** That is power over the result exercised through the list rather than through the votes, and it names no difference in anyone’s stake. Where X beats every rival, electing X leaves no one that power: X still wins whichever rivals are struck from the list.
1. **∴ Where one admissible option beats every rival head to head, it must win.** If a procedure defeats it, the procedure either counts some votes on the deciding comparison for more than others or lets the list decide.

*Scope.* The result has the strength of *[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]*: it holds given that [[Everyone has equal standing over the rules that bind them|equal standing over binding rules]] gives every vote equal weight within a decision, read as applying to each comparison that decides the result. It addresses deterministic procedures that aggregate ranked ballots; lotteries, and selection by a body other than the voters, are not considered here.

The argument settles only the case where such an option exists. Plurality and instant-runoff counts can defeat such an option, and where they do, they fail: every electoral system has to be tested for whether it can. Where majorities cycle (X beats Y, Y beats Z, Z beats X), there is no head-to-head winner, and the choice of procedure for that case stays open, constrained by the grounds earned in [[6.3 Representation#6.3.2 Requirements|§6.3.2]]. A named relevant difference, such as an irreversible decision or one that puts the foundation itself at risk, can still justify a supermajority or delay. The argument doesn’t choose an electoral system; it rules out any such system that defeats a head-to-head winner.

The requirement has a known drawback: with four or more options and enough voters, the no-show paradox affects every procedure that elects the head-to-head winner: a voter can get a better result by abstaining <sup>[[Bibliography#^ref-moulin1988|23]]</sup>. A sincere ballot can cost its own voter, usually without warning, since seeing it coming takes knowing how the others voted. That leaves the winner’s claim intact: a majority still prefers that option to each rival, and if a procedure defeated it, the procedure would let the list or unequal weights decide the result.

**Depends on:** *[[Everyone has equal standing over the rules that bind them]]* and *[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]* ([[6.3 Representation#6.3.2 Requirements|§6.3.2]])

## Force protects rights, and goes no further

*[[Force protects rights, and goes no further · Protective Separation|Protective Separation]] · [[6.3 Representation#6.3.2 Requirements|§6.3.2]]*

1. **Force sets a person’s will aside.** It changes what they can do without their consent, and consent is the person’s own authority over their protected domain (*[[Consent as Right Modifier]]*, [[6.1 Rights|§6.1]]).
1. **Each person holds the foundation by right, at equal standing** ([[Right to Life]], [[6.1 Rights|§6.1]]; *[[Politics owes equal standing, the foundation first, and duties by role]]*, [[6. Maximum Possibility|Chapter 6]]). Setting someone’s will aside counts their stake for less unless a stake of the same kind stands on the other side ([[Justified authority counts similar stakes alike]], [[6. Maximum Possibility|Chapter 6]]).
1. **Another’s rights are such a stake when they are under violation or shown to be threatened, an animal’s included** ([[6.7 Agriculture|§6.7]]). Those rights are protected by separating the person who is violating them, or has been shown to threaten them. Force beyond that separation protects no one further from this person. If it is added to deter others, it makes this person bear force for threats they don’t pose, and so counts their stake for less.
1. **The separated person keeps their standing and their claim to subsistence.** The separation answers what they are doing, not what they are owed ([[Right to Life]], [[6.1 Rights|§6.1]]; *[[No one’s foundation is traded for others’ gains above it]]*, [[6. Maximum Possibility|Chapter 6]]).
1. **A majority’s agreement adds no stake.** Rights are screened out before any vote is drawn (*[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]*), so a vote can’t authorize force the principle forbids, and it isn’t what makes permitted force legitimate.
1. **∴ Force is legitimate only insofar as it protects someone’s rights from violation: separating a person from those they are violating, or are shown to threaten, and no further. The separated person keeps their standing and their claim to subsistence. No majority agreement makes the force legitimate; the principle does, whether or not the majority is on its side.**

*Scope.* *Shown to threaten* means a violation in progress or a demonstrated, specific threat, never a bare possibility. That is the test for force against a particular person. A rule for everyone, such as a speed limit or a license for a gun, has a test of its own: evidence that what it limits puts a risk on people who didn’t authorize it ([[6.8 Housing#6.8.2 Requirements|§6.8.2]]). If someone breaks the rule, they impose that risk, and force may stop them from imposing it and do no more. Force used to protect the very person it restrains has a limit of its own. If that person is able to decide, their refusal stands ([[6.1 Rights#6.1.5 Conclusions|§6.1.5]]). If no one can tell yet, as when a stranger reaches someone in crisis on a bridge, holding them back is justified until help comes and it’s clear: a mistaken delay can be made good, and a death can’t. Where someone can’t decide, as an infant or a person in delirium can’t, holding them back from harm answers to their own standpoint, in the order set out for care ([[6.10 Healthcare#6.10.2 Requirements|§6.10.2]]), and ends once they can. The result settles when force may be used. How it is used answers to those it binds through stated reasons, hearing, review, and remedy (*[[Coercion is legitimate only with reasons, a hearing, review, and remedy · Reasons, Hearing, Review|Coercion is legitimate only with reasons, a hearing, review, and remedy]]*). Most people want to live in a community that protects them, so a majority will often stand on the principle’s side; its standing there adds nothing to the principle’s warrant.

Collecting what a person owes the foundation falls under the principle. Refusing an owed share while drawing on what it pays for asks for a one-way relation with everyone who pays ([[5.14 Morality#5.14.3 Predictions|§5.14.3]]), and shifts the cost onto them ([[6.5 Economy|§6.5]]). The refuser keeps their claim to subsistence. Collection may be compelled only where withholding the share violates someone’s rights or is shown to threaten them, and it takes only as much as protecting them requires, up to the share owed ([[6.5 Economy#6.5.2 Requirements|§6.5.2]]). Restitution works the same way, and a fine is legitimate only as far as it does the same.

**Depends on:** [[Consent as Right Modifier]] and [[Right to Life]] ([[6.1 Rights|§6.1]]); [[Politics owes equal standing, the foundation first, and duties by role]] ([[6. Maximum Possibility|Chapter 6]]); [[Justified authority counts similar stakes alike]] and [[No one’s foundation is traded for others’ gains above it]] ([[6. Maximum Possibility|Chapter 6]]); *[[Majority Among the Admissible · Screen, Then Count|Majority Among the Admissible]]* and *[[Coercion is legitimate only with reasons, a hearing, review, and remedy · Reasons, Hearing, Review|Coercion is legitimate only with reasons, a hearing, review, and remedy]]* ([[6.3 Representation#6.3.2 Requirements|§6.3.2]])

## Upkeep follows the stake

*[[Upkeep follows the stake · Benefit Owes Upkeep|Benefit Owes Upkeep]] · [[6.5 Economy#6.5.2 Requirements|§6.5.2]]*

1. **Maintaining the foundation consumes rival resources, which must come from within the society** (*[[Shared institutions owe the foundation first]]*, [[6. Maximum Possibility|Chapter 6]]).
1. **Private returns rest in part on that society**: holdings and earnings rely on law, contracts, currency, infrastructure, workforce, and stability that no holder produces alone. A large return is therefore evidence of a substantial stake in shared conditions, not a direct measure of how much of each condition its holder used.
1. **Beneficiaries of those conditions owe a fair contribution to their upkeep: the benefits may not be kept private while their necessary costs are simply shifted onto others.** If shared institutions charge anyone for upkeep on the ground that they rely on the shared conditions, they can’t exempt another beneficiary by position (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]). And if anyone objects when others keep a benefit while shifting its cost onto them, the objection makes a claim that holds for every subject who bears that cost ([[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|A claim against harm recognizes that similar harm to others gives reasons]], [[5.14 Morality|§5.14]]). Since upkeep must come from within the society (step 1), others carry the upkeep a non-contributing beneficiary relies on: those who pay, or those whose foundation erodes. A fair contribution is owed, not a percentage.
1. **A rule for raising those resources must be justified to everyone it charges, counting relevantly similar claims comparably** (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]). Benefit, capacity, rents, harms, existing contributions, and actual incidence can differ among people with holdings of the same size.
1. **∴ Shared institutions must secure a fair contribution from everyone who benefits, including those with large private returns, and answer for how they do it. They must protect each person’s foundation and check who ends up carrying the cost.** No holder’s size alone supplies an exemption; neither does it fix a tax base, an effective percentage, or a monotonic rate schedule.

*Scope.* A fair-share upkeep obligation is established against any shared institution that charges for upkeep, and against every agent who objects to bearing costs for benefits others keep, not a monotonic burden as a share of income, wealth, or protected assets. Those bases capture different things. Proportional and progressive schedules are candidates, not deductions; benefit, capacity, rents, harms, existing contributions, behavioral response, and actual incidence matter to their assessment. A beneficiary’s ability to move capital or exit can affect whether an instrument works, but bargaining leverage alone is no moral exemption from the obligation. If withholding a fair share sustains a demonstrated threat to someone’s rights, compelled collection may be justified as protection under [[6.3 Representation#6.3.2 Requirements|§6.3.2]], subject to the enforcement requirements in [[6.12 Enforcement#6.12.2 Requirements|§6.12.2]]. It may reach only the amount necessary to avert the threat, up to the share owed.

**Depends on:** [[Shared institutions owe the foundation first]] and [[Justified authority counts similar stakes alike]] ([[6. Maximum Possibility|Chapter 6]]); [[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|A claim against harm recognizes that similar harm to others gives reasons]] ([[5.14 Morality|§5.14]])

## A stake counts the same whenever it is borne

*[[A stake counts the same whenever it is borne · Same Stake, Any Time|Same Stake, Any Time]] · [[6.6 Environment|§6.6]]*

1. **An institution exercising justified authority must count relevantly similar stakes comparably, whoever bears them** (Justified authority counts similar stakes alike, [[6. Maximum Possibility|Chapter 6]]).
1. **Its rules already reach stakes not yet borne**: building codes, safety standards, and waste rules are justified by harms to people who don’t yet occupy, travel, or exist.
1. **A stake is the same stake whenever it is borne.** Its date is a position under the rule, not a difference in the stake.
1. **The choice may affect which particular people come to exist, but the count is of stakes, whoever bears them.** No comparison of one person’s life with their never existing is needed, so non-identity removes nothing from the count. The count runs on the foundation: a person is wronged by being left without it, not by faring worse than never having existed. The count runs over the conditions whoever exists will meet; it takes no side between person-affecting and impersonal views of how many should exist.
1. **∴ Unless it names a relevant difference in the stake, an institution exercising justified authority must count the relevantly similar stakes of those who will live under the conditions its rules leave, whoever they turn out to be.**

*Scope.* Uncertainty still counts: if a harm may not occur, it is weighed at its likelihood, and evidence fixes what future stakes will be. Bare distance in time does not discount; a pure preference for the present is the position the argument excludes. The argument says nothing about how many people should exist or whether bringing more into existence is better; it concerns the conditions whoever exists will meet.

**Depends on:** [[Justified authority counts similar stakes alike]] ([[6. Maximum Possibility|Chapter 6]]); *[[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|A claim against harm recognizes that similar harm to others gives reasons]]* ([[5.14 Morality#5.14.3 Predictions|§5.14.3]])

# Chapter 7 · Modality

## The Self-Application Fork

*[[The Self-Application Fork|Disjunction]] · [[7.1 Modal Semantics and Its Skeptics|§7.1]]*

If a theory explains all modality away (a *global deflation*), it applies to itself. What is its own modal status? It owes a coherent answer.

- **If it is contingent,** then it may still be true of the actual world. But things could have been such that it fails, and it must explain why that does not unmake it as an account of what modality is.
- **If it is necessary,** then it looks like an exception to itself. Before that counts against it, the talk being explained (the object language) must be told apart from the theory explaining it (the meta-theory): the theory’s own standing may be a further claim, not another piece of the talk it deflates.

The restricted claim survives. The global one is not thereby refuted; it still owes an account of its own standing.

## No Twin Earth can be built for the conditions

*[[No Twin Earth can be built for the conditions|Dissolution]] · [[7.1 Modal Semantics and Its Skeptics#7.1.1 Rigid Designation|§7.1.1]]*

Imagine a place where the liquid that looks and tastes like water has a different chemical makeup. Twin Earth is assembled from resources outside what it targets: space, time, and chemistry presuppose neither water nor H₂O. Aimed at the conditions, a Twin-Earth diagnostic has no equally neutral platform. Exhibiting the gap already requires ordered succession, crossable separation, and cross-interval bearing, the very roles under dispute. The diagnostic therefore can’t establish independence without first assuming it.

**Dissolves:** the direct transfer of the Twin Earth diagnostic to the conditions

## With no surplus feature, the conditions can’t diverge from their roles

*[[With no surplus feature, the conditions can’t diverge from their roles|Dissolution]] · [[7.1 Modal Semantics and Its Skeptics#7.1.2 Two-Dimensional Semantics|§7.1.2]]*

A primary intension can diverge where a concept keeps an individuating feature fixed while its referent varies, as “watery stuff” retains a surface profile while microstructure shifts to XYZ. The no-surplus argument denies that any such feature separates the change-roles from the conditions. If that argument succeeds, the 2D wedge has no feature on which to turn; if such a feature can be supplied, the result that possible change and the three conditions are one fact fails.

**Dissolves:** an independent 2D wedge after no-surplus is established

## What the Variables Range Over

*[[What the Variables Range Over · The Quinean Inversion|The Quinean Inversion]] · [[7.1 Modal Semantics and Its Skeptics#7.1.3 Quinean Modal Skepticism|§7.1.3]]*

1. **A theory’s ontological commitments are fixed by what the bound variables of its best regimentation must range over.** This is Quine’s own criterion, not an outside standard imported against him ([[2.11 Three Logical Strata#2.11.2 Logic in Layers|§2.11.2]]).
1. **Nomological practice requires repeatable assignments to distinguishable items or states, comparisons across an order, and a domain that bears those assignments.** These roles are used in stating, testing, and extending laws whether the regularities are productive or Humean.
1. **Removing modal vocabulary does not remove those commitments.** Rival sciences may regiment the roles differently, but if a practice states and projects laws, it must still quantify over whatever realizes them.
1. **∴ Quinean austerity commits nomological practice to the bearers, relations, and ordered differences its best regimentation quantifies over.** Modal skepticism can remove modal words; it cannot remove the ontology read from the variables.

*Scope.* The independent role and realizer arguments are needed to identify that ontology exactly with T, S, and Φ; the criterion alone doesn’t supply the identification. The framework-independence earned here is the modest kind ([[7.1 Modal Semantics and Its Skeptics#7.1.6 Metaontological Deflationism|§7.1.6]]): conditions no framework can refuse, not a privileged carving lying behind every framework.

## A claim with no contrast to absence is constitutive, not confused

*[[A claim with no contrast to absence is constitutive, not confused|Dissolution]] · [[7.1 Modal Semantics and Its Skeptics#7.1.7 Wittgensteinian Quietism|§7.1.7]]*

What would count against the claim that every act requires time, space, and substance? Only an act that lacked one of them, and there can’t be one ([[2.4 What Change Needs|§2.4]]). That leaves Absolute Absence (∅) as the only contrast. If ∅ were a case that fails to obtain, a claim that drew no contrast against it would be confused. But ∅ is the absence of any case, so the boundary falls between there being cases and there being none. The claim tells us what it takes for there to be an act at all. That’s why it doesn’t sort one act from another. The diagnostic meant to dissolve the claim instead locates it. For the acts themselves, this fixes what kind of claim it is, not its cross-world scope.

**Dissolves:** the confusion-charge

## The Modal Trilemma

*[[The Modal Trilemma|Disjunction]] · [[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]*

If X is a source of possibility, then ◇p holds in virtue of X. For this to supply an explanation rather than a label, X and the relevant “in virtue of” relation must be determinately specified. Every modally classifiable candidate X has exactly one modal status: ¬◇X (impossible: true in no world), ◇X ∧ ¬□X (contingent: true in at least one world but not in every world), or □X (necessary: true in every world). These cases are mutually exclusive and exhaustive within modal classification. If a candidate is stipulated to stand beyond modality, it is not classified here; its alleged grounding relation is tested separately, by the result that [[Grounding requires differentiated terms|grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]), in the transcendence rejoinder below.

- **If X is impossible, ¬◇X,** then X has no instances and no relata. Nothing is the case in virtue of what isn’t the case. The impossible isn’t a source but the absence of one.
- **If X is possible without being necessary, ◇X ∧ ¬□X,** then X’s own possibility is already a fact within the modal structure. A contingent X can coherently ground a restricted range of possibilities while presupposing that wider modal structure. It cannot, on that basis, explain the modal structure as a whole: the account still owes the possibility of the alleged source itself. A source of some possibilities is not yet a source of possibility *as such*.
- **If X is necessary, □X,** then necessity doesn’t by itself bar X from explanatory priority. Grounding priority and modal status are distinct: an item may be necessary without being explanatorily inert, essence need not reduce to modal fact <sup>[[Bibliography#^ref-fine1994|1]]</sup>, and a necessitist may hold X necessary yet grounding <sup>[[Bibliography#^ref-williamson2013|24]]</sup>. Once that independence is granted, modal classification alone doesn’t close the case. Describing X as necessary uses □, but it doesn’t follow from that description alone that X’s nature or grounding activity comes after the modal structure; a Finean essentialist may hold that □X is true because of what X is. The classification shows something narrower: the modal description □X can’t itself explain the content of ◇ without circularity. Testing that explanatory priority needs additional theory, which three results supply: [[The nature of anything within Nature is a feature of Nature]], [[Reality is Nature]], and [[No non-configurational remainder|No Non-Configurational Remainder]].

**Depends on:** [[Reality either has the capacity for something, or it doesn’t]] ([[2.1 The S5 Bottleneck|§2.1]]), for the exhaustive classification

## Bruteness isn’t variation

*[[Bruteness isn’t variation|Disjunction]] · [[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]*

Let modal facts be brute: nothing about what Reality consists in grounds them. Does that leave room for the same claim to be possible from here and impossible from somewhere else?

- **If the brute verdict for a fixed P doesn’t vary** across the evaluations reachable from wherever it is assessed, then the primitivist’s own facts give the same result. Whatever is possible is necessarily possible (◇P → □◇P). Bruteness withholds a ground and leaves invariance standing.
- **If it varies,** the primitivist asserts that P is possible from one evaluation and not from another. That compares evaluations within one frame: the evaluations together with which are possible from which. Call it the *profile*, counting real evaluations only, not the representational devices of [[7.3 Modal Logic and Modal Knowledge#7.3.1 Impossible Worlds and Relative Modality|§7.3.1]]. By No Beyond ([[1.1 Reality|§1.1]]) the profile belongs to Reality. It is a determinate whole unless the primitivist denies that Reality’s evaluations form one, which denies [[1.1 Reality|§1.1]] and the complete range of [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]], not something bruteness commits them to. Over the profile an unrestricted modality U is defined: P is U-possible just if P holds at some evaluation the profile contains. U doesn’t vary with the evaluation, so it obeys S5. The varying operator is a restriction of U.
- **If a quietist** asserts no frame, the quietist asserts no variation, so no rival range is on offer. That isn’t a refutation: the quietist declines the [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]] premise, which is stated openly and met in [[7.1 Modal Semantics and Its Skeptics#7.1.7 Wittgensteinian Quietism|§7.1.7]].

**The Bottleneck’s ◇ is represented by U.** Real possibility is fixed in [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]] as Reality’s capacity, written ◇P in [[2.1 The S5 Bottleneck|§2.1]]: Reality’s complete admissible range. U is that range rendered over the profile, in the order of [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]] (capacity first, evaluations second). The S5 Bottleneck ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]) calls any narrower, index-shifting operator local reachability.

Three claims are read for U, with □ as truth at every evaluation the profile contains: [[Possibility and impossibility never vary|possibility and impossibility never vary]], [[Change requires time, space, and substance|change requires time, space, and substance]], and □(T ∧ S ∧ Φ). T ∧ S ∧ Φ predicates Reality’s constitution, not an evaluation’s local inventory ([[2.4 What Change Needs#2.4.5 Possible Change Needs All Three|§2.4.5]]), and no evaluation lacks them: that is □(T ∧ S ∧ Φ) itself, discharged for U from □◇C and the requirement □(◇C → T ∧ S ∧ Φ) ([[2.5 Triconditional Necessity|§2.5]]).

Some proposed frames mix changing evaluations with evaluations lacking the conditions; such a frame treats its evaluations as separate realities, each with its own constitution. There is one Reality ([[1.1 Reality|§1.1]]), and real possibility is that Reality’s one modal constitution ([[2.1 The S5 Bottleneck#2.1.3 The Room, Not What Fills It|§2.1.3]]), so every evaluation answers to it. Absolute Absence’s exclusion ([[2.7 Nothing to Consider|§2.7]]) is a direct consequence of it, not a premise of it.

Necessity for U entails necessity for any narrower operator, since whatever is reachable from an evaluation lies in the profile. The derivation of □(T ∧ S ∧ Φ) doesn’t turn on whether U or the restricted operator is called *metaphysical*. Claims about a rival’s commitments under its own ◇ ([[10.1.1 Ontological Arguments|§10.1.1]]) do inherit that choice.

Bruteness supplies no second range, and the only claim that could make the range vary is made over the single frame that fixes it.

**Depends on:** No Beyond ([[1.1 Reality|§1.1]]); the definition of real possibility ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]); [[Possibility and impossibility never vary]] ([[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|§2.1.5]]); [[Time, space, and substance are necessary]] ([[2.5 Triconditional Necessity|§2.5]]); [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]])

## Whatever makes possibility vary is necessary

*[[Whatever makes possibility vary is necessary|Disjunction]] · [[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]*

Let real possibility vary: P is possible from evaluation e₁ and not from evaluation e₂. That comparison’s holding is a modal fact with its own standing.

- **It holds from every evaluation.** Then the frame over which possibility varies is invariant. Unrestricted possibility over that frame doesn’t vary with the evaluation, so it obeys S5, and the varying operator is a restriction of it.
- **It holds from no evaluation.** Then P’s possibility doesn’t vary.
- **It holds from some evaluations only.** Then the variation is restated one level up, and the three cases return there. Either some level’s standing is the same from every evaluation, which is the first case at that level, or none is, and the comparison is only ever true relative to a standing that is itself unsettled. If a variation is never stated outright, it supplies no rival range: a rival to ◇P has to say that possibility over the complete range varies, and if a claim is relative at every level, it never says that. This is no refutation of the view that declines to state one. That view is the quietist’s, which declines the [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]] premise and is met in [[7.1 Modal Semantics and Its Skeptics#7.1.7 Wittgensteinian Quietism|§7.1.7]].

If something makes it possible for possibility to vary, it is itself necessary: a variation is stated outright over an invariant frame, or it is never stated outright and offers no rival range. The route draws on neither No Beyond nor the profile’s membership in Reality. Reading the invariant frame as the [[2.1 The S5 Bottleneck#2.1.5 Necessary Possibility|Bottleneck’s]] ◇ still uses the definition of real possibility ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]), as [[Bruteness isn’t variation]] does.

**Depends on:** the definition of real possibility ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]])

## Restriction adds nothing

*[[Restriction adds nothing · Answering the Relative-Modality Form|Answering the Relative-Modality Form]] · [[7.3 Modal Logic and Modal Knowledge#7.3.1 Impossible Worlds and Relative Modality|§7.3.1]]*

1. A modal base selects, from the worlds available to the semantics, the ones a modal claim quantifies over (Kratzer semantics). For instance, “given what we know” limits the comparison to cases compatible with what we know.
1. The formula □(T ∧ S ∧ Φ) for the necessity of time, space, and substance states that every represented world corresponding to a real alternative answers to Reality’s one modal structure, not that each such world holds the conditions as a separate inventory of its own.
1. Where the base is drawn from real alternatives, it selects a subset of what Reality can admit, and a subset introduces no member the domain lacked.
1. Some bases admit worlds that aren’t real alternatives. What might be so for all a speaker knows need not be possible, so on the impossible-worlds extensions an epistemic base includes worlds ruled out metaphysically. Such a base quantifies over representations, and □(T ∧ S ∧ Φ) doesn’t range over representations.
1. ∴ No choice of modal base delivers a real alternative lacking the conditions. Context-relativity varies which necessities are asserted, not what an alternative is. Radical modal pluralism denies any one domain beneath the modal bases, and so rejects Reality’s one complete range ([[1.1 Reality|§1.1]]) rather than meeting the restriction argument.

**Depends on:** [[Time, space, and substance are necessary]] ([[2.5 Triconditional Necessity|§2.5]])

## Impressiveness is not potency

*[[Impressiveness is not potency|Dissolution]] · [[7.3 Modal Logic and Modal Knowledge#7.3.4 Gasking’s Parody of the Ontological Argument|§7.3.4]]*

The parody needs a superlative premise to invert, and none is present: the route runs from an occurring change to what change requires, ranking no candidate by how impressive it would be. The parody mirrors Anselm’s form rather than this one. The inversion still fails on its own terms. Read “greatness” as impressiveness, and creating while not existing outdoes creating while existing. Read it as what a candidate can do, and non-existence has no capacity to act, cause, or affect, so a creator that necessarily doesn’t exist could never have created anything. The inverted measure generates the absurdity, and the argument never used a measure at all.

**Dissolves:** the Gasking inversion

# Chapter 8 · Metaphysics

## The block is static only in a sense that costs nothing

*[[The block is static only in a sense that costs nothing|Dissolution]] · [[8.1 Time, Change, and the Changeless#8.1.4 Block Universe|§8.1.4]]*

“Static” can mean three things. If it means no super-time hosts the block and no evolution runs across it, the charge is true and affects nothing here. If it means nothing in the block passes, that is the dispute over passage, and the ordering stands either way. If it means the block’s events stand in no temporal relations at all, it would reach T, but no B-theorist asserts it: events in the manifold stand in earlier-than relations, the very ordering that makes one of its dimensions temporal. The objection trades on the first two senses while requiring the third.

**Depends on:** [[Time is ordered succession]] ([[2.4 What Change Needs#2.4.1 One Thing After Another Needs Time|§2.4.1]]); [[Possible change and the three conditions are one fact]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]])

**Dissolves:** the static-block objection to temporality, which reaches T only on a sense of *static* no B-theorist asserts

## A Form takes its content from what it was meant to explain

*[[A Form takes its content from what it was meant to explain · The Platonic Inversion|The Platonic Inversion]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **The Platonist treats Forms as prescriptive.** The Form of Tree explains why trees take the shape they do; the Form of the Triangle why triangles have the angle-sum they have.
1. **To be a Form at all is to be a determinate *this* rather than *that*.** The Form of the Triangle isn’t the Form of the Circle, and if a Form has nothing it is rather than isn’t, it fixes nothing.
1. **That determinacy is fixed on the concrete side, the abstract side, or both.** The content comes from the configurations described, from distinctions and relations among Forms or a higher abstract ground, or from some combination of them.
1. **If the concrete side contributes, the Form is not wholly prior to what it explains.** Its content is at least partly descriptive and downstream from the structured configurations it is invoked to prescribe.
1. **If the abstract side fixes the content, that side is already structured rather than structureless.** Distinct Forms, a higher ground, and any ordering among them require determinate difference and bearing; a mixed account inherits both results.
1. **Explaining a concrete instance additionally requires a determinate instantiation relation.** That relation distinguishes Form from instance and runs from alleged ground to grounded, and every such Form and relation belongs to Reality’s one modal structure ([[2.8 Reality–Nature Identity|§2.8]]).
1. **∴ No Form is a structureless source of concrete configuration or a source beyond Nature.** It is downstream wherever concrete configuration fixes its content, already structured wherever the abstract side fixes it, and internal to Nature wherever it bears a real explanatory relation to an instance.

*Scope.* The reply isn’t that Platonism is incoherent or that native abstract determinacy is impossible. A robust Platonist may keep independently constituted abstracta, and with them withhold N = R, only by rejecting the account of existence ([[1.5 Being|§1.5]]; [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]) for abstracta (the Abstract Object Fork, [[2.8 Reality–Nature Identity|§2.8]]), and so denying that [[Every difference is a difference in something|every difference is a difference in something]], the principle that account rests on. The Platonist does not thereby gain a second modal maximum, a structureless source of concrete configuration beyond Nature, or a concrete change-realizer lacking the conditions. At issue is prescriptive priority from beyond Nature, not mathematical truth.

## No Abstract-Object Gain

*[[No Abstract-Object Gain · Answering Sparse Platonism|Answering Sparse Platonism]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **Mathematical terms specify determinate structural content.** Counts and measures abstract from Nature; definitions, axioms, and inference rules extend such content into formal systems. The consequences of a specified system can be investigated whether or not every structure it describes is concretely realizable.
1. **Mathematical representations are real configurations in Nature.** Marks, concepts, proofs, computations, and acts of communication occur in thinkers and media. Shared rules allow different thinkers to specify and check the same content without each contacting a further object.
1. **The content is neither any one token nor thereby a separate resident of Reality.** In an applied case it describes an invariant of actual or really possible configurations; in a pure case its formal consequences follow from its specification. Proof within the system and application to Nature have different conditions, neither of which requires an independent object ([[3.5 What Math and Physics Confirm|§3.5]]).
1. **An independently constituted abstract object must either add some truth, modal constraint, ground, access relation, or explanatory difference, or add none.** If it adds one, the Platonist owes that determinate relation and the work it performs. If it adds none, removing the object leaves the representations, specified content, formal consequences, and every established application unchanged.
1. **The sparse posit supplies no gain in explaining mathematical practice or application.** It is not established by shared representation or formal objectivity; it adds only the bare claim that the object exists.
1. **∴ Mathematics gives no evidential route to independently constituted abstract objects merely from the objectivity of its content.** A sparse posit can still be asserted without contradiction, as a surplus and a rejection of the *[[No independent abstract realm|No Independent Abstract Realm]]* corollary, not as a countermodel that preserves the premises already in play, or an explanation of the phenomena already accounted for.

*Scope.* This is a category-wide distinction among real acts of representing, their shareable structural content, and a further independently constituted object. It does not require an inventory of realizations for each pure mathematical structure. Formal specification explains how such content can be shared and investigated; whether a formal structure is really possible or instantiated is a separate question.

The line does not derive a contradiction from *independent abstract objects exist*: if a posit is stipulated to make no difference, it is not refuted by tracing the differences it makes; it is placed. Set beside the structural content it shares, it differs in no place, time, bearing, relation, or content, so it is that content under another name (the Univocity of Existence, [[2.8 Reality–Nature Identity|§2.8]]). To retain it as a further existent is to deny that [[Every difference is a difference in something|every difference is a difference in something]] ([[2.8 Reality–Nature Identity|§2.8]]) and to reject the *[[No independent abstract realm|No Independent Abstract Realm]]* corollary by name.

## Intuition is an act in Nature

*[[Intuition is an act in Nature · The Gödelian Route|The Gödelian Route]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **An intuition, if it is evidence, is an occurring act of a thinker.** It has a when, a where, and a what, whatever its object. The act may be about an abstract structure; its occurring is still a concrete operation ([[Concrete work incurs the conditions]], [[2.4 What Change Needs|§2.4]]).
1. **A source is evidence for an object only if the object figures in the best explanation of why the source’s beliefs are reliable.** This is inference to the best explanation, applied to a source’s reliability, and it sharpens Field’s demand that the reliability not be left a coincidence <sup>[[Bibliography#^ref-field1989|25]]</sup>.
1. **The reliability of mathematical intuition is explained by grasp of specifications, or of structure possible things could have.** It yields beliefs that are consequences of what was grasped: definitions, rules, and the concepts they articulate. An independent object adds nothing to that explanation (*[[No Abstract-Object Gain · Answering Sparse Platonism|No Abstract-Object Gain]]*, [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]).
1. **Extrinsic success ranks specifications.** An axiom earns it by the consequences it yields and the problems it settles, as a physical hypothesis does. The test falls on what follows from the specification, so the success is explained by the specification’s consequences.
1. **∴ Neither intuition nor extrinsic success is evidence for an independent realm.** The best explanation of each runs through specifications and their consequences, and the realm has no place in it.

*Scope.* Premise 2 is Field’s reliability demand, drawn on openly. It asks for an explanation of reliability, not counterfactual sensitivity, so the reply that necessary truths can’t vary doesn’t touch it.

Platonists answer it in two ways. The first says mathematical content is object-dependent: the objects help fix what is thought. That denies premise 3, and it owes an account of the object’s contribution to content beyond what the specification supplies. The second says, with Gödel, that the intuited concept of set outruns every specification, since incompleteness leaves truths no axiom system yields. That needs the intended structure to be determinate beyond every specification, and the formal-realization analysis ([[3.5 What Math and Physics Confirm|§3.5]]) leaves that question open rather than granting it. For the identity the question doesn’t stay open: if a structure is determinate beyond every specification and no possible things could have it, it would be neither actual nor really possible, so holding it real places it beyond Reality, and there is no beyond Reality. It is closed that way (the Abstract Object Fork, [[2.8 Reality–Nature Identity|§2.8]]).

A Platonist may also reject premise 2 itself. But the enhanced indispensability argument rests on the same principle, that what figures in the best explanation is what is warranted, so the premise can’t be dropped here and kept there. Intuition may be reliable about mathematics; the reliability needs no second realm to explain it.

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), with [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]) and [[Formal descriptions depend on operative work]] ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]); [[No Abstract-Object Gain · Answering Sparse Platonism|No Abstract-Object Gain]]; the reliability demand <sup>[[Bibliography#^ref-field1989|25]]</sup>

## Abstraction lands on its base

*[[Abstraction lands on its base · The Neo-Fregean Route|The Neo-Fregean Route]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **An abstraction principle fixes what an abstract is by an equivalence on its base.** The number of *F*s is the number of *G*s just when the *F*s and *G*s correspond one-to-one; nothing about the number outruns the correspondence facts on the right. Pair each cup with one saucer. If every cup and every saucer has exactly one partner, there are as many cups as saucers.
1. **An abstract is therefore no more independent than its base.** Its identity is fixed by the base, and its existence asks nothing beyond the base’s correspondence facts; that is what makes it thin.
1. **If the base is concepts or pluralities borne in Nature, the abstract is an abstraction of Nature.** No Independent Abstract Realm admits exactly that: an abstractum that is “an abstraction of Nature or a structural feature within it.”
1. **If the base lies outside Nature, the abstraction doesn’t put it there.** Frege’s route to infinitely many numbers runs through concepts defined over numbers already introduced, starting from the empty concept, and Hale takes such concepts to be abundant and necessarily existing. The independence of the numbers is then the independence of those concepts. Abstraction presupposes it; it doesn’t earn it.
1. **Nor does the form of a principle warrant existence.** Principles of exactly the same form can be inconsistent, as Frege’s Basic Law V is, and consistent ones can be incompatible with one another. The acceptability of a principle is settled by conditions abstraction doesn’t itself supply.
1. **∴ Abstraction supplies no independent realm.** Its objects are abstractions of whatever their base is: Nature’s, where the base is Nature’s; borrowed, where it is not.

*Scope.* No abstraction principle is rejected here, and the existence of numbers isn’t denied. The neo-Fregean is absorbed wherever the base is Nature’s. The route reaches a realm beyond Nature only through abundant, necessarily existing concepts, as Hale holds <sup>[[Bibliography#^ref-hale2013|26]]</sup>, and abstraction leaves that commitment where it found it. Concepts so understood are met by the argument that [[A Form takes its content from what it was meant to explain · The Platonic Inversion|a Form takes its content from what it was meant to explain]] and by *[[No Abstract-Object Gain · Answering Sparse Platonism|No Abstract-Object Gain]]*, not by anything abstraction adds. Linnebo’s account makes thin objects depend on what they are abstracted from, which may itself include abstracta <sup>[[Bibliography#^ref-linnebo2018|27]]</sup>. That is the premise 2 dependence, not a placement in Nature; where the base is Nature’s, the two coincide.

**Depends on:** the abstractionist account of identity <sup>[[Bibliography#^ref-hale2013|26]],[[Bibliography#^ref-linnebo2018|27]],[[Bibliography#^ref-frege1884|28]]</sup>; [[2.8 Reality–Nature Identity|No Independent Abstract Realm (§2.8)]]

## Indispensable is not confirmed

*[[Indispensable is not confirmed · The Quine–Putnam Route|The Quine–Putnam Route]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **Evidence confirms a hypothesis only against a rival it makes less probable.** A successful prediction supports only what it discriminates.
1. **A Platonist and an object-free reading of the same mathematics predict the same observations.** Where mathematical frameworks change in physics, as from Euclidean to Riemannian geometry, the change is in which structure is claimed to be realized, and that claim is a physical hypothesis. No failed prediction is on record as refuting a theorem. Idealizations such as a continuous fluid or an infinitely deep ocean are physical posits known to be false, used because the mathematics applied to them serves the theory <sup>[[Bibliography#^ref-maddy1997|29]]</sup>.
1. **A successful application therefore confirms only that a specified structure meets a configuration in Nature.** A proved invariant transfers to a real realization when the realization is supplied ([[Whatever realizes a structure carries its theorems]], [[3.5 What Math and Physics Confirm|§3.5]]).
1. **Mathematical explanation of a physical fact runs through the same structure.** When primality explains why some periodical cicadas have 13- and 17-year cycles, the case Baker presses <sup>[[Bibliography#^ref-baker2005|30]]</sup>, the explanation is carried by the realized structure of the cycles, with the general theorem a consequence of the specification applied to the realized periods.
1. **∴ Indispensability confirms structure realized in Nature, not objects beyond it.**

*Scope.* Science isn’t claimed to do without mathematics, and no general nominalization is supplied <sup>[[Bibliography#^ref-field1989|25]]</sup>. The indispensable quantifiers are conceded to be there in the formulation, as Quine’s test says <sup>[[Bibliography#^ref-quine1948|31]]</sup>. Their presence there is no evidence for objects beyond the structures the theory applies to. Premise 1 is Sober’s contrastive view of confirmation <sup>[[Bibliography#^ref-sober1993b|32]]</sup>, which the holist rejects: on holism, confirmation reaches every posit of the best theory, and Colyvan defends that view and answers Maddy and Sober directly <sup>[[Bibliography#^ref-colyvan2001|33]]</sup>. Baker rejects premise 4 and holds that the cicada explanation is irreducibly about numbers. The dispute therefore sits at premises 1 and 4, and those are the premises the argument draws on.

**Depends on:** contrastive confirmation (premise 1); [[Whatever realizes a structure carries its theorems]] ([[3.5 What Math and Physics Confirm|§3.5]]); [[2.8 Reality–Nature Identity|No Independent Abstract Realm (§2.8)]]

## Plenitude doesn’t favor all over none

*[[Plenitude doesn’t favor all over none · The Full-Blooded Route|The Full-Blooded Route]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **Full-blooded Platonism holds that every logically possible purely mathematical structure exists** <sup>[[Bibliography#^ref-balaguer1998|34]]</sup>. It is a step from possibility to actuality, taken for pure structure alone.
1. **The step needs a reason, because possibility doesn’t in general give actuality.** Everything actual is possible; not everything possible is actual ([[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]). The full-blooded Platonist grants this for concrete things and claims an exception for abstracta.
1. **Two reasons are central.** Any cutoff would be arbitrary, whichever acausal objects it lets exist, and plenitude explains how mathematicians can know about objects they never contact: any consistent theory they frame is true of some.
1. **Neither favors all over none.** The non-arbitrariness argument is met as well by the cutoff that no independent abstract object exists, which is the cutoff already drawn. The epistemic argument is met as well by an account on which mathematical knowledge is knowledge of what specifications yield, which needs no domain at all (*[[No Abstract-Object Gain · Answering Sparse Platonism|No Abstract-Object Gain]]*, [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]).
1. **∴ Plenitude gives no reason to prefer its realm to no realm.** Its domains add literal truth for pure theories. That is a reason only if face-value semantics is one, which is neither granted nor treated here.

*Scope.* Balaguer himself concludes that there is no fact of the matter between full-blooded Platonism and fictionalism <sup>[[Bibliography#^ref-balaguer1998|34]]</sup>. The evidential half of that verdict is granted: nothing in mathematics or its epistemology requires the realm. The realm isn’t claimed impossible here, and No Independent Abstract Realm remains the conclusion of the Abstract Object Fork from the account of existence ([[1.5 Being|§1.5]]; [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]). If a full-blooded Platonist restricts the possibility-to-actuality step to abstracta, that Platonist keeps the distinction between possibility and actuality for concrete things. If a Platonist holds that abstracta exist necessarily, that Platonist will deny that any step from possibility to actuality is being taken; for such objects, possible existence already is existence. That relocates the question to whether pure structures are the kind of thing that exists necessarily, which is the claim the two central reasons were meant to support. Those reasons don’t support it.

**Depends on:** possibility distinguished from actuality ([[1.2 Modal Status#1.2.4 Actuality|§1.2.4]]); [[No Abstract-Object Gain · Answering Sparse Platonism|No Abstract-Object Gain]]

## Necessary abstracta need a possibility premise

*[[Necessary abstracta need a possibility premise · The S5 Parity|The S5 Parity]] · [[8.1 Time, Change, and the Changeless#8.1.5 Platonism|§8.1.5]]*

1. **If the Platonist takes the realm to be non-contingent, the Platonist holds □A, where A says there are independent abstract mathematical objects.** Hale defends the necessity of such objects <sup>[[Bibliography#^ref-hale2013|26]]</sup>.
1. **In S5, □A holds just when ◇□A does** ([[2.1 The S5 Bottleneck|§2.1]]). The claim stands or falls with the premise that the realm possibly exists necessarily.
1. **The mirror premise that the realm could be necessarily absent (◇□¬A) is equally well formed, and the two can’t both hold.** Together they would entail that the realm must exist and must fail to exist (□A ∧ □¬A). The question is which possibility premise is warranted, and S5 can’t answer it: it transfers a warranted possibility premise and supplies none ([[The ontological argument never earns its possibility premise]], [[10.1.1 Ontological Arguments|§10.1.1]]). This is the form of the symmetry objection to the modal ontological argument <sup>[[Bibliography#^ref-oppy1995|35]],[[Bibliography#^ref-sobel2003|36]]</sup>; it is used here only to show that S5 can’t choose, not to establish ◇□¬A.
1. **Real possibility is warranted by a witness or a derivation, not by coherence.** A description can be consistent and conceivable and still name nothing Reality admits. A witness settles possibility by occurring, not by being described ([[1.3 Change|§1.3]]; real possibility, [[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]). Possibility may also be derived from premises already warranted. Coherence and conceivability do neither.
1. **The Platonist has no witness, and one derivation.** A witness would be access to the realm, and the four routes to such access have been met. The derivation runs from the necessity of mathematical truth, which isn’t in dispute, together with the face-value reading on which those truths are claims that objects exist.
1. **∴ The Platonist’s claim that the realm exists necessarily (□A) is exactly as warranted as the face-value semantics, and no more.** It rests on an input S5 doesn’t supply, as the modal ontological argument rests on ◇□MGB (possibly, a maximally great being exists necessarily).

*Scope.* This doesn’t target views that decline a completed totality of abstracta, as Linnebo’s does, or a fact of the matter, as Balaguer’s does. Parity in warrant runs both ways. A negative existential can’t be exhibited, and the Reality–Nature identity argument ([[2.8 Reality–Nature Identity|§2.8]]) derives No Independent Abstract Realm from the Abstract Object Fork and the account of existence ([[1.5 Being|§1.5]]; [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]), not from a witnessed result.

The two positions aren’t symmetric in what they posit, though. Nothing is posited beyond what is exhibited in Nature, and by the Abstract Object Fork ([[2.8 Reality–Nature Identity|§2.8]]) rejecting the *[[No independent abstract realm|No Independent Abstract Realm]]* corollary, and with it N = R, would mean refusing the account of existence ([[1.5 Being|§1.5]]; [[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]) for abstracta, which rests on the principle that [[Every difference is a difference in something|every difference is a difference in something]] ([[2.8 Reality–Nature Identity|§2.8]]). Refusing it leaves the Platonist a difference in nothing, which is no difference, and the same holds for a theist’s atemporal ground that differs from structure in nothing; held apart by bare thisness, such a ground gives *this* nothing to apply to ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]). If a ground is said to differ only by subsisting, it differs only as pure act, where every way of holding it ends in structure or in Nature under another name ([[10.2.2 Via Negativa|§10.2.2]]). The Platonist adds a necessary existent whose only remaining support is a semantic reading, and *[[No Abstract-Object Gain · Answering Sparse Platonism|No Abstract-Object Gain]]* shows that existent idle. This is a burden argument, not a warrant argument.

Benacerraf set two desiderata against each other: a homogeneous face-value semantics, and an epistemology fitting a causal account of knowledge. In the accounts he surveyed, each secured one at the other’s cost <sup>[[Bibliography#^ref-benacerraf1973|37]]</sup>. The four routes were attempts to secure both, and each is answered only within the limits its own box states.

The narrower point carries over from [[10.1.1 Ontological Arguments|§10.1.1]]: S5 transfers a possibility premise and supplies none. The realm isn’t shown impossible. The Platonist’s remaining warrant sits in a choice of semantics.

**Depends on:** the S5 equivalence of □A and ◇□A ([[2.1 The S5 Bottleneck|§2.1]]); the mirror-premise symmetry argued at step 3; real possibility distinguished from coherence ([[1.2 Modal Status#1.2.1 Possibility and Impossibility|§1.2.1]]) and the witness ([[1.3 Change|§1.3]]), with derivation from warranted premises as the working extension of the witness standard, step 4; the four route arguments above

## The PSR route to an outside ground dissolves before it starts

*[[The PSR route to an outside ground dissolves before it starts|Dissolution]] · [[8.2 Contingency, Necessity, and Nothingness#8.2.1 The Principle of Sufficient Reason|§8.2.1]]*

The PSR route to an external necessary ground takes one of two forms.

Leibniz and Clarke start from Reality’s contingency. That starting point is unavailable, since Absolute Absence isn’t a coherent alternative: the structure is necessary, and no contingency of Reality remains for the demand to take hold of. This form is dissolved before it starts.

Pruss starts from the contingency of all the contingent facts taken together (the Big Conjunctive Contingent Fact, or BCCF). The necessity of Nature doesn’t touch that premise, so this form isn’t dissolved. But the demand it raises is an internal one, met from within by the minimal conditions that make the whole possible, and on the cycle of [[4.6 Singularity|§4.6]] by earlier phases as well.

Modal PSR doesn’t by itself identify a personal external explainer, and no explainer beyond Nature can meet it. Particular explainers belong to [[10.1 Arguments for a Divine Ground|§10.1]] and [[11.10 What Remains of God|§11.10]].

**Depends on:** [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]) and [[Nature is necessary]] ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]); [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), with [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]) and [[Formal descriptions depend on operative work]] ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

**Dissolves:** the contingency-premised theistic PSR demand

# Chapter 9 · Physics and Mind

## Conditions on There Being a Mind

*[[Conditions on There Being a Mind · The Idealist Inversion|The Idealist Inversion]] · [[9.5 Idealism|§9.5]]*

1. **If a mind is invoked to ground or constitute an experienced world, it must have that experience as its state, encode it, or keep it in being.** Otherwise it cannot perform the explanatory role for which idealism invokes it.
1. **Each makes the mind a ground of live experience, and such a ground instantiates temporality, spatiality, and substantiality** (*[[Whatever grounds an experience has its structure, encodes it, or sustains another]]*, [[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]). If the experience is the mind’s own state, that state’s structure belongs to the mind. If the mind encodes the experience, the conditions are at work in the processing. If the mind keeps a distinct experience in being, the sustaining is concrete work, and [[Concrete work incurs the conditions|concrete work incurs the conditions]].
1. **If a mind grounds or constitutes an experienced world, it therefore instantiates the conditions.** Without distinction, order, and bearing, no candidate remains for the stipulated role.
1. **∴ Idealism can relocate the conditions into a fundamental mind, but it cannot remove them from Reality.** Being fundamental settles what explains what; it does not exempt the proposed ground from the structure its role requires.

*Scope.* This is a relocation verdict rather than an incoherence one: the conditions are granted and re-housed, not removed. If an idealist wants them gone, they have to say which premise is false, among those that put the conditions in the mind, and why ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]). A separate question belongs to [[5.17 Spirituality#5.17.5 Conclusions|§5.17.5]]: whether a contentless or objectless awareness hosts no world at all.

# Chapter 10 · Rival Ultimates

## The Modal Ontological Reductio

*[[The Modal Ontological Reductio · Answering the Modal Ontological Argument|Answering the Modal Ontological Argument]] · [[10.1.1 Ontological Arguments|§10.1.1]]*

1. **Suppose that the necessary existence of the fully withdrawn maximally great being is a real possibility (◇□MGB₀).**
1. **MGB₀ is supposed to have the powers of a concrete person.** It can know, will, and act.
1. **A being with those powers must be able to exercise them.** Where it knows, wills, or acts as a concrete person, the operation requires temporality, spatiality, and substantiality, or a determinate analogue that does their work. The operation needs an order in which it unfolds, a difference that distinguishes its terms, and a subject that bears it ([[Concrete work incurs the conditions]], [[To exist is to occupy time, space, and substance]]).
1. **The supposition excludes temporality, spatiality, substantiality, and every determinate analogue.** MGB₀ is supposed to have its powers while lacking the conditions their exercise requires.
1. **MGB₀ therefore cannot exercise the powers in step 2.** The description rules out what those operations require.
1. **The candidate would both have to be able to exercise those powers and be unable to exercise them.** The contradiction holds wherever the candidate is supposed to exist, so nothing possible answers to MGB₀ (¬◇MGB₀).
1. **∴ MGB₀ so described necessarily does not exist (□¬MGB₀).** Modal duality makes the two claims equivalent.

*Scope.* This refutes the whole combination, personal powers with every condition withdrawn, not the thinner description, maximal greatness on its own.

## The Floor, Not the Ceiling

*[[The Floor, Not the Ceiling · The Ontological Inversion|The Ontological Inversion]] · [[10.1.1 Ontological Arguments|§10.1.1]]*

1. **Anselm’s criterion ranks candidates by greatness, so a candidate must first be determinate enough to enter the comparison.** *That than which no greater can be conceived* is comparative, and a comparison requires terms with content.
1. **The strict withdrawal description removes time, place, bearing, and every determinate analogue that could perform their roles.** The subtraction takes from the object itself; it isn’t merely a failure of the act of conceiving ([[3.3 Time, Space, and Substance - No Structureless Way Out#3.3.4 The Conceivability Trap|§3.3.4]]).
1. **The description supplies no determinate candidate for Anselm’s criterion to rank.** It is not the lowest member of the scale; it fails the prior condition for membership at all ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]).
1. **∴ Withdrawing the conditions cannot make a candidate greater.** The conditions are the minimum for admission, what any candidate must already instantiate to be rankable, not the ceiling of greatness or proof that anything is unsurpassable. The criterion still needs a determinate subject and an independent account of greatness.

*Scope.* The inversion applies only to the strictly withdrawn description.

## The Creation Fork

*[[The Creation Fork|Disjunction]] · [[10.1.2 The Modal-Grounding Argument|§10.1.2]]*

Can a divine mind ground creaturely possibility without a capacity for anything distinct from itself?

- **If it has no such capacity,** then it cannot ground creaturely possibility, since no creature is really possible for it.
- **If it has that capacity,** then it already admits a determinate this and that, ground and creature, really distinct from each other. Bare numerical difference will not do, since the theory needs a real grounding relation rather than two unrelated labels.

If it supplies any grounding, that grounding needs ground and creature to be really apart. That is the distinction role, needed prior to any act of creating, and it is spatiality if creator and creature stand in concrete separation ([[1.4 Three Conditions#1.4.2 Space|§1.4.2]]).

**Depends on:** [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]])

## The Three Grounds Trilemma

*[[The Three Grounds Trilemma|Disjunction]] · [[10.1.3 The Transcendental Argument for God|§10.1.3]]*

Does logic depend on God, and if it does, is that dependence necessary or contingent?

- **If logic does not depend on God,** then God isn’t grounding it. The account concedes a necessary order God doesn’t ground, and the transcendental argument is left without its conclusion.
- **If logic necessarily depends on God,** then that dependence is already a determinate structure. Whether logic is identified with divine thought, divine nature, or a necessary grounding relation, the account contains articulated content, differentiated terms, and an order from ground to grounded. The structural conditions fill roles that turn up inside the proposed ground.
- **If logic contingently depends on God,** then some divine act makes it obtain. But choosing takes alternatives to choose between, deciding takes identities to tell apart, and acting takes consequence for anything to follow. Logic is in use before it is made.

The partition is exhaustive: nondependence, necessary dependence, or contingent dependence. The first surrenders the argument; the second locates determinate structure in the proposed ground; the third presupposes that structure in the act meant to produce it. Once that structure is located, no divine mind or will has been shown to be needed to underwrite the necessity. The located structure is either concrete thinking, placed in Nature by the theorem that [[Concrete work incurs the conditions|concrete work incurs the conditions]], or Nature’s own structure or modal standing. It is no ground of logic beyond Nature.

The trilemma shows what the dependence relation between God and necessary truth requires; it doesn’t claim that theism is incoherent or that every theory within a branch is equivalent. Divine simplicity belongs to [[10.2.1 Divine Simplicity|§10.2.1]]: the identity of God with the divine attributes, which speaks directly to the necessary-dependence horn. Two questions belong to [[11.3 Aseity and Modal Standing#11.3.1 Necessity|§11.3.1]]: what divine necessity amounts to as an attribute, and what indexing omnipotence to logical possibility gives up.

**Dependency routes:** necessary- and contingent-dependence horns: [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]); closing step: [[Nature is necessary]] ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]) and [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]); concrete-thinking horn: [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## The ground fails its own preconditions

*[[The ground fails its own preconditions · The Transcendental Inversion|The Transcendental Inversion]] · [[10.1.3 The Transcendental Argument for God|§10.1.3]]*

1. **A ground of intelligibility must be determinate enough to be that ground rather than another, or rather than nothing.** The ground need not be understood by us, but it must have content of its own if the claim is about a subject at all.
1. **The strict withdrawal description denies temporality, spatiality, substantiality, and every order, difference, bearing, or analogue of them that could distinguish its alleged subject.**
1. **No determinate thing remains to perform the grounding role.** The description fixes neither one subject rather than another nor a subject rather than ∅, the withdrawal of every structured state ([[2.7 Nothing to Consider#2.7.1 Absolute Absence (∅)|§2.7.1]]).
1. **∴ The strict withdrawal description fixes no possible ground of intelligibility.** ∅ is not a possible state, so removing every condition of determinacy cannot identify a subject that grounds anything ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]).

*Scope.* The line applies to a description withdrawing all three conditions while refusing anything that could stand in for them, and to nothing weaker. Three things aren’t declared empty: a determinate atemporal ground, an analogical account that states what its proportion preserves, and a proposal on which modal truths follow from what the ground is. Any such referent is already placed as Nature’s structure or modal standing, as dependent on what it grounds, or as a configuration of Nature where it does concrete work ([[No unconditioned ground]], [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]; [[No unconditioned essence|No Unconditioned Essence]], [[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]). That placement is applied to particular descriptions in [[10.2.1 Divine Simplicity|§10.2.1]], [[10.4 What the Rivals Carried|§10.4]], and [[11.10 What Remains of God|§11.10]]. The conclusion converges with the theorem that [[The contentless God has no referent|the contentless God has no referent]], without depending on it: the strict-withdrawal premise and the conclusion run on [[2.7 Nothing to Consider|§2.7]] directly, so nothing here is borrowed from Chapter 11.

## The Nothing-to-Know Problem

*[[The Nothing-to-Know Problem|Disjunction]] · [[10.1.3 The Transcendental Argument for God|§10.1.3]]*

With nothing other than itself, is there anything for the ground to know?

- **If it knows something other than itself,** then knower and known are two. If the other thing supplies the content, the knowledge depends on it. If the ground knows other things by knowing itself, as Aquinas says of God (*ST* I.14.5), then what it knows in itself already tells one thing from another, and the content is articulated there. Relating and acting likewise take something besides the ground to relate to or act on.
- **If it knows only itself,** then knower, known, and knowing are roles within the one proposed actuality. Those roles must have determinate content; merely naming them does not establish self-knowledge. The requirement is articulation, not an inference to separable parts or a second subject. If a defense retains one simple act, it must explain how that act is really self-knowing.

Rationality doesn’t become free by being placed in a necessary being. It requires determinate known content either way, and the argument must say how that content is supplied. The dilemma concerns the ground’s possession of rational and relational predicates, not whether a first cause exists or whether logic requires grounding. Partlessness alone neither supplies the account nor rules it out.

**Depends on:** [[Any plurality has real difference]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]])

## Determination is not a limit

*[[Determination is not a limit|Disjunction]] · [[10.1.4 The Necessary Foundation Argument|§10.1.4]]*

Read as requiring a maximal foundation to shed every determination, the Argument from Limits treats determination as a defect. But the limit at issue isn’t privation, a perfection lacked, but determination: to be anything at all, even infinite fullness, is to be this and not that. Does the foundation keep its determinacy?

- **If it keeps its determinacy,** then it is a structured ground, the minimum already conceded.
- **If it renounces determinacy,** then the plenitude is ∅ under a superlative name.

On Rasmussen’s own reading, which removes only arbitrary limits and keeps every positive respect at its maximum <sup>[[Bibliography#^ref-rasmussen2019|38]]</sup>, the foundation keeps its determinacy and the first horn applies. Either way the maximal foundation is no ground beyond structure: it is structure, or it is nothing.

**Depends on:** [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]])

## A beginning needs what it would begin

*[[A beginning needs what it would begin · The Cosmological Inversion|The Cosmological Inversion]] · [[10.1.5 Cosmological Arguments|§10.1.5]]*

1. **A categorial beginning of Nature would be a transition from Nature’s absence to Nature’s presence.** This is stronger than a chronometric lower bound within Nature: it is the onset of the structural field itself.
1. **Any real transition requires ordered terms, a determinate difference between them, and something in which the transition obtains.** In the proof’s vocabulary, a transition requires temporality, spatiality, and substantiality: the when, where, and what of change (*[[Change requires time, space, and substance]]*, [[2.4 What Change Needs|§2.4]]).
1. **Those conditions jointly are Nature.** Nature names T ∧ S ∧ Φ in operation (*[[Nature is time, space, and substance]]*, [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]).
1. **If Nature began by a transition, that transition would already instantiate Nature.** Nature’s absence would be the transition’s earlier term, ordered before its presence, so temporal order would already hold where the absence was claimed ([[2.4 What Change Needs#2.4.4 Nothing Starts from Nothing|§2.4.4]]).
1. **∴ Nature has no categorial beginning.** A transition from no Nature to Nature would already instantiate what it claims to originate.

*Scope.* The line establishes that Nature has no categorial beginning. Craig and Sinclair define *begins to exist* without any prior state: e exists at a first time t, the actual world contains no timeless existence of e, and e’s existing at t is a tensed fact <sup>[[Bibliography#^ref-craigSinclair2009|39]]</sup>. The tensed clause adds absolute becoming at t but no passage from an earlier condition, so it defines a first coordinate that becomes present, and the line closes the categorial onset: whether that becoming is itself an entry into time from its absence. It concedes no first moment: time has none, since every moment comes after an earlier one ([[4.2 Time#4.2.2 Requirements|§4.2.2]]). A contingent first state is also ruled out by a second route, the adopted realization premise (the separate result [[The First-State Dilemma]], [[4.6 Singularity|§4.6]]), which an atemporal personal cause may reject without gaining a first state.

The present line doesn’t by itself establish that Nature is necessary, which the modal proof argues separately ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]), and it doesn’t touch the simultaneous-dependence burden, which asks for moment-by-moment sustaining rather than for an origin ([[10.1.6 The Divine Conservation Argument|§10.1.6]]). The condition-by-condition form, that no condition can be entered from its own absence, is argued in [[4.5 Binding of the Conditions#4.5.5 Conclusions|§4.5.5]] (*[[No Entry from Absence · The Three Changes|No Entry from Absence]]*). If a defender grants the conclusion, that defender may still press that Nature is held in being without having begun.

## The Reaper-Cause Dilemma

*[[The Reaper-Cause Dilemma|Disjunction]] · [[10.1.5 Cosmological Arguments|§10.1.5]]*

The Grim Reaper paradox schedules infinitely many possible causes, closer and closer together or one to a year through a past with no first year. Each is set to act only if no earlier one has. Put those causes back into the world. If they are real causes, they need somewhere to be, something to carry causal power, and time for it to travel.

- **Let the reapers be causes,** and their instructions still can’t all be carried out, however far apart they stand. If one acts, no earlier one did, so the one before it should have acted. If none acts, every one of them should have. The conflict lies in the instructions, not in infinity or causation as such.
- **Make them spaceless triggers instead,** and nothing travels, nothing bears the power, and no cause has been supplied on the present account. A causeless paradox cannot prove that an infinite causal past is impossible.

The reapers lose the causal-finitist inference either way. The dilemma concerns the causal-finitist use of Grim Reaper cases, not every argument for a finite past, and it runs on the productive account of causation taken here. If a reader allows idealized, non-located causes, that reader is met by the same unsatisfiable-pair diagnosis, which shows the paradox arising with no causation at all, so the contradiction lies in the stipulations rather than in an infinite causal past.

The causal finitist answers that patchwork, which recombines local items with their intrinsic powers, makes the causal arrangement jointly possible unless infinite causal histories are banned, while brute correlations are not local items and fall outside it <sup>[[Bibliography#^ref-pruss2018|40]]</sup>. But every moment comes after an earlier one ([[4.2 Time#4.2.2 Requirements|§4.2.2]]). If patchwork would fill that past with a contradiction, patchwork is what gives way.

**Depends on:** [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]]); [[Time has no first moment]] ([[4.2 Time#4.2.2 Requirements|§4.2.2]])

## The Timeless Choice Problem

*[[The Timeless Choice Problem|Disjunction]] · [[10.1.5 Cosmological Arguments|§10.1.5]]*

How can a timeless, immutable choice produce a contingent beginning?

- **If something changed between not creating and creating,** then time was already there at the point of beginning. The agent persists across a distinguishable difference, and creating stands after not-creating in the order of the effect: persistence, differentiation, and succession appear at the point of initiation.
- **If nothing changed,** then no beginning occurs in the agent’s act. To keep the effect contingent, the immutable willing must nevertheless have been able to differ, leaving an ungrounded modal contrast in the timeless picture. If it could not differ, the effect is necessary.

A transition presupposes succession; no transition either leaves the contingency unexplained or loses it. Why the whole of Nature is this one goes unexplained too ([[8.2 Contingency, Necessity, and Nothingness#8.2.1 The Principle of Sufficient Reason|§8.2.1]]), but the choice was brought in to explain a contrast of that kind. The dilemma concerns a timeless, immutable agent’s choosing to produce a contingent beginning, not whether a first cause would be personal or whether every relation of eternal dependence is incoherent.

**Depends on:** [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]])

## Nothing is exempted from the PSR at its terminus

*[[Nothing is exempted from the PSR at its terminus|Dissolution]] · [[10.1.5 Cosmological Arguments|§10.1.5]]*

The Taxicab objection charges that the PSR is dismissed the instant it reaches its own terminus, exempting the destination from the demand that powered the trip. The charge lands against any account that stops by fiat. It doesn’t land here, because nothing is exempted. Why the order is necessary has an answer: change is necessarily possible, and it requires all three conditions. What caused the order is a different demand, and it was never well-formed, since causation relates elements within an order and the order isn’t one of its own elements. Locating necessity in T, S, and Φ answers Oppy’s symmetry the same way: not by out-explaining a rival terminus, but by being what any terminus, divine or physical, would have to instantiate.

**Depends on:** [[Nature is necessary]] ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]])

**Dissolves:** the Taxicab objection, as pressed against an order whose necessity is constitutive rather than stipulated

## The Sustenance Fork

*[[The Sustenance Fork|Disjunction]] · [[10.1.5 Cosmological Arguments|§10.1.5]]*

Given God’s necessary existence, is the sufficient sustaining relation to this particular created order necessary or contingent?

- **If the sufficient sustaining relation to this particular order is necessary,** then this order is necessary with God. With it goes the claim that this order could have been otherwise.
- **If that sustaining relation is contingent,** then this order may remain contingent, even if God necessarily sustains some order. The remaining question is what explains this terminus rather than another ([[The Timeless Choice Problem]]). Under strict simplicity the alternatives are differentiated intention, brute selection, and modal collapse, set out in [[10.2.1 Divine Simplicity|§10.2.1]].

Necessarily sustaining some order supplies no third status for this particular relation: it is still necessary or contingent. Structural necessity likewise does not by itself necessitate a particular configuration. In question is the sufficient relation to this effect, not necessary existence or creator-status taken alone.

**Depends on:** [[Possible change and its conditions are one fact]] ([[8.2 Contingency, Necessity, and Nothingness#8.2.5 The Modal Collapse Objection|§8.2.5]]); [[The Timeless Choice Problem]] ([[10.1.5 Cosmological Arguments|§10.1.5]])

## The Divine Causation Trilemma

*[[The Divine Causation Trilemma|Disjunction]] · [[10.1.6 The Divine Conservation Argument|§10.1.6]]*

What causal share does God have in a natural effect?

- **If the creature is not a real cause,** then God alone produces the effect. That is occasionalism: it preserves total divine causation by surrendering creaturely causation and relocating natural order into divine willing.
- **If the creature is a real cause and God directly causes the same effect,** then God and creature are complete causes at different explanatory orders. That is concurrentism. It preserves both causes but owes a determinate account of their noncompetitive relation: what the primary cause contributes that neither displaces nor merely repeats the secondary cause.
- **If the creature is a real cause and God does not directly cause the same effect,** then God may conserve the creature and its powers while the creature produces the effect. That is mere conservationism: it preserves creaturely causation but cannot infer God’s direct production of each effect from God’s sustaining the cause.

The partition is exhaustive within the divine-causation question: the creature is either a real cause or not; if it is, God either directly causes the same effect or does not. Each branch preserves a different divine role, and none may borrow the causal conclusion of another. This classifies God’s causal share in natural effects. It neither establishes that any divine causal role exists nor settles initial creation or the bare continuation of existence.

## The Discoverability Fork

*[[The Discoverability Fork|Disjunction]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

What does the tuning optimize?

- **If it optimizes one particular sign,** then that sign counts for less the more signs there were to pick from. The fit itself is real, and local. But its evidential weight has to include every parameter, signal, method, and tradeoff the fit was selected out of.
- **If it makes the universe easier to discover,** then the standard of easier has to be settled before the measurement, not after it. The argument then gains evidence beyond life-permission. But it owes three things: that independent measure, the range of worlds this one is compared against, and how likely the result is on naturalistic, axiarchic, and theistic hypotheses alike.

Neither branch yields design from discoverability alone: the local fit is discounted by the field it was picked from, and the global claim waits on a measure fixed in advance. The dilemma doesn’t deny the reported physical sensitivity or reduce inquiry to observer selection. It separates local signal enhancement from the wider claim that the universe is tuned for scientific discovery.

**Dependency routes:** both routes: [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]]); global-discoverability route: [[A coordinated network can have an epistemic capacity no member has alone]] ([[5.4 Knowledge|§5.4]])

## The Law-Free Condition Fork

*[[The Law-Free Condition Fork|Disjunction]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

Strip the laws away. Is the same starting condition still there to compare against?

- **If it is,** then the laws are a further fact needing explanation, but explaining them isn’t yet naming an agent. If laws are additional governing facts, their presence is something further to explain. The contrast may support a law-supplying principle, but identifying that principle as a personal God requires a separate bridge from governance to agency and intention.
- **If it isn’t,** then there was never a lawless rival to compare ours against. If what a thing can do belongs to the complete condition, or if laws describe the history rather than govern it from outside, then removing the law changes the condition or leaves it incompletely described. The purported lawless alternative hasn’t been held fixed.

Either way lawfulness alone doesn’t reach a personal God: the first branch needs a further bridge from governance to agency, and the second has no lawless rival to compare against. The dilemma doesn’t decide among Humean, powers, and governing accounts of law. It fixes what each account leaves for the lawfulness argument to explain.

**Dependency routes:** constitutive-law branch: [[Nature’s basic laws are built in, not imposed]] ([[2.9 Necessity of Nature#2.9.3 Laws as Constitutive|§2.9.3]]); governing-law branch: [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]])

## The Any-Tuning Problem

*[[The Any-Tuning Problem|Disjunction]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

Is an omnipotent designer bound by the tuning that conscious life needs?

- **If the designer is bound by that tuning,** then once the aim and the laws are set, the tuning was not chosen, and it points to no chooser. If the designer chose the laws, the third case applies.
- **If the designer isn’t bound by it,** then another way was open, and the narrowness of this one does not favor a designer without an independently specified account of divine intention.
- **If the designer is bound to a range of life-permitting configurations but keeps discretion within it,** then the boundary of that range is the life-permitting constraint itself (which is exactly what the narrowness names). The designer is then bound by it, as in the first horn. Discretion may survive over which admissible profile is actual, but a selection claim about that is evidence only on the independently specified account of divine intention the second horn already found missing. The same holds if the binding is conditional on laws the designer chose: given those laws, life needs the narrow band, and the choice of these laws over others is explained only by that same intention model. Either way the narrowness isn’t what the choice explains.

Narrowness can mark a constraint or a discretionary selection. It cannot explain the chooser in both roles at once. Narrowness alone doesn’t establish a discretionary omnipotent tuner. The dilemma doesn’t exclude a Bayesian fine-tuning argument with an independently licensed comparison class.

## The Hell Is Fine Problem

*[[The Hell Is Fine Problem|Disjunction]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

On a teleological reading that calls an environment tuned for its occupants: is sustaining awareness sufficient for that judgment?

- **If sustaining awareness is sufficient,** an endless-conscious-punishment environment qualifies too. The criterion classifies both environments without establishing that either serves its occupants’ good or that longer sustenance is better tuning.
- **If sustaining awareness is not sufficient,** the further condition must be stated and defended. To certify this world while excluding hell, the account must show how that condition distinguishes them. Shared suffering alone neither supplies nor excludes every distinction of degree, distribution, purpose, or final outcome.

Bare sustenance does not distinguish benevolent provision from sustained torment. That is a limit of the specified criterion, not a ranking of environments or a refutation of fine-tuning arguments generally. In Collins’s life-permitting sense, an environment’s permitting life supplies no promise of welfare by itself. If welfare is added as the intended end, its comparison and distribution rule must be named, as with [[A greater good must be named before it justifies suffering|any greater good offered to justify suffering]] ([[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]), and then pass the distribution test ([[12.5 Theodicies#12.5.5 Skeptical Theism|§12.5.5]]). For the sets that keep endless conscious punishment, each of those rules fails ([[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]). If a branch denies endless conscious punishment, it does not supply that particular comparison with hell.

**Depends on:** [[The Any-Tuning Problem]] ([[10.1.9 The Fine-Tuning Argument|§10.1.9]])

## The Better-World Fork

*[[The Better-World Fork|Disjunction]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

Is the condition the doctrine promises a way things could be?

- **If it is,** a setting was available in which conscious beings persist without the hostility, and this one obtains instead. Tuning is then evidence that a target was hit, not that the target was good, and the step from *finely tuned* to *benevolent tuner* is left unsupported.
- **If it is not,** the doctrine names no real possibility, and the compensation that answers suffering elsewhere in the tradition is unavailable with it.

A third reply holds that what is promised is no setting at all but a relation, and so not an alternative to these constants. But the promise is of a relation someone lives in, and living in it is concrete work, done in time, space, and substance ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]). Withdraw those and no one is living in it. So the promise still names a way for conscious beings to be, and the fork asks its question of that. The fork tests the inference from tuning to a good tuner. It doesn’t touch the reported physical sensitivity, and it leaves the bare design inference where the earlier forks leave it. If on a tradition the promised condition is this same order continued, rather than a distinct setting, that tradition answers the first horn by denying that there are two settings to compare; it then owes what distinguishes them.

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## An omnipotent design should succeed at its purpose

*[[An omnipotent design should succeed at its purpose|Diagnostic]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

The target is the design hypothesis that abundant, secure, broadly distributed life is a primary intended end of an omnipotent maker. The test is teleological success: if a product is offered as evidence of an intention, it should succeed at the function that intention specifies, and an omnipotent maker cannot fail through lack of capacity. The observed outcome is instead life clinging to a vanishing margin, sustained against constant threat and extinguished with ease. Under the stated hypothesis, that mismatch counts against abundant, secure life being the product’s primary intended end. The diagnostic doesn’t determine every purpose the maker might have had, and it doesn’t by itself count against generic theism without an independently specified intention model.

## The Tuning Fork

*[[The Tuning Fork|Disjunction]] · [[10.1.9 The Fine-Tuning Argument|§10.1.9]]*

Is the present tuning built in from the start, or is it out of tune?

- **If it was built in from the start,** then the Fall was irrelevant to the tuning. The Fall changed nothing relevant to the fine-tuning inference and cannot explain the vacuum, radiation, scale, and physical precariousness the rescue was introduced to answer. The hostility, the disjoint niches, and the waste all stand as intended.
- **If it is out of tune,** then we aren’t measuring the tuned world at all, and that reading owes what changed. Measurements of the present configuration aren’t observations of the allegedly designed tuning and cannot serve as evidence for its tuner. Each answer has a different problem: a change in the constants is a physical hypothesis with no physical evidence; a biological or moral change leaves the original cosmic hostility untouched; a spiritual change does no work against physical dysteleology.

The Fall cannot both explain away the present configuration’s hostility and preserve that same configuration as evidence of benevolent tuning. Either branch fixes what kind of Fall could still be claimed ([[The Fall-Event Fork]], [[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]). The dilemma concerns the Fall as a rescue of the fine-tuning inference, not the doctrine of the Fall generally or a narrower biological, moral, or spiritual change proposed for another purpose.

## The Inside-Out Dilemma

*[[The Inside-Out Dilemma|Disjunction]] · [[10.1.10 The Psychophysical Harmony Argument|§10.1.10]]*

Take pain and the living body’s response to what hurts. Is the experience that very organization felt from within, or is it a further thing?

- **If the experience is that organization felt from within,** then there aren’t two inventories, and nothing was ever there to pair. If the interior is identical with the complete living organization specified in [[5.1 Consciousness|§5.1]], no independent mapping space is left for a selector to tune.
- **If the experience is a further thing,** then that thing is an addition inside Nature, and so is the law that links it. The additional phenomenal feature remains an item in Nature, and so does the law that links it to physical configurations: temporally ordered, differentiated, and borne. Dualism’s second substance is one more bearer inside Nature; it doesn’t supply a ground outside it.

Either way the harmony supplies no selector beyond Nature: on the first branch there is nothing to pair, and on the second the pairing stays inside Nature. The dilemma targets the inference from psychophysical harmony to a selector beyond Nature. It doesn’t prove the identity ([[5.1 Consciousness|§5.1]]) or exclude a Bayesian case built on an independently licensed comparison class.

**Dependency routes:** interior-of-the-outside branch: [[If feeling is the operation itself, the hard problem counts one operation twice]], [[No complete duplicate without feeling|No Complete Duplicate Without Feeling]] and [[Selection cannot have shaped a feeling that does nothing]] ([[5.1 Consciousness|§5.1]]); further-thing branch: [[Nature is time, space, and substance]] ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]); Bayesian scope: [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]])

## The Divine Harmony Trilemma

*[[The Divine Harmony Trilemma|Disjunction]] · [[10.1.10 The Psychophysical Harmony Argument|§10.1.10]]*

How does God’s own mind hold together?

- **If it was arranged,** then a regress begins at the point aseity is meant to stop.
- **If it follows from God’s nature and the attributes are distinct,** then their matching introduces differentiation, bearing, and ordering within God.
- **If it follows from God’s nature and the attributes aren’t distinct,** then nothing is matched to anything. Identity explains the coherence, not harmony; and identity is the strategy the harmony argument was raised against, already in use on the other side of the table, doing the same work.

Necessity explains harmony without a tuner and without luck. If it can do that for God, it cannot be refused to the naturalist. The trilemma targets the inference from harmony to a selector beyond Nature, not the coherence of divine simplicity or aseity. It neither calls God’s mental life disharmonious nor proves the identity ([[5.1 Consciousness|§5.1]]).

**Dependency routes:** comparison-class constraint: [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]]); identity parallel: [[Consciousness]] ([[5.1 Consciousness|§5.1]]); distinct-attributes consequence: [[Nature is time, space, and substance]] ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]])

## Entropy is not the Fall

*[[Entropy is not the Fall|Diagnostic]] · [[10.1.11 The Design Argument|§10.1.11]]*

The argument from decay takes the imperfections we see now as signs that things were once perfect. It does so by conflating two unrelated things. Entropy increase is a physical arrow within the order, resting on laws and boundary conditions; moral or teleological decline is a normative direction attributed to history. The conflation is what lets every vestige, inefficiency and cruelty in the biological record be reabsorbed as evidence of a prior perfect state. Nothing in a thermodynamic arrow carries a normative direction, and if a theology links one to corruption, it owes that account separately.

The reading also lacks a historical anchor: on leading estimates of when sentience arose, roughly half a billion years of metazoan suffering predate any organism that could have been the first moral agent <sup>[[Bibliography#^ref-erwinValentine2013|41]],[[Bibliography#^ref-feinbergMallatt2016|42]],[[Bibliography#^ref-ginsburgJablonka2019|43]]</sup>. Without the entropy-as-fall reading and without a historical fall to anchor it, the dysteleology cases revert to what they were before the theodicy absorbed them. They give the design inference no support, and they are evidence against any designer said to intend something better.

**Dependency routes:** structural/non-normative T: [[Possible change and the three conditions are one fact]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]); historical-anchor limb: the thermodynamic, paleontological, and population-genetic record established here

## What the Command Tracks

*[[What the Command Tracks|Disjunction]] · [[10.1.12 The Moral Argument|§10.1.12]]*

A divine command binds in virtue of something it tracks: a sanction, the good of those it protects, its relation to the one who commands, or nothing beyond itself.

- **If it tracks a sanction,** reward or punishment, then the obligation runs on aversion. It differs from a society’s fines and penalties in who enforces it, not in what kind of thing it is: hell binds because no one wants to burn. It falls under the account of moral motivation ([[5.14 Morality#5.14.3 Predictions|§5.14.3]]): consequence is one of the kinds of motivation through which a reason reaches a person.
- **If it tracks the good of those it protects,** then the command reports a claim that is there before it is spoken. The subject’s standing does the binding, and the command adds knowledge or emphasis, not ground (*[[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|A claim against harm recognizes that similar harm to others gives reasons]]*; *[[No arbitrary self-exemption|No Arbitrary Self-Exemption]]*; [[5.14 Morality#5.14.3 Predictions|§5.14.3]]).
- **If it tracks the relation to the one who commands,** not wanting to grieve or lose God, then the obligation runs on the aversion to loss that every attachment carries. It is not a sanction, but it works the same way, through aversion ([[Drive]], [[5.2 Drive|§5.2]]; [[Feeling]], [[5.3 Feeling|§5.3]]). If the relation is instead the commander’s standing to bind, a good God’s authority within a relation the addressee has reason to honor, then modified divine command theory owes the specification of what confers that jurisdiction ([[A command account must separate goodness from obligation]], [[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]).
- **If it tracks nothing beyond itself,** then nothing can say why this command binds and not its opposite. That is the first horn of Euthyphro’s question, and it is the obligation “out in the ether” that the structural account denies exists. If a morality is grounded only in the fact of command, it has no internal check against the subjects it governs ([[5.14 Morality#5.14.3 Predictions|§5.14.3]]).

On the sanction, protection, attachment, and bare-command branches the commanding will adds nothing that aversion and standing do not already supply, or it supplies an obligation that tracks nothing. Against anyone who makes harm-based claims, obligation on those branches is fully accounted for without a commanding will. The authority branch is the one modified divine command theory still owes: it must say what gives the commander standing to bind, and whom and what that standing governs ([[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]). The disjunction doesn’t show that no God exists or that no command was ever given; it shows that, on those branches, a command doesn’t supply the binding force of obligation.

## The Obligation Problem

*[[The Obligation Problem|Disjunction]] · [[10.1.12 The Moral Argument|§10.1.12]]*

Is obligation grounded in the divine will, the divine nature, or neither?

- **If obligation is grounded in the divine will,** then morality is held to a stance. It is constituted by a directed relation among commander, content, and addressee, with one asymmetrically powerful party, rather than a standard independent of every stance ([[A command account must separate goodness from obligation]], [[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]).
- **If obligation is grounded in the unchosen divine nature,** then no choice or command does the work, even if the nature is a person’s. A standard obtains independently of command, and the claim that moral authority requires a personal will is surrendered. If goodness goes in the nature and obligation in commands, as Adams has it, the first horn returns.
- **If neither grounds obligation,** then the premise that objective morality depends for its existence on God is false.

No branch supplies a ground that is both stance-independent and a commanding will. The trilemma targets the inference from moral objectivity to a personal ground. It doesn’t deny that God could command, that commands could specify obligations grounded elsewhere, or that a theistic metaethics could be stated.

## The Wrong Problem

*[[The Wrong Problem|Disjunction]] · [[10.1.12 The Moral Argument|§10.1.12]]*

Is an act wrong for the harm it does, the command it breaks, or the standard it violates?

- **If an act is wrong because of the harm it does,** then the wrong consists in what is done to a subject with stakes of its own. Welfare, agency, relationship, and exposure are the materials, and they yield claims on other agents once comparable stakes are granted comparable standing. No commander appears in the ground. The one premise that needs defending, that comparable stakes have comparable standing, is defended by the argument that [[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|a claim against harm recognizes that similar harm to others gives reasons]] ([[5.14 Morality#5.14.3 Predictions|§5.14.3]]).
- **If an act is wrong because a command forbids it,** then the wrong consists in the command being broken, whatever happens to the subject. The position must then accept that the same act, done to the same subject with the same effects, differs in moral status with the directive alone ([[A command account must separate goodness from obligation]], [[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]; [[12.4 Problems of Evil#12.4.3 Divinely Commanded Evil|§12.4.3]]).
- **If an act is wrong by an independent standard,** then the wrong consists in violating a norm that holds independently of anyone. The norm’s authority is then not derived from any agent, including a divine one, and this reading owes a reason why a standard binds agents rather than merely describing them ([[11.2 Constitution#11.2.4 Perfection|§11.2.4]]).

A fourth proposal doesn’t add a fourth ground. Say an act is wrong because it expresses a defective character. That postpones the question rather than answering it: asked in virtue of what a trait counts as a virtue, the reply names what the trait does to those affected, a standard it conforms to, or a command it obeys. Moral intuition is likewise not a candidate here, being an account of how wrongness is recognized rather than of what it consists in. The trilemma fixes where a ground can be located and shows that the familiar fourth options reduce. It doesn’t rank the horns: the cost of the command and standard branches is assessed in [[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]].

**Depends on:** [[Morality]] ([[5.14 Morality|§5.14]]); [[A claim against harm recognizes that similar harm to others gives reasons · The Claim Turned Back|A claim against harm recognizes that similar harm to others gives reasons]] ([[5.14 Morality#5.14.3 Predictions|§5.14.3]])

## The Global Census Problem

*[[The Global Census Problem|Disjunction]] · [[10.1.13 Non-Skepticism and Moral Knowledge|§10.1.13]]*

Does warrant come from a person’s own connection to the world, or from a head count of everyone in it?

- **If a local connection is enough,** then the fate of causally isolated duplicates elsewhere is irrelevant. A belief is warranted through an appropriately reliable connection to its object. Which way the global count falls isn’t a condition of ordinary knowledge, so the epistemic-bodyguard argument loses its premise.
- **If the global count is required,** then warrant depends on a census no one can take. The distribution is one the local subject cannot survey or causally track. Axiarchism or theism may explain why the distribution is favorable, but that explanation can certify the subject only after the ordering principle, its reach, and its truth-directedness are warranted without relying on the anti-skepticism they were introduced to secure.

Either way the argument doesn’t reach an ultimate protector: the local branch drops its premise, and the global branch can certify no one until the warrant it was meant to supply is secured some other way. The dilemma doesn’t settle the dispute between internalist and externalist theories of warrant, assign a measure to observers, or establish radical skepticism. It identifies the further premise required to move from possible deception to an ultimate epistemic protector.

**Dependency routes:** local-warrant branch: [[Knowledge]] ([[5.4 Knowledge|§5.4]]); global-distribution branch: [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]])

## The Debunking Counterfactual Fork

*[[The Debunking Counterfactual Fork|Disjunction]] · [[10.1.13 Non-Skepticism and Moral Knowledge|§10.1.13]]*

What would a different evolutionary history have changed?

- **If the creature itself changes,** then its stakes change with it, and the moral facts are about a different kind of creature. Its relations of exposure, dependence, and reproductive interest move together with its constitution. Its different beliefs are then no evidence of error in ours, since they answer to different stakes; whether it tracks its own stakes accurately is a separate question.
- **If only the circumstances change,** with the stakes held comparable, then the scenario can describe error, and a real empirical question is whether a different course of selection could produce it. The actual pattern, convergence where stakes are shared and divergence where access to them is damaged, counts against the debunker’s answer without proving it false.

The case gets much of its force by holding fixed what a different evolutionary course would have changed; where it doesn’t, it rests on an empirical claim the actual pattern counts against. The dilemma targets the motivating counterfactuals, not the explanationist defeat principle. It neither denies possible miscalibration nor claims that selection aims at moral truth.

**Depends on:** [[Morality]] ([[5.14 Morality|§5.14]])

## The Mathematical Tracking Fork

*[[The Mathematical Tracking Fork|Disjunction]] · [[10.1.13 Non-Skepticism and Moral Knowledge|§10.1.13]]*

What is mathematical reasoning tracking?

- **If mathematical reasoning tracks invariant structure,** then no access to a separate realm is required. Proof supplies an inferential connection to the consequences of specified axioms and operations, and application requires evidence that a concrete system realizes the relevant structure.
- **If mathematical reasoning tracks independent abstract objects,** then the access problem remains for any knower. A divine calibration proposal must specify both divine access to the objects and the contact by which a material reasoner is made reliable about them.

Structural mathematics needs no divine calibration. Only the independent-realm reading leaves an access problem, and a divine calibrator inherits that problem rather than solving it. The dilemma doesn’t establish nominalism, validate every axiom or intuition, or reduce pure mathematics to current physical application. It separates the structural mathematics for which the argument supplies an access relation from robust Platonism, which keeps an access problem no added knower solves and has to deny that every difference is a difference in something ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]).

**Dependency routes:** structural route: the Abstract Object Fork ([[2.8 Reality–Nature Identity|§2.8]]), [[The nature of anything within Nature is a feature of Nature]] ([[2.6 Three Conditions, One Change#2.6.12 The Nature of X|§2.6.12]]), and [[Whatever realizes a structure carries its theorems]] ([[3.5 What Math and Physics Confirm|§3.5]]); separate-realm route: the theorem that [[Concrete work incurs the conditions|concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]) and [[Every difference is a difference in something]] ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]])

## The Bodyguard Problem

*[[The Bodyguard Problem|Disjunction]] · [[10.1.13 Non-Skepticism and Moral Knowledge|§10.1.13]]*

Does the ground itself have the conditions it says our knowing requires?

- **If it has them,** then the connection is specified, but the ground sits inside the structure it was meant to explain. That is a revised theism, not a ground classically outside the structure.
- **If it doesn’t have them,** then it does no concrete work, by the theorem that [[Concrete work incurs the conditions|concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]). It shaped no one’s beliefs, and that is the absence of connection the explanationist principle counts as defeating. If it connects only as abstract structure does, the naturalist can claim the same connection.

The principle cannot be applied to the naturalist while its proponent’s own ground is exempted from it. The dilemma tests the theistic account’s standing to use the principle, not the principle itself. A revised theism can take the first horn without contradiction.

**Depends on:** the theorem that [[Concrete work incurs the conditions|concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## The Moral Recoil Problem

*[[The Moral Recoil Problem|Disjunction]] · [[10.1.13 Non-Skepticism and Moral Knowledge|§10.1.13]]*

What happens when the faculty God supposedly calibrated recoils at what God supposedly commanded?

- **If the recoil is unreliable here,** then the defender owes a mark that separates this case from the counterfactual examples the argument trusts, and disagreement with the source can’t be that mark.
- **If the recoil is reliable and the texts have defensible readings,** then those readings have to be defended, not assumed.
- **If the recoil is reliable and the attribution is human,** then the position remains theistic but surrenders inerrancy.

The calibration claim cannot license the faculty only when it confirms the source credited with calibrating it. It must supply that mark, defend the readings, or give up inerrancy. The trilemma states what the calibration claim commits its user to. It decides neither the explanationist principle nor any exegetical question.

## The Self-Reported Repair Problem

*[[The Self-Reported Repair Problem|Disjunction]] · [[10.1.13 Non-Skepticism and Moral Knowledge|§10.1.13]]*

If sin impairs everyone’s moral judgment, what tells an impaired judgment from a repaired one?

- **If the difference is one of degree,** then some mark of the less impaired faculty is owed. Agreement with the tradition’s own conclusions cannot be that mark. The tradition selects its clear-sighted witnesses by their having reached the position in question, so their convergence establishes reliability only if reliability was fixed independently.
- **If the difference comes from repair through grace,** then the question passes to who receives that repair, and if some sought it without receiving it, they aren’t thereby shown to have resisted.

On either branch, a report of repair is made by the faculty said to be repaired, by someone the tradition still counts as a sinner, and in the direction the framework predicted in advance. A changed output isn’t yet evidence that the instrument improved.

The intensity of the new conviction cannot supply what the report doesn’t. If an argument discounts the objector’s contrary intuition on the ground that strength of seeming tracks distortion poorly, it has given up citing strength of seeming on its own side. The dilemma doesn’t deny that moral formation is real, that conscience can be dulled by what one repeatedly does, or that conversion changes what a person sees. It doesn’t impugn anyone’s sincerity or their account of their own history. It fixes what the impairment claim can be used to establish about the standing of an objector’s judgment relative to a believer’s.

## The Aesthetic Faculty Fork

*[[The Aesthetic Faculty Fork|Disjunction]] · [[10.1.15 The Argument from Beauty|§10.1.15]]*

Is the sense of beauty a faculty aimed at beauty, or just a system that reads structure?

- **If it is aimed at beauty,** then its reach needs explaining, beyond anything an ancestor met. Its accuracy remains to be explained across domains no ancestor encountered, and the faculty should be dissociable from ordinary structure-parsing in a way not yet shown.
- **If it just reads structure,** then breadth is exactly what generality predicts. If a system parses structure, it parses fitness-irrelevant structure too, so no separate tuning is left for a designer to supply.

The spandrel argument inherits the same fork: on the general account, the by-product thesis and the world’s beauty are consequences of one fact about structured worlds and structure-responsive receivers. This addresses the capacity version, not the indicative argument from beautiful objects. It doesn’t claim that aesthetic response is fully explained.

**Depends on:** [[Art]] ([[5.15 Art|§5.15]])

## The Composer’s Contact Burden

*[[The Composer’s Contact Burden|Disjunction]] · [[10.1.15 The Argument from Beauty|§10.1.15]]*

What does composing require of the composer?

- **If the act is spread across the structure it orders,** then composing requires time, difference, and persistence. When a composer orders parts before others and weighs position against a whole, the act has a before and an after, parts that stand apart, and something that lasts from one to the next; the composer isn’t the classical timeless ground.
- **If it isn’t spread across it,** the order is in the work, not in the act, and the act’s contact with the work meets the grounding-contact trilemma ([[10.4 What the Rivals Carried|§10.4]]).

Neither branch returns the holistic reply to aesthetic evil intact. The choice fixes whether the composing role is concrete or has ceased to be composition ([[Concrete work incurs the conditions]], [[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]; the [[Grounding-Contact Trilemma]], [[10.4 What the Rivals Carried|§10.4]]). The dilemma targets that reply, not the positive argument from beauty. A revised, temporally embedded theism can take the first horn.

## The tradition warns against the inference

*[[The tradition warns against the inference|Diagnostic]] · [[10.1.15 The Argument from Beauty|§10.1.15]]*

The aesthetic argument infers from the world’s beauty to the character of what made it. It is generally advanced on behalf of a scriptural tradition that contains a developed warning against reading character from appearance. Proverbs calls charm deceitful and beauty fleeting (Prov 31:30). Ezekiel’s lament, long read as describing a primordial fall, lays the ruin to pride in beauty (Ezek 28:17). When God stops Samuel from choosing a king by his looks, appearance is contrasted with what God attends to: “they look on the outward appearance, but the LORD looks on the heart” (1 Sam 16:7). The same corpus also carries a positive theology of divine beauty, so the tradition speaks on both sides rather than forbidding the argument, and the argument draws on one strand while the other warns about people, not about the maker of a work. Independent grounds must settle how far that warning reaches, and until they do, scriptural support for the premise cannot be assumed.

*Status: this concerns whether the tradition supplies the argument’s premise, not whether the premise is true, which the other arguments of [[10.1 Arguments for a Divine Ground|§10.1]] address on other grounds. It addresses the indicative version and isn’t offered as reaching the capacity version. It takes no position on the disputed exegesis of any passage cited, and the doctrines built on these texts belong to [[12.4 Problems of Evil#12.4.2 Divinely Legislated Evil|§12.4.2]] and [[12.4 Problems of Evil#12.4.3 Divinely Commanded Evil|§12.4.3]].*

## The Natural-Reach Fork

*[[The Natural-Reach Fork|Disjunction]] · [[10.1.16 Religious Experience and Miracles|§10.1.16]]*

Could this kind of event have happened naturally?

- **If it could,** then the kind of event cannot fix its cause. The outcome-type alone cannot identify a divine cause, although the particular occurrence may still have been divinely caused ([[The outcome alone does not identify its cause]]).
- **If it couldn’t,** then that impossibility has to be proved, and proving it still only reaches *not natural*. That natural impossibility must be established rather than inferred from the absence of a present explanation. Even when established, it crosses only the natural-reach threshold; agency, source, and message remain further conclusions requiring further evidence.

Epistemic unexplainedness occupies neither horn. Both branches continue to the question of agency; neither identifies a source or message ([[The Sign–Source Dilemma]], [[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]]). Natural possibility doesn’t establish natural causation in this case, and rarity doesn’t establish natural impossibility.

**Dependency routes:** horn 1 (a shared outcome-type does not identify its token cause): [[The outcome alone does not identify its cause]]; horn 2 (impossibility must be established, not inferred from an absence of a present explanation): [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]])

## The Concreteness Ceiling

*[[The Concreteness Ceiling|Disjunction]] · [[10.1.16 Religious Experience and Miracles|§10.1.16]]*

If the case succeeds, what has it shown about the cause?

- **If the case succeeds on its own terms,** it adds an agent or act to Nature rather than establishing a ground outside it. Such a case gets its evidential force from concrete features: a recovery in a body, a wound under examination, an announced event at a place and hour, a specimen under custody, a response coordinated with a petition. If a cause is credited with producing them, it is credited with concrete work. The result is an agent within the conditions, which is a substantive conclusion and not a deflationary one ([[Concrete work incurs the conditions]], [[2.4 What Change Needs|§2.4]]).
- **If the case is asked to reach a ground outside Nature,** it loses the concreteness that carried it. Evidence about an encounter reaches no further than the encounter, and if a ground does no concrete work, it is structure: the structure of what it grounds (so it depends on it), Nature’s own structure, or Nature’s modal standing ([[No unconditioned ground]], [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]). No ground beyond Nature is left for the encounter to reach, given the account of existence the Univocity of Existence defends ([[2.8 Reality–Nature Identity|§2.8]]; [[Grounding-Contact Trilemma]], [[10.4 What the Rivals Carried|§10.4]]).

Strengthening the evidence doesn’t move the case between horns. Better records, tighter custody, and earlier specification make the first horn firmer, because each of them is a further concrete feature. The dilemma grants occurrence and may grant divine causation. It assigns no probability to any tradition, decides no question of historicity, and doesn’t claim that empirical evidence is generally powerless against a structural result. It fixes only what this kind of evidence, when it succeeds, is evidence for. A separate question, what an extraordinary event authenticates, is engaged in [[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]].

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]); *[[Existence has one sense · The Univocity of Existence|Existence has one sense]]* ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]])

## Three concessions for active power

*[[Three concessions for active power|Disjunction]] · [[10.2.1 Divine Simplicity|§10.2.1]]*

Strict simplicity faces a three-way result once creation is granted possible. What grounds the difference between alternative effects?

- **If alternative effects trace to different divine intentions or exercises,** then there is differentiated content in God and simplicity is qualified.
- **If God is intrinsically identical while the effects differ with nothing grounding the difference,** then the difference remains logically available but unexplained: a brute *this rather than that*.
- **If no real alternative obtains,** then the one necessary act has its one necessary terminus and contingent creation collapses into necessity.

None is a contradiction; each gives up something the doctrine needed to keep.

## No Third Option Between Contrastive and Empty

*[[No Third Option Between Contrastive and Empty|Disjunction]] · [[10.2.1 Divine Simplicity|§10.2.1]]*

The eminent-containment retreat holds that God’s perfections are present not as ways of being but as positive plenitude, containing without structure what creatures have in structured form. If content is really positive, it is determinate, thus and not otherwise, which is contrastive: it excludes its own privation. Does the eminent content exclude anything?

- **If it is determinate and contrastive,** then it reinstates difference and bearing under the name *eminence*, and order too wherever it is called higher than creatures or their source.
- **If it excludes nothing,** then it is ∅.

There is no positive content that is neither, because [[Every difference is a difference in something|every difference is a difference in something]] ([[2.8 Reality–Nature Identity|§2.8]]) and, on the doctrine’s own commitments, because a positive existential has a *fundamentum in re*, something in God that makes it true ([[10.2.1 Divine Simplicity|§10.2.1]]).

**Depends on:** [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]]); [[Every difference is a difference in something]] ([[2.8 Reality–Nature Identity|§2.8]]); the truthmaker premise ([[10.2.1 Divine Simplicity|§10.2.1]])

## Silence or Speech, Not Both

*[[Silence or Speech, Not Both|Disjunction]] · [[10.3.2 Neoplatonism|§10.3.2]]*

Strict apophasis preserves the One’s transcendence by withdrawing every predicate, including the predicate of being a ground. Is a determinate grounding relation asserted?

- **If no determinate grounding relation is asserted,** then there is no claim about the One here to refute, but nothing has been said either.
- **If emanation, sourcehood, or dependence are retained as determinate claims,** then they incur the burdens of a ground: a direction of dependence between terms that differ, and a relation that really obtains.

The One cannot both stand as a structured ground and decline every predicate that would make it one.

## The Value-Contribution Fork

*[[The Value-Contribution Fork|Disjunction]] · [[10.3.5 Axiarchism|§10.3.5]]*

What work does goodness do in making one configuration real rather than another?

- **If value describes the configuration,** then calling a configuration good records its value once subjects, stakes, or stance-independent value facts are already in place. The description doesn’t select or actualize what it describes.
- **If value disposes Nature toward the configuration,** then impersonal axiarchism remains a live rival to personal selection. It must specify whether the value–actuality relation necessitates, weights, or constrains outcomes; because that relation is real, it is a feature of Nature rather than a source prior to it.
- **If value supplies a reason for a chooser,** then the chooser is a further posit that brings its own burdens. The chooser must be established independently, and its recognition, selection, and actualization of the good incur the relations of knowing, acting, and grounding that the personal hypothesis adds.

No branch places goodness before Reality. The trilemma doesn’t decide whether stance-independent value facts exist, whether a value–actuality relation can explain, whether this configuration is favored, or whether axiarchism outranks theism. It identifies the work assigned to goodness and distinguishes an internal impersonal principle from a personal extension.

**Dependency routes:** descriptive route: none; dispositional route: *[[Reality, Nature, and the universe are one]]* ([[4.9 Synthesis|§4.9]]) and [[Possibility precedes probability]] ([[2.9 Necessity of Nature#2.9.5 Possibility Precedes Probability|§2.9.5]]); chooser route: [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]) and the theorem that [[Concrete work incurs the conditions|concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## Grounding-Contact Trilemma

*[[Grounding-Contact Trilemma|Disjunction]] · [[10.4 What the Rivals Carried|§10.4]]*

What does an ultimate ground supply that Nature doesn’t already?

- **If it supplies only abstract or atemporal grounding content,** then it is an abstract structure within Nature, not a ground beyond it. If it is invoked to explain concrete actuality, it either depends on the configurations it was meant to ground or is Nature’s own structure or modal standing ([[No unconditioned ground]], [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).
- **If it is concrete, or does concrete work,** then it is time, space, and substance (T, S, and Φ) in determinate operation. Neither route adds an independently constituted item to Nature.
- **If it supplies neither determinate content nor a determinate grounding relation,** then it supplies no ground at all.

The direct Thomist identification of classical *ipsum esse subsistens* with □(T ∧ S ∧ Φ) cannot be sustained while the classical type-level denials remain intact. Retaining determinate analogical content yields a proposal about abstract grounding within Nature, not a second source behind it. Dropping the denials yields a revised aspect of Nature.

**Dependency routes:** exhaustiveness of the three horns: by construction (the role attributed to the proposed ground is concrete in bearer or operation, atemporal with only order, difference, and bearing, or unspecified); *[[A ground has each condition, stands in for it, or lacks it]]* ([[3.6 What the Convergence Shows#3.6.5 Sorting Rival Grounds|§3.6.5]]) sorts the same candidates condition by condition and is diagnostic; abstract or atemporal grounding: [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]), [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]) and [[No unconditioned essence|No Unconditioned Essence]] ([[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]); concrete ground: [[To exist is to occupy time, space, and substance]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]) and [[Reality is Nature]] ([[2.8 Reality–Nature Identity|§2.8]]); concrete operation: the theorem that [[Concrete work incurs the conditions|concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); no determinate ground: [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]])

## The Unselected Disjunct

*[[The Unselected Disjunct|Disjunction]] · [[10.4 What the Rivals Carried|§10.4]]*

What burden is a list of undefended options supposed to discharge?

- **If the burden is existential (that some workable account exists),** the disjunction may discharge it, provided at least one member is specified enough to be tested and is consistent with the position’s other commitments. Neither can be established of a member that remains unspecified.
- **If the burden is a consequence every member shares,** it follows validly by reasoning by cases without selecting a branch; that is not in dispute here.
- **If the burden is specific to one member (a commitment, a mechanism, a particular resolution not shared by the others),** the disjunction doesn’t discharge it. If a defender relies on that resolution, that defender has selected the member and owes what it requires, rather than the confidence distributed across the set.

A list can establish only what its members jointly entail or that a specified live member exists. It cannot borrow one member’s solution while leaving that member and its cost unselected. The dilemma doesn’t deny that confidence in mutually exclusive candidates aggregates as ordinary credence, require a defender to settle every internal question, treat unresolved options as failure, or deny that a plurality of live accounts can be a sign of a healthy research program. It fixes only what a disjunction may be cited *for*: a bare list of options, a warranted disjunction with a shared consequence, and reliance on one member’s distinctive consequence are three different things, and only the last incurs that member’s burden.

# Chapter 11 · Reclaiming Greatness

## The Discriminating-Content Burden

*[[The Discriminating-Content Burden|Disjunction]] · [[11.2 Constitution#11.2.1 Simplicity|§11.2.1]]*

Several predicates can share one truthmaker without dividing it into parts, so predicative plurality doesn’t by itself refute simplicity. Where the perfections are also identified with one another and with the essence, and each is necessary, modal co-extension can’t be what makes them one ([[2.6 Three Conditions, One Change#2.6.9 Three Readings, One Nature|No-Surplus]]). What distinguishes the meaning of “wise” from the meaning of “good” if both apply to God in every possible case? Does the virtual distinction supply that difference in content (*hyperintensional specifying content*)?

- **If it supplies that content,** it concedes determinate structure of some kind ([[10.2.1 Divine Simplicity|§10.2.1]], Eighth): not composition, and not yet T, S, or Φ as the proof derives them.
- **If it supplies none,** the identities are uninformative and the predicates differ only in the speaker.

Dissolution follows only where every such content is denied and no alternative truth conditions are supplied, while the identities and the distinct inferential profiles are both retained.

**Depends on:** [[Necessary co-extension is uninformative]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]) and [[10.2.1 Divine Simplicity|§10.2.1]]

## Cardinality presupposes distinguishability

*[[Cardinality presupposes distinguishability|Diagnostic]] · [[11.2 Constitution#11.2.2 Unity|§11.2.2]]*

*One* is a cardinality claim, and a cardinality claim presupposes distinguishability: if there were a second, it would be determinately nonidentical to the first. That much holds for any plurality, and it leaves open what grounds the nonidentity ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]). Location, temporal trajectory, and material constitution are ordinary positive grounds, and a thisness is a proposed nonqualitative one; since structure tells things apart, any positive individuator belongs to the complete differentiating structure. Simplicity secures *exactly one* by removing what *exactly two* would ordinarily have needed, which buys uniqueness by converting the count into a transcendental consistent with no determinate count of the kind. The numerical uniqueness of the frame follows deductively from the theorem that what tells things apart is structure. A second with nothing to tell it apart gives *this* nothing to apply to, and there is no second ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]).

**Depends on:** [[Any plurality has real difference]] and [[What tells things apart is structure]] ([[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]])

## Unboundedness requires a dimension

*[[Unboundedness requires a dimension|Disjunction]] · [[11.2 Constitution#11.2.3 Infinity|§11.2.3]]*

Infinity is unboundedness along a dimension, so the predicate carries content only where there is something for it to range over. The classical God is specified as having no magnitude, no number, no parts, and no degrees, which withdraws every dimension at once. Where can the doctrine relocate infinity?

- **If it reads infinity negatively, as unreceived *esse*,** it says that God’s being isn’t received from anything. That is content, but it names no dimension, so nothing in it is unbounded.
- **If it reads infinity positively, as an intrinsic mode,** it secures the content by seating infinity within an ordering of degree, and holds it compatible with simplicity only through a distinction that concedes structure.

The first keeps a meaning and loses the infinity. The second keeps the infinity and restores a dimension. In the respect the structural account secures, only one thing is bounded by nothing outside: the conditions within which bound and measure are defined.

**Depends on:** [[The Discriminating-Content Burden]] ([[11.2 Constitution#11.2.1 Simplicity|§11.2.1]]) and [[Nothing never was and never could be]] ([[2.7 Nothing to Consider#2.7.2 Nothing Isn’t an Option|§2.7.2]])

## Maximizing leaves no bearer

*[[Maximizing leaves no bearer|Disjunction]] · [[11.2 Constitution#11.2.4 Perfection|§11.2.4]]*

Perfect-being theology fixes each attribute by maximizing a great-making property, and two demands fall on that method without being met together. First, where is the standard of greatness located?

- **If by reference to the bearer,** *great* means whatever the bearer is like, and nothing more is known of the bearer until something else fixes which features count ([[11.9 Moral Act#11.9.1 Benevolence|§11.9.1]], Q7).
- **If by reference to a standard,** the standard is a structural fact about what greatness is, and the bearer is an instance of it rather than its source.

Second, the maxima must compose. The surveyed reconciliations compose them only by relaxation or contested clarification, carrying the bearer further from what the method was built to deliver. Maximal degrees are specifiable only for some great-making properties, so the method selects the maximizable rather than the great-making, and run to completion it yields an attribute set whose structural conditions the bearer is defined as lacking.

The consequence for the modal ontological argument is strictly conditional: if no being could have the whole bundle at once, the possibility premise is blocked and the S5 inference doesn’t run. Objections to the broad classical bundle don’t by themselves reach the narrower maximal greatness Plantinga defines.

**Depends on:** [[Greatness]] ([[11.1 Greatness|§11.1]]) and [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]])

## What makes the comparison possible isn’t one of the things compared

*[[What makes the comparison possible isn’t one of the things compared|Diagnostic]] · [[11.3 Aseity and Modal Standing#11.3.1 Necessity|§11.3.1]]*

To ask whether a being exists *necessarily*, we ask whether it exists in every possible world. That puts the being among the things we check across worlds. Defining it as what makes the comparison possible in the first place hasn’t yet given us a being whose existence we can check that way. The range of possibilities itself requires differentiation among alternatives, modal relations among them, and a domain or bearer of modal content, and calling those three roles space, time, and substance is a substantive identification resting on separate arguments rather than a reading off the roles.

Two results then follow negatively and hold on their own: read as the bare negation of dependence, aseity doesn’t perform the grounding the doctrine assigns it, and agent-authored modality faces a presupposition problem. The claim isn’t that nothing else is invariant, but that any invariant entity is an occupant of the conditions, an abstraction of Nature, Nature’s own structure or modal standing, or dependent on what it is said to ground. If someone holds that a ground differs from that structure only by subsisting, that person gives up what [[10.2.2 Via Negativa|§10.2.2]] sets out. There is no invariant ground beside or behind the field to choose between.

**Depends on:** [[Possible change and the three conditions are one fact]] ([[2.6 Three Conditions, One Change#2.6.6 Read as Possibility|§2.6.6]]); [[Reality is Nature]] ([[2.8 Reality–Nature Identity|§2.8]]); [[To exist is to occupy time, space, and substance]] and [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## Timeless or Everlasting

*[[Timeless or Everlasting|Disjunction]] · [[11.3 Aseity and Modal Standing#11.3.2 Eternity|§11.3.2]]*

Is God beyond time or through all of it?

- **If timeless,** God stays beyond the temporal manifold, and the doctrine’s relational predicates (knowing creatures, acting in history, answering prayer) name concrete work wherever they are more than words, and such work has a when ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]).
- **If everlasting,** God is affected by and responsive to what occurs at each moment, and so stands within the temporal manifold as a configuration within Nature, without classical exterior aseity ([[11.1 Greatness|§11.1]]).
- **If timeless without creation and in time from creation on** (Craig), God ends up where the second branch puts him, within the temporal manifold. The timeless state has nothing happening in it, so it does no work, and creation can’t come from it ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

The doctrine splits along a structural incompatibility, each branch giving up part of what the unified doctrine had wanted.

## A timeless life must say what living all at once means

*[[A timeless life must say what living all at once means|Disjunction]] · [[11.3 Aseity and Modal Standing#11.3.2 Eternity|§11.3.2]]*

The Boethian formula keeps *life* inside it. Read as modifying an extent, it has nothing left to modify once every dimension for tracking extent is withdrawn; read as a *sui generis* mode, it owes the positive content its *at* carries. Relational predicates (knowing creatures, acting in history, answering prayer, holding in being from moment to moment) still need ordered asymmetry: *simultaneous with* is a relation, and the B-theory’s tenseless before-and-after relations remain T rather than escaping it.

Nor does the classical pairing survive loosening: strict atemporality entails intrinsic immutability, not conversely, so admitting intrinsic change refutes atemporality while relaxing either doctrine leaves the other without its main support. Does a timeless model’s contact with the temporal order do concrete work?

- **If it does,** it incurs the conditions there.
- **If it does none,** it is structure: the structure of what it is said to ground, and so dependent on it, Nature’s own structure, or Nature’s modal standing ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

It does not yet follow that eternity is to be identified with T’s modal status.

**Depends on:** [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## Acting Without Changing

*[[Acting Without Changing|Disjunction]] · [[11.3 Aseity and Modal Standing#11.3.3 Immutability|§11.3.3]]*

Suppose a strictly immutable God brings about a changing world. Is creation a change?

- **If it is,** something must undergo it. God cannot change, and before creation nothing else exists to be changed.
- **If it is not** (*creatio non est mutatio*, pure dependence on an invariant will), free creation still allows a God-alone world, where nothing changes at all. Necessarily, something changes ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]), so Reality could not be that way. Set that result aside, and such a world either makes change impossible (contradicting the necessary possibility of change, [[2.3 Necessary Possibility of Change|§2.3]]; [[3.1 Change Is Necessarily Possible - From Every Angle#3.1.3 Whatever the Ground, It Has to Be Possible|§3.1.3]]) or keeps it possible, with the time, space, and substance it requires ([[2.4 What Change Needs|§2.4]]), while leaving one invariant cause to yield creation in one case and none in the other ([[10.2.1 Divine Simplicity|§10.2.1]]). If God had to create, there is no God-alone world, and no choice whether to create ([[11.7 Agency#11.7.1 Omnipotence|§11.7.1]]). Once creatures exist, a relation-invariant God holds at most one fixed eternal act rather than any shift from withholding to intervening.

Neither branch explains how change begins from a strictly immutable source or how a relation-invariant agent changes anything inside history.

**Depends on:** [[Change is necessarily possible]] ([[2.3 Necessary Possibility of Change|§2.3]]); [[Necessarily, something changes]] ([[2.9 Necessity of Nature#2.9.1 The S5 Pipeline|§2.9.1]]); [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]]); [[Three concessions for active power]] ([[10.2.1 Divine Simplicity|§10.2.1]])

## “Unchanging” names three claims with three burdens

*[[“Unchanging” names three claims with three burdens|Diagnostic]] · [[11.3 Aseity and Modal Standing#11.3.3 Immutability|§11.3.3]]*

Invariance of character or essence, strict absence of intrinsic change, and invariance of the structural conditions are three different claims, carrying three different burdens. The doctrine’s force has depended on their traveling under one word. Each claim has its own outcome. A character can stay constant in someone who changes. A God with no intrinsic change either does concrete work, and incurs the conditions at it, or does none, and is Nature’s own structure. Only the invariance of the conditions themselves belongs to Nature as a whole.

**Depends on:** [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## Being heard needs a hearer

*[[Being heard needs a hearer|Diagnostic]] · [[11.3 Aseity and Modal Standing#11.3.4 Impassibility|§11.3.4]]*

Love without intrinsic affective change is the classical proposal, and a real dispute remains over whether willing another’s good suffices for perfect love or whether receptivity is essential. What the relocations give up can be stated. Petitionary prayer needs a recipient whose receiving is part of the prayer’s structure; if the receiving moves into an eternal plan, *being heard* must be supplied there or lost. Dependence of the answer on the petition isn’t hearing, as a thermostat’s output depends on the room without hearing it, and on the classical account the dependence runs from God’s knowledge to the prayer. The Cross needs a suffering of the person, which classical impassibilism places in the human nature, a live proposal rather than a second sufferer; its burden is how the one person suffers with the divine nature unaltered.

**Depends on:** [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]])

## Awareness needs a by and an of

*[[Awareness needs a by and an of|Diagnostic]] · [[11.4 Cognition#11.4.1 Awareness|§11.4.1]]*

One burden is earned universally and survives every refinement: awareness has to be awareness *by* something and *of* something, with a determinate distinction between subject and content and with a bearer, and this holds even where knower and known are numerically one and every content is simultaneous. That much doesn’t yet establish a temporal interval or a spatial manifold in the awareness’s operations; its operating already gives it a when and a what ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), and, as operative succession inside one bearer, a where ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]], with the premise that formal descriptions depend on operative work, [[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]).

The heavier roles enter conditionally instead, each with its own trigger. Attention incurs temporal ordering if it modulates as its object varies. Second-personal awareness incurs distinct relational poles and a standpoint. Awareness incurs persistence in its bearer if it is realized as an ongoing cognitive process.

The classical account can decline a metric interval and a spatial manifold, but only by holding divine awareness as non-modulating self-cognition. The conditions still hold at that awareness, and the reply owes an account of how absolute simplicity supports determinate content rather than bare identity. The analogical defense doesn’t relieve that debt, since analogy obtains only where structure is shared with the creaturely paradigm, and the shared structure is what the paradigm consists in.

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), with [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]) and [[Formal descriptions depend on operative work]] ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]); [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]])

## The Foreknowledge Problem

*[[The Foreknowledge Problem|Disjunction]] · [[11.4 Cognition#11.4.2 Omniscience|§11.4.2]]*

If God’s past belief about a creature’s act is infallible and fixed, which commitment of the classical bundle gives way so that the creature can do otherwise?

- **If Molinism adds middle knowledge,** it incurs two burdens: the counterfactuals of freedom owe a ground antecedent to the acts, and God’s choice of circumstances settles every free act in advance ([[11.7 Agency#11.7.4 Sovereignty|§11.7.4]]).
- **If Ockhamism makes the past belief soft,** the belief depends on the creature’s act, where the classical bundle holds that God’s knowledge causes things and isn’t caused by them (*ST* I.14.8).
- **If atemporalism removes the *fore*,** nothing in the bundle is given up, and the problem returns without the word. A timeless belief that can’t be wrong is no easier for the creature to make otherwise than a past one. Q1 also questions how a timeless knower meets each moment.
- **If open theism leaves the future open,** exhaustive foreknowledge goes.

The dilemma is a real tension in the doctrine, and these are the four standard ways to relieve it given the classical bundle. None of the four both keeps the bundle and answers the problem.

## Nothing Left for Nature

*[[Nothing Left for Nature|Disjunction]] · [[11.4 Cognition#11.4.2 Omniscience|§11.4.2]]*

If God determines all facts, what fact does nature determine?

- **If every fact is already determined,** nature is only a label for what is settled.
- **If some fact is left for nature to determine,** the claim to determine all facts gives way.

- **If God and nature each determine the whole of it,** as first cause and second cause (Aquinas, *ST* I.105.5), the question is what the first cause does. If God’s part is concrete work, the fact is settled by it, and nature carries it out. If God’s part is only that the creature depends on him, nothing on his side settles this fact rather than another ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

The third branch comes back to one of the first two. Either half can be kept. The other half does not survive.

## Omniscience is reflexive

*[[Omniscience is reflexive · Closing the Loop|Closing the Loop]] · [[11.4 Cognition#11.4.2 Omniscience|§11.4.2]]*

1. If God is omniscient, God knows every truth.
2. If God is omniscient, *God knows every truth* is itself true.
3. Therefore, if God is omniscient, God knows that God knows every truth.
4. Knowing that one knows requires the knowing to take its own act and its fit to the truth as determinate content.
5. Therefore, divine omniscience includes reflexive self-knowledge, which requires articulation among knower, known, knowing, and fit.

This does not require a second act, temporal succession, or separable parts. It requires the one act to answer to those differences. If nothing in divine cognition does, God does not know the truth that God is omniscient; if something does, divine cognition is not wholly without internal articulation. A defense of simplicity can retain one actuality, but that actuality answers to a differentiation, and the differentiation concedes determinate structure of some kind, whether or not it amounts to composition ([[10.2.1 Divine Simplicity|§10.2.1]], Eighth).

**Depends on:** the subject–content articulation established in [[11.4 Cognition#11.4.1 Awareness|§11.4.1]] and the scope of omniscience over every truth

## The order belongs to what is known, not to the knower

*[[The order belongs to what is known, not to the knower|Disjunction]] · [[11.4 Cognition#11.4.2 Omniscience|§11.4.2]]*

Even on the strict timeless reading, omniscience ranges over temporally ordered content: the known includes what happens before and after what else. That ordering belongs to the scope of the knowing, not to the mode of the knower, and doesn’t by itself place the knower in time. Does the knowing register the ordered content it knows?

- **If it registers the ordered content,** it is concrete work and stands in the conditions at that work ([[2.4 What Change Needs|§2.4]]).
- **If it registers nothing,** it does no concrete work and is structure (the Univocity of Existence, [[2.8 Reality–Nature Identity|§2.8]]).

The pressure runs from the knowing to the knower, not from the content. On either branch the knowing is real only within the conditions.

**Depends on:** [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); *[[Existence has one sense · The Univocity of Existence|Existence has one sense]]* ([[2.8 Reality–Nature Identity|§2.8]])

## Set-apartness is a relation before it is a perfection

*[[Set-apartness is a relation before it is a perfection|Disjunction]] · [[11.5 Intrinsic Value#11.5.1 Holiness|§11.5.1]]*

The doctrine holds two strands together, and they come due differently. Which strand does *holy* carry?

- **If set-apartness,** *holy* is contrastive: it marks the holy off from the common in some particular way. If what is set apart does concrete work, it stands in time, space, and substance at that work; if it does none, the difference is structure, not a holy being. The tradition’s own sacred inventory is built of positions, intervals, and bearers (sacred ground, sacred season, consecrated object). Withdraw every way in which the holy differs, and what remains isn’t maximum distinction but indistinction with the word laid over it.
- **If intrinsic purity,** the relational demand lapses and a specification demand takes its place: what the purity consists in, and what ties it to value. That demand is answerable, and the answers available supply a paradigm determinate enough to be resembled in stated respects.

Either strand can be held. The four pressures don’t turn up a way of holding either one that doesn’t draw on the conditions it was introduced to do without.

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]); *[[Existence has one sense · The Univocity of Existence|Existence has one sense]]* ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]])

## The Blessedness Trilemma

*[[The Blessedness Trilemma|Disjunction]] · [[11.5 Intrinsic Value#11.5.2 Beatitude|§11.5.2]]*

If God desires creaturely goods, and some are finally unattained, which of universal love, complete blessedness, and invariance goes?

- **If universal love and complete blessedness are kept,** then invariance relaxes. Divine well-being answers to creaturely outcomes.
- **If universal love and invariance are kept,** then love is no longer desire. Some loved goods go unattained without diminishing blessedness, which requires a non-desire account of love.
- **If complete blessedness and invariance are kept,** then creature-directed love narrows. Creaturely attainment contributes nothing to divine well-being.

Under the desire-satisfaction model, no branch keeps universal love, complete blessedness, and invariance together without revising what at least one of them means. The trilemma is conditional on that model, universal love, and some willed goods going finally unattained; if a doctrine rejects any of the three, the trilemma doesn’t reach it, but the doctrine owes the alternative account invoked (immutability, [[11.3 Aseity and Modal Standing#11.3.3 Immutability|§11.3.3]]; impassibility, [[11.3 Aseity and Modal Standing#11.3.4 Impassibility|§11.3.4]]).

## Operation must be tellable from standing

*[[Operation must be tellable from standing|Disjunction]] · [[11.6 Life|§11.6]]*

Classical theology defines life as immanent operation, activity proceeding from and remaining within the agent. On the minimal reading, *living* adds to *existing* only where that operation has its own content and a bearer, distinguishable from the bare standing of the essence. Is divine operation distinguishable in real content from the subject’s simply being what it is?

- **If it is distinguishable,** it is an exercise the subject performs. It supplies the specifying content that an identity between necessary things owes, and it incurs the structural conditions as concrete work ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]; for work inside one bearer, [[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]], with [[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]]). On the richer reading, responsive, attentive, or creature-directed life differentiates states, runs in order, and is sustained through them, and those are the structural conditions themselves.
- **If it isn’t distinguishable,** *the living God* means no more than *the existing God*.

No single reply answers both readings: securing aseity takes the second branch, while securing responsive life takes the conditions on.

**Depends on:** [[No Third Option Between Contrastive and Empty]] ([[10.2.1 Divine Simplicity|§10.2.1]]); [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), with [[Each condition brings the other two]] ([[2.6 Three Conditions, One Change#2.6.7 Read as Law|§2.6.7]]) and [[Formal descriptions depend on operative work]] ([[2.6 Three Conditions, One Change#2.6.1 Three Conditions, One Nature|§2.6.1]])

## The Creation Trilemma

*[[The Creation Trilemma|Disjunction]] · [[11.7 Agency#11.7.1 Omnipotence|§11.7.1]]*

If one simple, unchanged act produces contingent rather than necessitated effects, what explains why this effect comes about rather than another? Call each possible outcome a *terminus* of the act.

- **If different termini answer to different content in the divine intention or act,** strict simplicity has admitted differentiation.
- **If nothing on the divine side grounds which terminus obtains,** the selection is brute and gives up contrastive explanation. As a selecting act that issues in a created order, it does concrete work and incurs the conditions at the act ([[2.4 What Change Needs|§2.4]]); atemporal and doing none, it is structure ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).
- **If there are no real alternatives,** the necessary act fixes its terminus and modal collapse follows.

The earned result isn’t that Pure Act is verbally incapable of action. Active power with contingent effects forces strict Pure Act into differentiation, modal collapse, or a brute selection that stands within the conditions.

## The Eternal-Truths Dilemma

*[[The Eternal-Truths Dilemma|Disjunction]] · [[11.7 Agency#11.7.1 Omnipotence|§11.7.1]]*

Is logical necessity a condition on divine power, or does divine power extend to the modal structure itself <sup>[[Bibliography#^ref-leftow2012|44]]</sup>?

- **If logical necessity conditions divine power,** the deepest modal facts aren’t products of divine activity. The doctrine keeps coherence by surrendering scope.
- **If divine power extends to the modal structure,** any exercise of power presupposes conditions that are themselves the products of an exercise. The doctrine keeps scope only by relying on a self-grounding it hasn’t made structurally tractable.
- **If logical necessity rests on what God is, not on anything God does,** power doesn’t reach it here either. If that ground does no work, it is Reality’s own modal standing (Q5; [[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

No branch keeps both coherence and full scope.

## Using power makes this happen, not that

*[[Using power makes this happen, not that|Diagnostic]] · [[11.7 Agency#11.7.1 Omnipotence|§11.7.1]]*

Power consists in actualizing this rather than that. If active power has no this-rather-than-that for the act to actualize, it keeps the term while removing the modal contrast the term consists in. Read as production without transition, *creation* is nearer a primitive of divine doing than the analyzable causal relation *cause* names, and the analogical defense registers that distance rather than closing it. Carrying influence runs through a bearer, and if a divine essence is specified only as ground, it hasn’t thereby been given one under another name.

**Depends on:** [[Change requires time, space, and substance]] ([[2.4 What Change Needs|§2.4]])

## The Causal-Role Dilemma

*[[The Causal-Role Dilemma|Disjunction]] · [[11.7 Agency#11.7.2 Causality|§11.7.2]]*

Which causal role does the theology claim when it says God creates, intervenes, or answers prayer?

- **If God is only a final cause,** God explains why an ordered process tends toward its end, but final causation doesn’t by itself supply the productive act by which a world begins, a contingent effect obtains, or a petition is answered.
- **If God is also an efficient and responsive cause,** God differs between not-yet-responding and responding, and acting through changing states is concrete work: all three conditions are in place at the operation ([[2.4 What Change Needs|§2.4]]).

An unchanged final cause can’t carry the efficient-causal and personal functions the theology also assigns; a cause that carries them through changing states does concrete work; an unchanged one owes what makes this effect obtain because of it rather than merely obtain alongside it (Q4, Q6).

## The Creator-Relation Trilemma

*[[The Creator-Relation Trilemma|Disjunction]] · [[11.7 Agency#11.7.2 Causality|§11.7.2]]*

If a simple, atemporal God brings about a reality really other than itself, how does God stand to the created term?

- **If created reality is external to God,** creatorhood is a real outward relation: the directed relation the preceding questions analyze.
- **If created reality is within God,** creaturehood becomes a differentiation or modification in divine reality, pressing against simplicity and the Creator–creature distinction.
- **If the relation is real only on the creature’s side,** *God creates* means one of two things. If God keeps the creature in being, that is concrete work and incurs the conditions. If God does no such work, nothing on God’s side creates, and only the creature’s dependence is left ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

A really other creation can’t be related to a simple, atemporal God without either restoring a structural relation or withdrawing the positive content of creation. That isn’t because creatures make an infinite God quantitatively larger; infinity isn’t a quantity.

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## Pure act owes an agency-making difference

*[[Pure act owes an agency-making difference|Diagnostic]] · [[11.7 Agency#11.7.2 Causality|§11.7.2]]*

Concrete actualization differentiates a realized condition from what preceded it; strict Pure Act contains no such transition. That fact doesn’t by itself disprove atemporal agency. It divides the familiar routes: alternative-possibilities accounts require live modal contrast, while compatibilist and actual-sequence accounts ground agency in a reasons-responsive process issuing in action. Strict Pure Act supplies neither. A proposed atemporal agency therefore owes a distinct account of what makes the one eternal fact an act or choice rather than the static entailment of effects from essence.

**Dependency routes:** concrete actualization: [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); concrete bearer: [[To exist is to occupy time, space, and substance]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## To respond is to be affected by the other

*[[To respond is to be affected by the other|Diagnostic]] · [[11.7 Agency#11.7.3 Interaction|§11.7.3]]*

Not every relation is reciprocal, and an asymmetric grounding relation isn’t incoherent merely for lacking mutual alteration. The stronger burden attaches to responsive interaction: answering, grieving, relenting, and second-personal encounter require the creature’s condition to matter to God. A mixed relation (real only on the creature’s side) can preserve dependence without that responsiveness, but it then revises what the devotional predicate appeared to promise.

**Depends on:** [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## The Decree Trilemma

*[[The Decree Trilemma|Disjunction]] · [[11.7 Agency#11.7.4 Sovereignty|§11.7.4]]*

If God’s eternal decree determines every event, how does a creature freely do what God decreed it would do?

- **If compatibilism keeps the comprehensive decree and a freedom fit for responsibility,** the decree determines every sinful act, so the free-will defense is unavailable, since it needs the creature’s alternative possibilities. The decree stands as what settles evil.
- **If libertarianism keeps alternative possibilities,** it gives up the comprehensive decree.
- **If Molinism keeps both through middle knowledge** (God’s knowledge of what each free creature would do in any circumstance), it incurs two debts. First, it owes what makes a *would* true of an unmade choice—the grounding problem <sup>[[Bibliography#^ref-hasker1989|45]]</sup>. Second, choosing which circumstances to create, knowing every outcome in advance, settles evil as surely as a decree does.

- **If God causes the whole act and nothing in God settles which act it is,** the creature is free, and the decree decides nothing. It records what the creature does.

None of the four both keeps the full classical bundle and answers the question.

## Governing requires a domain

*[[Governing requires a domain|Diagnostic]] · [[11.7 Agency#11.7.4 Sovereignty|§11.7.4]]*

Governance is a relation to a domain, and each element of it has to be determinate. Exercised through knowing and causing, sovereignty inherits the burdens of both ([[11.4 Cognition|§11.4]], [[11.7 Agency#11.7.2 Causality|§11.7.2]]), and a relation isn’t a more comprehensive form of governing merely because it is left primitive. Decree and execution have to make a determinate pair: an eternal decree with a temporal execution needs full content in both terms, and the *one act* formula joins them in words rather than in structure. Election has to discriminate from-among, and the attempt to constitute sovereignty without a position sets aside the choosing-among that election asserts, while the believer’s sense of having been chosen depends on a prior class to have been chosen from.

The modal frame operates as a condition on governance rather than as its product, since the deepest structural facts are subject to no one’s decree. And decree and creaturely freedom have to hold together without flattening either. Compatibilism gives up the creature’s alternative possibilities, libertarianism gives up the comprehensive decree, and Molinism keeps both and still owes what makes a *would* true of an unmade choice; concurrence, on which God acts through creatures rather than around them, keeps the verb by leaving *through* unexplained.

**Depends on:** [[Pure act owes an agency-making difference]] ([[11.7 Agency#11.7.2 Causality|§11.7.2]]) and [[To respond is to be affected by the other]] ([[11.7 Agency#11.7.3 Interaction|§11.7.3]])

## The Present Trilemma

*[[The Present Trilemma|Disjunction]] · [[11.8 Reach and Contact#11.8.1 Presence|§11.8.1]]*

Is God here, right now?

- **If in some places and not others,** then God is somewhere in particular, which isn’t being everywhere, and there is an answer to whether *here* is one of those places.
- **If everywhere,** then here, at this spot; and this spot is one position among those *every* ranges over. Ubiquitous entension may keep God undivided, but it doesn’t remove the positions.
- **If nowhere,** then *presence* is no longer naming presence. It has become knowledge, power, grounding, or availability, and it owes the burden of whichever relation it has become instead ([[Devotional relation runs both ways]], [[11.8 Reach and Contact#11.8.2 Relatability|§11.8.2]]).

No branch yields a God who is everywhere and also outside space: presence that does anything to what it is present to is concrete work, and concrete work has a where ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), while presence that does nothing is structure, not a God who is present ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]]).

**Depends on:** [[Space is relational distinctness]] ([[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]); [[Concrete work incurs the conditions]] ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]); *[[Existence has one sense · The Univocity of Existence|Existence has one sense]]* ([[2.8 Reality–Nature Identity#2.8.2 Existence Has One Sense|§2.8.2]])

## Presence at a place is a matter of position

*[[Presence at a place is a matter of position|Diagnostic]] · [[11.8 Reach and Contact#11.8.1 Presence|§11.8.1]]*

The *at* of presence carries positional content, and if grounding or knowledge-and-power is substituted for location, the substitution clarifies what the doctrine commits to while trading away what the *at* was holding. The contrast between *wholly at* and *partly at* is positional in the only sense that lets *totus in qualibet parte* mean presence part-by-part rather than presence at no part, and that contrast obtains only across an extended spatial manifold. Read positionally, directed action presupposes spatial asymmetry. A being identically at every point lacks the standing at A and not at B that distinguishes acting on A from acting on B. If the directedness is relocated to something primitive in the will, the will owes the differentiated content that asymmetry supplied.

Nearness is a contrast in the same way. Special presence at the burning bush is *not at* every other shrub on Sinai, in the sense that made Moses remove his sandals. The analogical reading shows what is lost when the contrast is removed; it doesn’t make up the loss. The believer’s *here* is positional throughout, which makes presence everywhere a matter of every position, not of none.

**Depends on:** [[Space is relational distinctness]] ([[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]])

## The Immanence Dilemma

*[[The Immanence Dilemma|Disjunction]] · [[11.8 Reach and Contact#11.8.2 Relatability|§11.8.2]]*

Can God be related to creatures with the depth the believer’s reports require while keeping the transcendence the classical doctrine specifies?

- **If the classical mixed relation is kept,** real on the creature’s side only, the relation preserves dependence without preserving mutuality. It doesn’t secure transcendence either: if God sustains the creature, that is concrete work within the conditions, and if God does no such work, God sustains nothing ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).
- **If creation is placed within God,** or God and creation are made mutually constitutive, mutual constitution is secured by surrendering the transcendence emanation keeps. If a being’s relations to creation share creation’s structural conditions, that being instantiates those conditions.
- **If God is in time and really affected by creatures, and they are no part of him** (open theism), the relation runs both ways. Each hearing and each answer is then concrete work, and the God who hears and answers stands within Nature, without the transcendence the classical doctrine specifies.

The classical mixed relation, the open theist’s God in time, and the immanence of process theology and panentheism are best read as the doctrine splitting along a structural incompatibility. The first preserves the predicate by relocating its referent; the others preserve the structure by surrendering the referent.

**Depends on:** [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## Devotional relation runs both ways

*[[Devotional relation runs both ways|Diagnostic]] · [[11.8 Reach and Contact#11.8.2 Relatability|§11.8.2]]*

Relation as such doesn’t require reciprocal alteration. Causation, representation, exemplification, dependence, comparison, and creature-side relations of reason may all be asymmetric. Devotional relation makes stronger claims: that a subject is heard, answered, loved, forgiven, resisted, or met, and that the subject’s concrete condition figures in what occurs at the other end. A mixed relation can preserve dependence without preserving mutuality; it cannot be treated as though it had preserved both merely because the word *relation* remains.

**Depends on:** [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## The Sense of the Word

*[[The Sense of the Word|Disjunction]] · [[11.8 Reach and Contact#11.8.3 Describability|§11.8.3]]*

If the tradition confesses that the Word was God, in what sense is *Word* meant?

- **If in its ordinary sense,** the demand is met in the confession itself: a word is *of* something, says something rather than something else, and is uttered, received, or held, so distinction, exclusion among alternatives, and a bearer come with it.
- **If analogically, with content kept,** the analogy keeps a word’s structure: a speaker, an expressed content, and the distinction between them.
- **If analogically, with no structure shared,** the term has been withdrawn just as *knows* and *good* were, and it no longer says what stands at the beginning.

No branch keeps *Word* as what God is while withdrawing the structure a word has.

## Analogy enlists the structure it was built to avoid

*[[Analogy enlists the structure it was built to avoid|Diagnostic]] · [[11.8 Reach and Contact#11.8.3 Describability|§11.8.3]]*

Analogical predication needs a constitutive relation between an attribute and its bearer on the divine side, or the proportion isn’t a proportion *of* anything, and strong simplicity has removed exactly that relation from God. Analogy rests on causal grounding, and that grounding itself runs on structure: production that goes one way, a cause distinct from its effect, a productive act carried across the distinction. Those are demands of order, difference, and bearing, not yet clock-time, metric space, or physical transmission. But where that production terminates in creatures, it is concrete work and incurs the full conditions there. If a grounding does no such work, it is structure: the structure of what it is said to ground, and so dependent on it; Nature’s own structure; or Nature’s modal standing ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]).

The device preserves the predicates by recruiting, in its own grounding, the structure it was introduced to let the subject do without. It doesn’t fail by saying too little. It succeeds only by quietly requiring what it denies.

**Depends on:** [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]); [[No unconditioned ground]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]])

## Historical revelation provides uneven public evidence

*[[Historical revelation provides uneven public evidence|Diagnostic]] · [[11.8 Reach and Contact#11.8.4 Revelation|§11.8.4]]*

Which account best explains the pattern? The evidence can favor an explanation without proving it, and each question tests only the version of the claim it addresses. Taken singly each is answerable; taken together the culturally mediated pattern weighs against the strong claim that the historical deliveries supply universally distributed, unambiguous, decisive public evidence of an extra-natural source. **The pattern doesn’t establish that no revelation occurred, that no community was addressed, or that no account of salvific or moral sufficiency can survive**. The pattern points to a replacement, not a relocation: the need isn’t for a more universal delivery or a better-distributed set of them, but for the standing ground for orientation that a delivery was supposed to carry.

**Depends on:** the pattern of time, place, culture, and access set out in Q1–Q12

## One Act, Two Stances

*[[One Act, Two Stances|Disjunction]] · [[11.9 Moral Act#11.9.1 Benevolence|§11.9.1]]*

If one pure act sustains the world’s good and its evil alike, where does the difference between willing the good and permitting the evil lie?

- **If in the act,** the act has a willing respect and a permitting respect. Strict simplicity disallows that, and loose simplicity gets that only by surrendering the unity of the act on which the impeccability claim rested.
- **If only in the effects,** the moral difference lies in what is sustained, not in the agent’s stance toward it, and the act stays indifferent between them.

The doctrine wants pure-act unity *and* moral differentiation *and* impeccability simultaneously, and these are three commitments joined only by the term *one act*.

## A God who acts morally incurs the conditions of acting

*[[A God who acts morally incurs the conditions of acting|Diagnostic]] · [[11.9 Moral Act#11.9.1 Benevolence|§11.9.1]]*

Moral predicates don’t all have one grammar. They may describe character, disposition, standard, agent, institution, state of affairs, or manner of acting. When a concrete claim says that God commands, judges, forgives, protects, permits, or responds, the claim is about acting and relating, and it incurs the conditions of those exercises. Claims about perfect character or an unchanging disposition need not describe a transition, but they owe a standard of value, an account of what the character would do in other circumstances, and a relation to actual conduct. Bearer, standard, disposition, and exercise are distinct, and no adverb supplies all four.

**Depends on:** [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]])

## The Missing Party Problem

*[[The Missing Party Problem|Disjunction]] · [[11.9 Moral Act#11.9.2 Righteousness|§11.9.2]]*

If God is necessarily just, who is owed?

- **If the recipients are outside God and had to exist,** then they are as necessary as God is.
- **If they are outside God but might never have existed,** then being just by nature has to be told apart from ever actually doing justice.
- **If the one owed is inside God,** then either one divine person is owed something by another, and that has to be made out, or God owes himself, and something still has to carry that debt to anyone else.
- **If no one is owed, because *justice* names a character or a standard,** then something still has to carry that standard to an actual verdict.

Those four exhaust whether anyone is owed, who they are, and whether they had to exist. None of them is incoherent, and each owes what its branch names.

**Depends on:** [[Space is relational distinctness]] ([[2.4 What Change Needs#2.4.2 Here and There Need Space|§2.4.2]]) and [[Necessity permits contingency]] ([[2.9 Necessity of Nature#2.9.4 Necessity Precedes Contingency|§2.9.4]])

## Culpability Without Action

*[[Culpability Without Action|Disjunction]] · [[11.9 Moral Act#11.9.2 Righteousness|§11.9.2]]*

If humans are culpable from conception for an act they didn’t perform, what licenses moving culpability past the agent’s own action?

- **If federal headship,** Adam acts as legal representative, but representation binds the represented to consequences without making them culpable for the representative’s act, and calling them culpable for it is conscription into a verdict, the moral structure the relocation was meant to avoid.
- **If seminal realism,** either every descendant is complicit in every ancestor’s act, or only the first sin is shared, because human nature was then undivided. Sharing a nature is not making a choice, so culpability is still redefined away from the action it ordinarily tracks.
- **If inherited corruption,** humans inherit a condition but not guilt. The doctrine then shifts substantially from its Augustinian-Reformed form, and the condition still has to be justified to the one who bears it, since no act of theirs brought it about.

Children test all three when they die before any act of their own. Strong original sin makes their death deserved; weaker original sin makes it undeserved suffering of a condition they didn’t author. Either way the children are wronged on the standard moral view, and choosing a version of the doctrine chooses the branch without removing the problem.

## One Justice Across the Covenants

*[[One Justice Across the Covenants|Disjunction]] · [[11.9 Moral Act#11.9.2 Righteousness|§11.9.2]]*

If the same God, with the same justice, is at work across both Testaments, does *just* name the same property in the commands the Hebrew Bible records and in the New Testament’s ethic?

- **If progressive revelation,** and the moral facts are eternal, either the Old Testament commands were unjust by the eternal standard or the New Testament ethic is a leniency relative to it, and one Testament’s moral character is surrendered.
- **If dispensational administration,** the standard stays constant, but an omnipotent agent had other means to its ends, and the chosen means need a justification the frame doesn’t supply: the killing of non-combatants, women and children among them.
- **If accommodation rhetoric,** the most acute cases dissolve, but the reading concedes that some texts are not divine commands though they were long held to be. Readers can’t settle which texts count as rhetoric by which ones they find tolerable without making themselves the authority over the text.
- **If divine prerogative,** *just* tracks compatibility with God’s authority over creaturely life, and the predicate reports something trivially true by definition (Q7).

Each of the four moves gives up a needed commitment elsewhere. A fifth reply appeals to desert, and it must show that every class harmed deserved the judgment, the children included ([[12.4 Problems of Evil#12.4.3 Divinely Commanded Evil|§12.4.3]]).

## The Accident of Birth

*[[The Accident of Birth|Disjunction]] · [[11.9 Moral Act#11.9.2 Righteousness|§11.9.2]]*

If salvation turns on belief in specific propositions, and that belief’s distribution tracks birthplace, era, and family rather than inquiry or character, is the distribution of eternal stakes just?

- **If Molinist placement,** the allocation needs the never-reached to be exactly those who would refuse in every circumstance, a hypothesis supported only by the need it meets, with nothing to make it true. If God creates persons who would be lost in every world, God lays their loss on them for others’ benefit.
- **If inclusivist,** anyone is saved who responds to the light they have, which revises the New Testament’s apparent insistence on explicit faith.
- **If postmortem opportunity,** the biblical support is thin, the stress on this-life response is qualified, and the asymmetry of this-life conditions goes unexplained.
- **If universalist,** the asymmetry dissolves by removing the eternal verdict, and the universalist has to drop the historical mainstream and the doctrine of judgment.
- **If hard exclusivist,** all deserve condemnation, and equal desert leaves unexplained why some hear the message and others never do.

Each response keeps the predicate only by revising a commitment the standard set holds. The set can’t retain explicit-faith exclusivism (salvation only through explicit faith), this-life urgency, universally available opportunity, libertarian freedom, and non-arbitrary eternal judgment without revising at least one commitment. That is a forced revision, not a finding that any response is internally incoherent, and the remaining dispute is which commitment to revise.

## Justice owes its standard

*[[Justice owes its standard|Diagnostic]] · [[11.9 Moral Act#11.9.2 Righteousness|§11.9.2]]*

*Just*, *merciful*, *equitable*, *fair*, and *righteous* can describe standards, characters, institutions, verdicts, or acts. The divine application must identify which is meant, what makes the standard right rather than merely commanded, how particular judgments answer to it, and what mercy contributes when no possible response alters the divine subject. Moving between these senses may be legitimate, but it is a revision that must be marked. No grammatical argument alone establishes that every moral predicate requires a new divine transition.

**Depends on:** [[A God who acts morally incurs the conditions of acting]] ([[11.9 Moral Act#11.9.1 Benevolence|§11.9.1]])

## No Way Possible

*[[No Way Possible · The Conditions Route|The Conditions Route]] · [[11.10 What Remains of God#11.10.1 How the Predicates Divide|§11.10.1]]*

1. **To be possible is to have a determinate way to be.** ◇P ↔ ∃w Way(P,w) (*[[Possible means there is a way]]*, [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]).
1. **Every determinate way to be presupposes at least distinction, and order and bearing wherever the way is directed or realized ([[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]).**
1. **God’s existence presupposes none of those conditions.**
1. **∴ God has no determinate way to be.** ¬∃w Way(G,w).
1. **∴ God, so defined, is impossible.** ¬◇G.

*Scope.* Here *presupposes* means constitutively requires, not merely “is externally caused by.” The conclusion targets God as the unconditioned being whose own existence requires no order, distinction, or bearing. If an account makes those roles intrinsic to God, it rejects premise 3 and supplies a determinate way to be; it thereby places the proposed subject within Nature’s one modal structure, where [[No divine addition|No Divine Addition]] ([[11.10 What Remains of God#11.10.2 The Closing Theorems|§11.10.2]]) rules out an independent divine remainder.

## No Creator of Nature

*[[No Creator of Nature · The Creator Dilemma|The Creator Dilemma]] · [[11.10 What Remains of God#11.10.2 The Closing Theorems|§11.10.2]]*

1. **To create Nature is to make the conditions obtain, whether by beginning them or by holding them in being.** Nature is T ∧ S ∧ Φ in operation (*[[Nature is time, space, and substance]]*, [[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]). A beginning would be a transition from the conditions’ absence; a holder would be that on which their obtaining asymmetrically depends. Either way the creator is prior to the conditions’ obtaining.
1. **Any possible creator of Nature has a determinate way to be within Nature’s one modal structure, so it is Nature, Nature in a determinate operation, or an abstraction of such an articulation** (*[[Possible means there is a way]]*, [[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]; *[[Reality is Nature]]*, [[2.8 Reality–Nature Identity|§2.8]]; *[[No divine addition|No Divine Addition]]*, [[11.10 What Remains of God#11.10.2 The Closing Theorems|§11.10.2]]).
1. **No creator begins Nature.** A transition from Nature’s absence would already instantiate Nature, whoever is said to perform it (*[[A beginning needs what it would begin · The Cosmological Inversion|A beginning needs what it would begin]]*, [[10.1.5 Cosmological Arguments|§10.1.5]]).
1. **Nature doesn’t hold itself in being.** That would be Nature strictly grounding Nature, and strict ground is irreflexive ([[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]). Weak self-grounding only restates that Nature has no strict ground.
1. **Nothing within Nature holds Nature in being.** A concrete operation of Nature incurs the conditions at the operation (*[[A god who acts within Nature depends on it]]*, [[11.1 Greatness|§11.1]]; [[To exist is to occupy time, space, and substance]]). An abstraction is an articulation of them with only order, difference, and bearing (the Abstract Object Fork, [[2.8 Reality–Nature Identity|§2.8]]; [[Grounding requires differentiated terms]]; [[No unconditioned essence|No Unconditioned Essence]], [[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]). Either way, the conditions’ obtaining is part of what makes the candidate exist at all, so the candidate is posterior to that fact. As its creator it would also be prior to it. That holds whether the relation is called grounding <sup>[[Bibliography#^ref-fine2012|9]],[[Bibliography#^ref-schaffer2009|10]]</sup> or the efficient causation of being. A concrete conserving act is moreover itself a change, so at the operation it already instantiates the conditions it would supply (*[[Concrete work incurs the conditions]]*, [[2.4 What Change Needs|§2.4]]).
1. **∴ Nature is uncreatable.**

*Scope.* *Create* covers both an origin and continuous conservation ([[10.1.6 The Divine Conservation Argument|§10.1.6]]); the result doesn’t depend on whether Nature has a first moment. It applies to every conception on which God makes the conditions obtain, including the classical doctrine that God creates all things other than himself. On every horn but identity, the conditions are other than God, an embedded or abstract God presupposes them, and where God *is* Nature there is nothing left to create.

Making within Nature, the arranging of what already exists, is untouched: a maker can explain why one thing within Nature turned out this way rather than another, but not why the whole is actual ([[10.4 What the Rivals Carried|§10.4]]). Nothing inside Nature creates time, space, or substance, and a maker inside it does concrete work there ([[2.4 What Change Needs#2.4.7 Doing Anything Brings All Three|§2.4.7]]), a natural hypothesis tested as one (Chapter 10). The same holds for theologies that call Nature itself *God* ([[10.3.1 Spinozist Pantheism|§10.3.1]]) or posit a personal being within Nature; those face the content and realization burdens already stated, not this one.

Bare thisness supplies no creator outside Nature: a positive individuator is structure, while a bare count without one gives *this* nothing to apply to ([[What tells things apart is structure]], [[2.4 What Change Needs#2.4.8 What Tells Things Apart|§2.4.8]]). Subsistence by itself supplies no different location; its specified marks are assessed in the argument that [[Subsistence is Nature’s too|subsistence is Nature’s too]] ([[10.2.2 Via Negativa|§10.2.2]]). The pure-act prices there concern an explanatory claim within the modal structure, not an exemption from the conditions whose obtaining this creator would supply.

**Depends on:** [[No divine addition|No Divine Addition]], [[Possible means there is a way]] ([[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]), [[Reality is Nature]] and the Abstract Object Fork ([[2.8 Reality–Nature Identity|§2.8]]), [[Nature is time, space, and substance]] ([[2.6 Three Conditions, One Change#2.6.10 Not Three Facts but One|§2.6.10]]), [[A beginning needs what it would begin · The Cosmological Inversion|A beginning needs what it would begin]] ([[10.1.5 Cosmological Arguments|§10.1.5]]), [[A god who acts within Nature depends on it]] ([[11.1 Greatness|§11.1]]), [[To exist is to occupy time, space, and substance]] ([[2.9 Necessity of Nature#2.9.2 Exclusivity of Nature|§2.9.2]]), [[Grounding requires differentiated terms]] ([[3.1 Change Is Necessarily Possible - From Every Angle|§3.1]]), [[No unconditioned essence|No Unconditioned Essence]] ([[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]]), [[Change requires time, space, and substance]] and [[Concrete work incurs the conditions]] ([[2.4 What Change Needs|§2.4]]), and strict-ground irreflexivity and asymmetry ([[7.2 The Grounds of Modality#7.2.1 The Source of Possibility|§7.2.1]])

## The Predicate-Content Dilemma

*[[The Predicate-Content Dilemma|Disjunction]] · [[11.10 What Remains of God#11.10.4 Two Projects|§11.10.4]]*

Ask the divine predicates to name their subject. What makes *wise* true rather than false, or *good* apply rather than not apply?

- **If something answers,** then it has retained determinate content: something borne by a concrete subject, specified through an atemporal grounding relation, or articulated some other way. That answer can be assessed, and anything with a determinate way to be is already located inside the one field ([[No divine addition|No Divine Addition]]).
- **If nothing answers,** then the predicates cannot identify the subject they are said to describe, or distinguish their affirmation from their denial.

Mystery can leave part of the answer dark. It cannot do the work of an answer after every condition for one has been withdrawn.

**Dependency routes:** something answers: [[Possible means there is a way]] ([[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]]) and [[Reality is Nature]] ([[2.8 Reality–Nature Identity|§2.8]]); nothing answers: [[The contentless God has no referent]], from [[Possible means there is a way]] ([[3.2 Time, Space, and Substance - All the Way Down#3.2.5 What “Possible” Already Needs|§3.2.5]])

# Chapter 12 · Exodus

## The Doctrine-of-Creation Fork

*[[The Doctrine-of-Creation Fork|Disjunction]] · [[12.1 Creation to Salvation#12.1.1 Creation|§12.1.1]]*

On any account where the created order begins from, depends on, or takes its meaning from a source, what does the doctrine of creation hand down to the doctrines built on it?

- **If it claims a chosen temporal beginning,** it owes a coherent first act and a relation between creator and created order, which is [[The Timeless Choice Problem]] ([[10.1.5 Cosmological Arguments|§10.1.5]]). A transition description faces the first-moment problem; an earliest created state without a prior condition is not excluded by that objection alone.
- **If it claims eternal ontological dependence,** it avoids a first temporal transition, but the dependence doesn’t by itself supply the historical origin later Fall doctrines require, which is [[The Fall-Event Fork]] ([[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]). The account must say whether God timelessly causes the world or grounds it without causing it, and state what personal choice or conservation it retains.
- **If it claims a theological or symbolic Genesis,** dependence, vocation, and meaning may remain, but the text no longer supplies a straightforward chronology of cosmic and human beginnings, which is [[The Age-Old Problem]] ([[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]).
- **If it claims only a generic source,** later doctrines may not silently recover personal agency, a freely selected plan or biblical history from it.

No branch supplies a first moment, a freely choosing personal agent, and an inherited history merely by being called creation. If an account combines them, it owes each connection; this fork does not establish that every such combination is impossible.

**Dependency routes:** none outside Chapter 12. What a free act of creation owes is argued at length in [[The Timeless Choice Problem]] and [[The Sustenance Fork]] ([[10.1.5 Cosmological Arguments|§10.1.5]]), which the fork doesn’t rely on. No physical-realization premise is used in this internal fork.

**Feeds into:** [[The Age-Old Problem]] ([[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]); [[The Fall-Event Fork]] ([[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]])

## The Age-Old Problem

*[[The Age-Old Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]*

For doctrines that need a datable first pair, a first transgression, a genealogy running back to it, a historical Flood or a historical Babel: is Genesis a literal chronicle, a history told theologically, or a literary one?

- **If it is read as a straightforward chronicle,** the reading gives up the evidence of a beginning that the empirical prong of the cosmological argument runs on ([[10.1.5 Cosmological Arguments|§10.1.5]]). Some readers never wanted that evidence. The reading still has to say why creation misleads everyone who studies its age, when the same scriptures call creation a witness to its maker (Ps 19:1–4; Rom 1:20).
- **If it keeps a historical core under theological narration,** the empirical history may remain. But the reading must identify which events and persons are historical, which features belong to the narration’s enlargement, and why later doctrines may inherit one rather than the other.
- **If it is read as literary or theological without a required historical core,** the empirical history is kept, but the days, the genealogical frame and the first-human setting are no longer a report of how the world and humanity began, which is [[The Fall-Event Fork]] ([[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]).

Each reading preserves something, and none may hand later doctrine more history than it kept here. A historical core left unspecified hands on no history: a middle reading may keep only the persons and events it independently identifies, and every doctrine built on it inherits only those.

## The Global Flood Problem

*[[The Global Flood Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]*

If flood stories from around the world corroborate Noah, where did they come from?

- **If they came from peoples outside Noah’s household,** other lineages survived, contrary to Gen 7:23.
- **If they came from Noah’s descendants,** the traditions aren’t independent confirmation, and their divergence needs a non-circular reason to identify Genesis as the one preserved account.
- **If they came from distinct local floods,** recurrence is expected without one global event, which is [[The Age-Old Problem]] ([[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]).

The same traditions can’t be both independent confirmation of Noah and divergent reports carried by his sole surviving descendants. A historical reading must choose one evidential use: keep the sole-survivor claim, or keep the independence and canonical control the corroboration needs.

## The Babel–Mission Problem

*[[The Babel–Mission Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]*

On salvation accounts that join a historical Babel judgment to a message-dependent condition for the creature: why scatter the languages, then require a message that must cross them?

- **If the barrier is answered by direct or miraculous understanding,** a single power gives the understanding to some and withholds it from others while losing nothing itself, and an unevenly distributed remedy needs a reason the remedy can’t supply, which is [[The Uniform Requirement Problem]] ([[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]).
- **If it is answered by ordinary translation,** the message inherits delay, unequal reach and fallible human mediation from a barrier God knowingly introduced, which is [[The Delivery Tradeoff]] ([[12.3 Divine Authority#12.3.4 Scripture|§12.3.4]]), and it still [[A saving message must pass four tests|has four tests to pass]] ([[12.3 Divine Authority#12.3.8 The Four Insufficiencies|§12.3.8]]).
- **If it is answered by natural revelation, conscience, inclusivism or access-relative grace,** the unreached may be protected. But explicit receipt of the proclamation isn’t universally necessary, and the account still owes what measures access to God against each mind’s differing capacity to take it in: the same problem in its softer form, which is [[The Uniform Requirement Problem]] ([[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]).
- **If Babel is nonhistorical,** the access charge against a divine act falls away, but so does Babel as the literal origin of linguistic difference, which is [[The Age-Old Problem]] ([[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]).

No branch keeps all three of the original claims without a further remedy: a historical divine barrier, universally necessary proclamation, and equal access. The choice of branch fixes which claim is given up and which access burden remains.

## The Image-Bearing Problem

*[[The Image-Bearing Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.3 Imago Dei|§12.1.3]]*

On any account where human beings uniquely bear the divine image, or an analogous conferred standing, what is the image drawn from?

- **If the image is a capacity,** the account must say why the image doesn’t extend to creatures that share that capacity, and account for the capacity’s gradual arrival and for the humans who don’t have it.
- **If it is a functional or royal role,** capacity objections recede, but the account owes the role’s source, scope, recipients, and conferral.
- **If it is a relation to God,** the account must say what makes the relation real and how its bearers are identified ([[11.8 Reach and Contact#11.8.2 Relatability|§11.8.2]]).
- **If it is kind-membership, a soul or a conferred status,** infants and people with severe cognitive disabilities are included, but a principled boundary and a contribution beyond an honorific are still owed.
- **If it is bodily resemblance,** the account must say which features resemble, how precisely, and what to do about the variation among bodies.

Every branch still owes a specification, and the later Fall inherits only the model chosen here.

## The Adversary’s Wage

*[[The Adversary’s Wage|Disjunction]] · [[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]*

What follows if the adversary’s sentence is deferred while the trial continues?

- **If the adversary is exempt from the penal rule applied to human sin,** the rule isn’t universal, and its unequal application needs a reason.
- **If the sentence is fixed but deferred,** the exception disappears. But continued permission of the adversary’s work belongs to the design of the trial, and the account must say what good requires that added pressure and why a safer test wouldn’t secure it.
- **If the adversary is required for genuine choice,** temptation isn’t an outside difficulty the design merely meets. The examiner has kept the condition said to make the examination necessary, and must explain why freedom needs an active deceiver rather than available alternatives, ordinary uncertainty, or a test that can end in settled refusal.
- **If the adversary is read symbolically,** no personal sentence is waiting, but the same question remains wherever the testing conditions themselves are attributed to divine creation or permission.

Deferral can preserve a future sentence or an adversary’s present function; it can’t spare the design that knowingly keeps that function from answering for it. This doesn’t infer a doctrine of Satan from Rom 6:23, require a literal serpent-adversary identity, or deny every free-will defense. The question is only who authors and justifies the conditions under which creaturely wills are tested.

**Feeds into:** [[The Victimless-Agency Dilemma]] ([[12.5 Theodicies#12.5.2 Free-Will Theodicy|§12.5.2]]); [[A duty-bearer need not have designed the harm]] ([[12.4 Problems of Evil#12.4.1 Teleological Evil|§12.4.1]])

## The Edenic Competence Trilemma

*[[The Edenic Competence Trilemma|Disjunction]] · [[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]*

On literal-first-transgression accounts where the tree gives knowledge of good and evil, read as moral awareness, the first command asks Adam and Eve to know what the fruit is supposed to give them. Did they already know good and evil?

- **If they already knew,** the tree didn’t confer that knowledge, and a different reading is needed for their becoming “like one of us, knowing good and evil.”
- **If they didn’t know,** they lacked the moral competence to understand the prohibition as a test of good and evil, or to bear the culpability later assigned to failing it, which is [[The Inheritance Problem]] ([[12.1 Creation to Salvation#12.1.5 Original Sin|§12.1.5]]).
- **If they knew good and evil in concept but not by experience,** the fruit conferred experience of evil, and “like one of us, knowing good and evil” credits God with experiential knowledge of evil. Reading “like one of us” as likeness in content only avoids that, but they already had that much, so the fruit isn’t what made them like God.

The account needs them to know enough to be guilty and not enough for the fruit to matter. It can’t have both, and splitting the knowing into concept and experience moves the difficulty onto “like one of us.” On the wisdom or autonomy reading, where knowing good and evil is deciding them for oneself, the same competence question asks whether the pair could understand the self-rule they were warned against.

## A necessary fall leaves only the designer to answer

*[[A necessary fall leaves only the designer to answer|Dissolution]] · [[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]*

The fall narrative exists to absolve the designer by interposing a free creaturely choice between him and the ruin. A *necessary* choice interposes nothing. Either the fall was avoidable, in which case the appeal to its necessity is idle and the soul-making reading forfeits the passage it needed. Or it was unavoidable, in which case the story was built to indict a will that was only running the design, and the origin of evil lodges in whatever required the transgression and built the agents fit to perform it. If a reading uses the fall both to clear the designer and to begin soul-making, it needs a fall at once structurally required and free in a way that clears the designer. A compatibilist can say that the required act was still the pair’s own and that they are to blame for it. That keeps their guilt. It doesn’t clear the designer, who required the act and built the agents fit to perform it.

**Dissolves:** the free-creaturely-choice interposition

## A fall needs a mechanism: transformation, trigger, or secondary cause

*[[A fall needs a mechanism- transformation, trigger, or secondary cause|Diagnostic]] · [[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]*

Grant a first pair in an uncorrupted state and a transgression after which a fallen condition obtains. A direct divine transformation, a pre-installed disposition or trigger, and a creaturely secondary or emergent cause are three distinct kinds of mechanism. The first locates the change in divine response; the second in the original design; the third in created powers exercised by the creature. The third places the change in neither God nor the design, and owes twice over: how one act spreads into a pervasive inherited condition, and how responsibility divides among the designer, the laws, the creature who acted, and those who later bear the condition.

Without a mechanism running from the act to nature, no inherited condition has been derived from the transgression. Once one is supplied, calling it secondary or emergent doesn’t settle who is responsible for what it does.

## The Fall-Event Fork

*[[The Fall-Event Fork|Disjunction]] · [[12.1 Creation to Salvation#12.1.4 The Fall|§12.1.4]]*

What event does the Fall describe, and what would it transmit?

- **If the Fall was a literal first transgression,** then there is an originating act. That reading still needs three things: agents competent to weigh the choice, a choice they could have avoided, and a mechanism carrying that act to later conditions ([[The Inheritance Problem]], [[12.1 Creation to Salvation#12.1.5 Original Sin|§12.1.5]]).
- **If it was a federal or corporate event,** then a community may be bound. But representation has to be explained, and so does the difference between shared consequence and shared culpability ([[Guilt does not travel]], [[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]).
- **If it was a developmental transition,** then the rupture may be placed within evolutionary and social history. But a pristine first pair is surrendered and the transition must be identified.
- **If it arose through creaturely secondary or emergent causation,** a pristine first pair may be retained. The account must say how one act produces the pervasive inherited condition, and how responsibility divides among the designer, the laws, the creature who acted, and those who later bear it.
- **If it was a nonliteral or existential condition,** then a universal human condition may be described without a datable event. But inherited liability cannot later be recovered from one ancestral act ([[The Age-Old Problem]], [[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]).
- **If it was a necessary passage or soul-making trigger,** then its place in the intended history may be explained. But authorship returns to the design that required it ([[The Soul-Making Problem]], [[12.5 Theodicies#12.5.3 Soul-Making Theodicy|§12.5.3]]).

Descendants inherit according to which account of the Fall is retained. An ancestral act needs an explanation of how its effects reach later people; a universal human condition supplies no ancestral act by itself. And sharing the consequences of an act does not yet make someone guilty of it ([[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]).

**Applies to:** any account on which an original good order is ruptured, lost, or represented by a standing human condition.

## The Inheritance Problem

*[[The Inheritance Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.5 Original Sin|§12.1.5]]*

What do descendants inherit from the Fall?

- **If descendants inherit culpability or imputed guilt,** then the account must reconcile blame for Adam’s act with its own rule that guilt stays with the one who acted. Consequence and representation do not by themselves make the act the descendant’s ([[Guilt does not travel]], [[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]).
- **If descendants inherit juridical liability without culpability,** then the account has not transferred blame merely by imposing a consequence. It must state the authority, purpose, and justice of that liability without later calling it the descendant’s personal desert.
- **If they inherit corruption, mortality, disorder, or proneness without guilt,** then [[Guilt does not travel|the guilt-transfer test]] in [[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]] doesn’t apply. The justice and authorship of the imposed condition enter the problem-of-evil sequence instead.
- **If they bear a universal condition not transmitted from one act,** then ancestral inheritance is surrendered, and Adamic liability cannot later be recovered.

A shared consequence is not yet shared guilt. To make descendants guilty of Adam’s act, the account must show that it was also their act, rather than merely one whose effects reached them ([[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]).

**Applies to:** any account on which the Fall leaves descendants with guilt, liability, corruption, mortality, disorder, or alienation

## No branch keeps all three

*[[No branch keeps all three|Disjunction]] · [[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]*

Can one account keep an originating act, guilt passed on to descendants, and a design innocent of the rupture? What could make Adam’s act the descendants’ own, so that guilt, and not only its consequences, passes to them?

- **If Adam is their appointed representative,** then the scheme can bind them to a consequence or a liability. Appointment doesn’t supply their performance of the act ([[The Inheritance Problem]], [[12.1 Creation to Salvation#12.1.5 Original Sin|§12.1.5]]).
- **If they were present in Adam,** then either every descendant shares every ancestor’s act, which the retained text forbids (Ezek 18:20), or only the first sin is shared, because human nature was then undivided. Sharing a nature is not making a choice, so culpability is still redefined away from the act it tracks. The seminal-realist reply is set out in [[12.1 Creation to Salvation#12.1.5 Original Sin|§12.1.5]].
- **If God imputes the guilt to them,** then the verdict is declared without the act it would judge.
- **If they share in Adam’s act by union,** then either the union really carries the guilt, which makes a person culpable for an act they did not perform, the same redefinition, or the union is figurative and carries nothing.
- **If they consent to Adam’s act,** then consent lets a person take on a burden; it doesn’t make them deserve it.
- **If each of them would have sinned as Adam did,** then each is culpable at most for what they would have done, not for what was done.

Each route carries consequences, liability, or a verdict; none makes the descendant the one who acted, which any transfer of guilt requires ([[Guilt does not travel]]). If an account did show that each descendant knowingly and freely took part, each would answer for their own act, and no guilt would have been passed on. No account keeps an originating act, transmitted guilt, and a design innocent of the rupture together: the second fails whatever is said of the first and the third, and an account can keep it only by giving up the agent-indexing it retains.

If an account passes on a condition without guilt, as the ancestral-sin branch of [[12.1 Creation to Salvation#12.1.5 Original Sin|§12.1.5]] does, the disjunction doesn’t reach it; that account owes the justice of imposing that condition, which belongs to [[12.4 Problems of Evil#12.4.1 Teleological Evil|§12.4.1]] and [[12.5 Theodicies#12.5.3 Soul-Making Theodicy|§12.5.3]].

**Applies to:** any account of the Fall that keeps agent-indexed culpability (Ezek 18:20; Qur’an 17:15) and holds that Adam’s guilt passes to his descendants.

## The Atonement Diagnosis Problem

*[[The Atonement Diagnosis Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.7 Atonement|§12.1.7]]*

On any account where Christ’s life, death or resurrection repairs guilt, debt, captivity, corruption, alienation, mortality or relation to God: what does atonement repair, and how?

- **If the defect is guilt, repaired by transferring culpability to a substitute,** the transfer must leave deserving with the one who acted, and may not make the innocent substitute guilty merely by assertion ([[Guilt does not travel]], [[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]).
- **If the substitute bears liability without personal culpability,** the account owes the authority and justice of imposing that penalty, not a transfer of blame. Where it also claims full collection and remission, it faces the separate transaction test.
- **If the defect is dishonor or debt, repaired by satisfaction,** satisfaction must explain why repayment is required rather than remission, and whether punishment has really been left behind.
- **If the defect is captivity or death, repaired by victory or recapitulation,** guilt transfer is unnecessary, but the necessity and efficacy of this particular victory remain owed.
- **If the defect is corruption or estrangement, repaired by transformation, union or theosis,** the model must specify how the cross produces the transformation, and for whom.
- **If the defect is repaired by direct forgiveness,** transactional problems recede, but the cross is no longer what first makes remission possible.

A mixed theory inherits every burden of the mechanisms it combines. No branch may borrow the penal model’s satisfaction language after leaving its transfer, or a non-penal model’s immunity while still claiming that punishment was paid.

**Depends on:** [[Guilt does not travel]] ([[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]), on the penal and imputation-dependent branches only

## A doctrine of salvation must say what saves, how, and whom

*[[A doctrine of salvation must say what saves, how, and whom|Diagnostic]] · [[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]]*

A doctrine of salvation isn’t yet specified by saying that salvation comes “by grace,” “through faith,” “in Christ,” or “through the Church.” A self-contained account must name:

1. the condition from which a creature is saved
2. the agent and mechanism of repair
3. every condition on the creature’s side, and whether it is necessary, sufficient, evidence, a means, or the fruit of something prior
4. the channel through which that condition becomes available
5. who the condition reaches
6. whether loss is final
7. when the rule takes effect, including what governs those who lived before it and those who die before its message reaches them

A later objection applies only to the branch whose specification contains the premise it tests.

*Scope.* The diagnostic doesn’t decide which salvation account is true. It fixes the set of commitments each account carries forward so that one account cannot answer an objection by borrowing a different account’s gate and then return to its original gate afterward.

## The Exposure-Risk Problem

*[[The Exposure-Risk Problem|Disjunction]] · [[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]]*

On salvation accounts that combine a route available before exposure with greater culpability for rejecting a later proclamation: at what point does hearing the gospel raise the stakes?

- **If the stricter condition begins at mere exposure,** an unclear or unconvincing presentation can create eternal liability without creating an adequate route to belief, which makes proclamation a possible harm.
- **If it begins only at adequate and intelligible exposure,** the condition must define adequacy, and may not blame the hearer where the messenger or the evidence fails that standard (*[[A doctrine of salvation must say what saves, how, and whom]]*, [[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]]).
- **If it never begins,** the earlier route remains available, so explicit assent isn’t required for the hearer’s salvation.
- **If there was no safer route,** the fork is escaped, but this reading inherits the separate burden of unequal access to the sole remedy, which is [[The Uniform Requirement Problem]] ([[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]).

No branch lets proclamation count as an unqualified benefit while keeping a safer earlier route and assigning liability for inadequate reception. The chosen threshold fixes whether the cost is risk created by exposure, an adequacy standard binding the messenger, the continued sufficiency of the earlier route, or unequal access to the sole remedy.

## The Capacity-or-Status Fork

*[[The Capacity-or-Status Fork|Disjunction]] · [[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]]*

When an account condemns a person for failing to make a saving response, does blame for that failure need the understanding, control, and chance to respond at the time?

- **If it does,** a missing response alone can’t show new blame where those were really absent. Having the capacity earlier doesn’t supply it *now*. If blame is traced to an earlier wrong act, that act has to be shown on its own.
- **If it doesn’t,** the account has to name and defend another ground of blame: an earlier wrong act, guilt passed down, or a standing that doesn’t wait on a present response. Being unable now can’t stand in for a *free* refusal.

The fork settles the ground of blame, not where the person ends up. Being spared new blame neither erases earlier responsibility nor guarantees salvation.

## The Foretold–Told-For Problem

*[[The Foretold–Told-For Problem|Disjunction]] · [[12.2 Messiah and Judgment#12.2.1 The Messiah|§12.2.1]]*

Were the messianic qualifications foretold, or told for him?

- **If the fulfillment rests on signs the candidate controls,** acts such as arranging an entry into Jerusalem have little discriminating force by themselves.
- **If it rests on public outcomes,** then ended war, gathered exiles, an enduring Davidic reign, universal knowledge of God and the defeat of death did not obtain in the first century.
- **If the fulfillment is deferred,** the Christian identification is preserved, but its decisive evidence is moved out of reach ([[A reply that fits every outcome explains none]]).
- **If it is typology, fuller sense or progressive revelation,** theological continuity may remain, but the identification is no longer a direct inference from the role’s public completion, which is [[The Fulfillment Timing Problem]] ([[12.3 Divine Authority#12.3.5 Prophecy|§12.3.5]]).

The straightforward identification from the public role to Jesus is not established. A surviving branch must deny it, as the Jewish branch does; keep it through deferred or redescribed fulfillment, as the Christian branch may; or keep the title without Nicene incarnation, as the Islamic branch may. Each route fixes what may count as fulfillment and when, which is [[The Fulfillment Timing Problem]] ([[12.3 Divine Authority#12.3.5 Prophecy|§12.3.5]]), and none may count unmet criteria as already fulfilled while using those same criteria to identify the office.

## The Trinitarian Distinction Fork

*[[The Trinitarian Distinction Fork|Disjunction]] · [[12.2 Messiah and Judgment#12.2.2 The Trinity|§12.2.2]]*

For Nicene Christianity, and any account that affirms three persons in one God while keeping divine simplicity: what makes the three persons three?

- **If the distinction is located in the essence,** so that the three are three beings rather than three persons of one being, the distinction is secured and the resource securing it must be named. Location, a path through time, material and difference in quality are each withdrawn by the classical conception, and any replacement makes the divine essence countable ([[Cardinality presupposes distinguishability]], [[11.2 Constitution#11.2.2 Unity|§11.2.2]]). That is *tritheism*, and the tradition rejects it. Social accounts, on which three distinct minds are one God, owe what makes them one God and not three ([[11.2 Constitution#11.2.1 Simplicity|§11.2.1]]).
- **If it is located in a gradation of divinity,** so that one person is God in a fuller sense than another, the distinction is real and rests on inequality of nature. That is *subordinationism*, and the tradition rejects it.
- **If it is located in the mode of appearance,** so that the three name ways the one God is presented rather than anything obtaining in God, the distinction holds in the describing, and the persons aren’t three in the sense the formula asserts. That is *modalism*, and the tradition rejects it.
- **If it is located in the relations of origin** (paternity, filiation, spiration), relative opposition has to supply content that runs one way, without any transition, and tells the persons apart; necessarily going together isn’t enough. If each person is identical with the one essence, sameness in reality carries from person to person while conceptual difference collapses into modalism. Opposition holds only between two. Timeless origin is either dependence, which makes the persons unequal in aseity, or names nothing ([[The Discriminating-Content Burden]], [[11.2 Constitution#11.2.1 Simplicity|§11.2.1]]; [[“Unchanging” names three claims with three burdens]], [[11.3 Aseity and Modal Standing#11.3.3 Immutability|§11.3.3]]).
- **If it is located in constitution,** relational forms sharing one divine essence tell the persons apart, and gods are counted by numerical sameness without strict identity between the persons. Yet an undivided essence doesn’t make a person of essence and form uncompounded, which classical simplicity excludes (*ST* I.3.2, I.3.7). Two things that coincide, like a statue and its clay, differ in what a change would leave, in what they represent, or in a form that one of them has essentially. The first two aren’t available in God. The third is, on this model, a relation of origin, which returns to the branch before this one. The one God counted is a constituent that doesn’t itself know or love ([[The Discriminating-Content Burden]], [[11.2 Constitution#11.2.1 Simplicity|§11.2.1]]).

The first three exits are already closed by the tradition itself. Relations of origin and constitution offer genuine accounts rather than appeals to mystery—distinct persons aren’t automatically three gods, and specifying content isn’t automatically composition—so neither fails merely for being asked to state content it supplies. Because “mystery” supplies no account of numerical and personal distinction, a surviving proposal must specify its relations or constitution, defend its divine count and compatibility with simplicity, or name the commitment it revises.

## The Incarnation Identity Fork

*[[The Incarnation Identity Fork|Disjunction]] · [[12.2 Messiah and Judgment#12.2.3 The Incarnation|§12.2.3]]*

For Christian, non-Nicene and restorationist branches that keep some form of divine–human identification in Jesus: what relation between God and Jesus does the doctrine keep?

- **If it keeps strict two-natures identity,** *became* must be reconciled with timelessness, immutability and simplicity. One divine subject bears a complete human life, and that relation is real ([[A timeless life must say what living all at once means]], [[11.3 Aseity and Modal Standing#11.3.2 Eternity|§11.3.2]]; [[“Unchanging” names three claims with three burdens]], [[11.3 Aseity and Modal Standing#11.3.3 Immutability|§11.3.3]]; [[The Discriminating-Content Burden]], [[11.2 Constitution#11.2.1 Simplicity|§11.2.1]]).
- **If it keeps kenotic identity,** human history is accommodated through self-limitation or change, which revises part of the classical divine set.
- **If it keeps indwelling, agency, adoption or function,** the account describes divine action through a human being rather than incarnation. A uniquely divine vocation may remain, but without numerical identity.
- **If it keeps only symbolic identification,** theological meaning remains without a metaphysical union.

No unspecified union establishes that Jesus is numerically identical with the classical God. The doctrine has to say which relation it keeps, and each route gives up the work assigned to the branches it declines.

## A resurrection claim must name who raises, how, and who returns

*[[A resurrection claim must name who raises, how, and who returns|Diagnostic]] · [[12.2 Messiah and Judgment#12.2.4 The Resurrection|§12.2.4]]*

Three things have to be identified before a bodily resurrection can be compared with historical alternatives. The first is the determinate agent who performs the raising; the second, the causal relation by which that act reaches the dead; the third, the continuity relation that makes the raised bearer numerically the person who died rather than a replica. If a simple, timeless God acting from beyond the world raises a life whose constituting activity has ceased, the model names the agent, still owes the causal relation, and supplies no continuity relation. A different model has to state the agent, the causal route, and what keeps the person the same, wherever it adds or revises them. What keeps the person the same then meets the duplication test, applied with divine power counted in [[12.2 Messiah and Judgment#12.2.5 Eternal Life|§12.2.5]].

**Depends on:** [[The Causal-Role Dilemma]] ([[11.7 Agency#11.7.2 Causality|§11.7.2]])

**Applies to:** bodily and transformed-body resurrection claims; visionary and spiritual-vindication branches carry different evidential claims

## The Living After Living Problem

*[[The Living After Living Problem|Disjunction]] · [[12.2 Messiah and Judgment#12.2.5 Eternal Life|§12.2.5]]*

What lives on, and is it still the same person?

- **If an immaterial soul continues,** the account owes a bearer of this person’s consciousness, memory and agency once the organization that carried them is gone, and says what personal life continues during the interval.
- **If the body continues through transformation,** the continuity must survive death and total material change, which is the duplication test ([[12.2 Messiah and Judgment#12.2.5 Eternal Life|§12.2.5]]): if omnipotence could instantiate a relation twice, the relation supplies candidates, not identity.
- **If God re-creates a person,** intention alone labels a new life rather than supplying the continuity in question, and if a causal relation is established after closure, it isn’t the self-producing process that made the earlier life this one.
- **If eternal life means being remembered,** legacy continues: an influence or representation in other bearers, real and admitting of degrees, but not the same experiencing subject the promise names.

Conditional immortality and universal restoration change who survives, not the continuity each surviving person requires. Without a one-to-one continuity relation across the end of the prior life, what follows is a successor, copy, influence, or legacy rather than that person’s continued life.

On the doctrine’s own claim of power, God could bring about any duplicable continuity twice, and a preserved body escapes only at the deception cost; holding identity as a bare fact gives no criterion telling the person from a successor. A defender may reject the life-based account or supply another bearer, but that premise—not the word *eternal*—must supply the criterion and settle whether final loss is possible.

## The No Apparent Future Problem

*[[The No Apparent Future Problem|Disjunction]] · [[12.2 Messiah and Judgment#12.2.6 Final Judgment|§12.2.6]]*

For Christian branches that use the Synoptic sayings as evidence for a future final return and judgment: did Jesus name a date, an event, or nothing that could ever come due?

- **If “this generation” named the people listening to him,** “this generation” and “some standing here” point at a real coming event. But that generation is gone.
- **If he meant the fall of Jerusalem in AD 70,** the timetable holds. But the fall of a city isn’t the general resurrection and final judgment whose timing was at issue.
- **If “this generation” meant a people or a kind rather than a date,** the coming event survives. But the deadline is gone, and if a saying [[A reply that fits every outcome explains none|fits any date, it predicts no date]].
- **If the promise depended on how people responded,** the date and the event were both announced. But the sayings name no condition, and if any missed deadline can be put down to one, no prophet can fail the test of the prediction that doesn’t come true (Deut 18:21–22).

A branch may keep the timetable, the final event, or a saying that never expires, or it may make the promise conditional, but no reading keeps an assured deadline and the future general judgment together ([[The Fulfillment Timing Problem]], [[12.3 Divine Authority#12.3.5 Prophecy|§12.3.5]]). The chosen reading fixes what is given up, and the final disposition must then pass the continuity, jurisdiction, responsibility, and proportionality tests on its own.

## The Chosen History Problem

*[[The Chosen History Problem|Disjunction]] · [[12.3 Divine Authority#12.3.1 Providence|§12.3.1]]*

For providential accounts that combine divine knowledge, creative selection, creaturely freedom and circumstances that affect salvation: if God knows what creatures will do, what role does that knowledge play in selecting history?

- **If the creator selects history by determination,** the outcomes remain within the decree even if compatibilism preserves creaturely agency, so God’s part in them [[Divine punishment must be specified before it is called just|must be specified before any punishment is called just]] ([[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]).
- **If the creator selects it by middle knowledge,** God need not author creaturely responses, but selects the persons, families, languages, evidence, and circumstances known to go with salvation or loss. Feasibility and competing goods must justify that selection, and God’s part in it [[Divine punishment must be specified before it is called just|must be specified before any punishment is called just]] ([[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]).
- **If the creator has only simple foreknowledge,** that knowledge can’t explain the creative or circumstance-setting decision it depends on. It may inform other decisions where the explanatory dependence doesn’t circle back, but it supplies no Molinist survey for selecting the complete history, and doesn’t remove responsibility for the initial risks or the governance that follows.
- **If the future is open,** exhaustive definite foreknowledge is surrendered, and providence becomes the administration of known risks rather than the selection of a completed history.

Every branch gives something up and fixes a place where responsibility lies. Atemporality isn’t a fifth selection model: one timeless act of knowing and willing still owes the dependence question above, within whichever non-open branch the defender keeps.

## The reflexive petition does not discriminate

*[[The reflexive petition does not discriminate|Dissolution]] · [[12.3 Divine Authority#12.3.2 Prayer|§12.3.2]]*

As described here, when petition asks the addressee to disclose themselves, the practice supplies no test of whether the addressee exists or responds. What counts as success? A change in the person praying. Both accounts predict that change, whether someone answers the prayer or the act of praying itself brings it about. Neither account here tells us how the frequency or form of the change would differ. Its failures go uncounted, since people characteristically leave the practice when the failures befall them. And the explanations for those failures are available whatever the outcome. The practice may be recommended on other grounds and may be undertaken sincerely. As practiced, it cannot settle the question its conditional framing appears to put. A controlled test could, if it specified distinct outcomes; the practice isn’t one. Held to the promise at full strength, that every sincere seeker finds, the practice does discriminate, and the result goes against the promise.

*Scope.* The dissolution concerns the evidential use of the practice, not its permissibility, its value to the petitioner, or whether any petition is answered. It doesn’t claim that people are insincere, or mistaken about their own histories, when they report arriving by the route.

**Depends on:** [[A reply that fits every outcome explains none]] ([[12. Exodus|Chapter 12]])

**Dissolves:** the use of conditional or exploratory petition as evidence for or against the existence or responsiveness of the one petitioned

## The Asking Problem

*[[The Asking Problem|Disjunction]] · [[12.3 Divine Authority#12.3.2 Prayer|§12.3.2]]*

When someone prays for something, what does the asking change? More than one of these answers can hold at once.

- **If petition contributes to the outcome,** then a good withheld until asked for wasn’t being given on need: the asking did work the need alone did not. Among people, asking makes a need known ([[6.3 Representation|§6.3]]); to an addressee who already knows every need, it can’t do that work. The reason on offer is the relational good of asking itself (Stump), and it must be shown to outweigh what the need suffers while the good waits ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If it operates within a fixed providential order,** it must still say what the petition contributes and why that contribution belongs in the order ([[A reply that fits every outcome explains none]]).
- **If it influences without determining,** agency is preserved. But the influence can’t by itself guarantee another person’s choice, and it still bears questions of permission and proportionality.
- **If it determines the relevant choice,** the result can be secured, but the choice can’t go otherwise under that determination. A separate question is whether compatibilist agency remains; the account must keep the same standard when it assigns responsibility ([[The Chosen History Problem]], [[12.3 Divine Authority#12.3.1 Providence|§12.3.1]]).
- **If it secures an external outcome without determining the relevant choice,** the agency objection doesn’t follow from the guarantee alone. The account must identify the outcome prayer changes and the conditions under which it changes it.
- **If it changes only the petitioner,** alignment, consolation or transformation may be genuine goods, but the claim is no longer one of external transaction.
- **If it changes nothing,** what followed would have come without the asking, so the asking can’t explain it.

External petition must make a specified difference, accept that the requested result may fail, or buy the result with control. Without one of those, *answered* names the outcome after the fact rather than explaining it. This doesn’t assume that divine action must compete with creaturely causation, or that every answer must be publicly detectable; it requires only that a claimed external answer have some intelligible explanatory role. The contemplative and encounter dimensions of prayer are outside its target.

## The Sign–Source Dilemma

*[[The Sign–Source Dilemma|Disjunction]] · [[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]]*

If a miracle is offered as proof, what identifies its source? Grant that the event occurred, and even that God caused it; the question is only whether it is evidence for a uniquely identified messenger, revelation or doctrine.

- **If the extraordinary deed itself identifies the source,** the deed can’t discriminate among rival agents and traditions that report the same kinds of signs ([[A reply that fits every outcome explains none]]; [[The Natural-Reach Fork]], [[10.1.16 Religious Experience and Miracles|§10.1.16]]).
- **If independent features identify it,** those features identify the source, not the event’s being extraordinary. Prior teaching, context, what was predicted, the character of the claimant or independent witnesses may tell one source from another, and the case has whatever weight they carry, since [[The outcome alone does not identify its cause|the outcome alone does not identify its cause]] ([[10.1.16 Religious Experience and Miracles|§10.1.16]]).

A miracle may contribute to a cumulative case. It can’t authenticate a unique source merely by being called miraculous.

## The Delivery Tradeoff

*[[The Delivery Tradeoff|Disjunction]] · [[12.3 Divine Authority#12.3.4 Scripture|§12.3.4]]*

Why was revelation delivered this way?

- **If the governing end is immediate reach,** a first-century manuscript culture wasn’t the available maximum.
- **If it is historical embodiment or communal participation,** access arrives at the speed of history and tracks birthplace and era—already what human testimony predicts. Covenant, incarnation, community, or noncoercive transmission may justify a slower human channel, but no account shows need or receptivity tracking birthplace and era, and if God placed each person knowing how they would respond, the distribution is God’s choice and carries the selection burden of [[12.3 Divine Authority#12.3.1 Providence|§12.3.1]] ([[A reply that fits every outcome explains none]]; [[The Uniform Requirement Problem]], [[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]).
- **If it is an alternative route for the unreached,** the access problem recedes, but explicit reception isn’t a universal condition on the creature.
- **If explicit reception is necessary,** the way the message was spread must answer for those it excludes, since an account of salvation must name the channel its condition comes through and whom it reaches ([[A doctrine of salvation must say what saves, how, and whom|§12.1.8]]; tested in [[12.3 Divine Authority#12.3.8 The Four Insufficiencies|§12.3.8]]).

Revelation isn’t shown impossible. One thing does follow: no delivery advantage can be kept without the corresponding loss.

**Depends on:** [[A doctrine of salvation must say what saves, how, and whom]] ([[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]])

## The Fulfillment Timing Problem

*[[The Fulfillment Timing Problem|Disjunction]] · [[12.3 Divine Authority#12.3.5 Prophecy|§12.3.5]]*

As public evidence: was the meaning of a prophecy there beforehand, or fixed by the event?

- **If the meaning was available beforehand,** four further conditions must be met: the text predates the event, the text fits this event better than its competitors, the actors aren’t following the text to manufacture the correspondence, and misses are counted. The prediction’s strength as evidence tracks the support for those four.
- **If it was fixed through the event afterward,** the fulfillment is retrospective fit. Whether it is called typology or *sensus plenior*, a meaning disclosed only through the alleged fulfillment can’t also serve as its independent advance prediction ([[A reply that fits every outcome explains none]]).

Only the first reading offers evidence, and only as far as its four conditions are supported. This doesn’t deny the moral, political, liturgical, typological or theological value of prophetic literature, and it doesn’t assume in advance that every cited case fails.

## The Uniform Requirement Problem

*[[The Uniform Requirement Problem|Disjunction]] · [[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]*

If minds differ in what they can register, how can awareness of God be required of everyone?

- **If the requirement is adjusted for access or capacity,** people can’t be blamed for failing to believe what they had no adequate opportunity to understand. Explicit belief is then no longer required of everyone.
- **If it is met by a different route of revelation,** access may be restored, but the route’s availability and clarity must be shown rather than inferred from the disputed faculty, since an account of salvation must name the channel it relies on and whom that channel reaches ([[A doctrine of salvation must say what saves, how, and whom|§12.1.8]]; tested in [[12.3 Divine Authority#12.3.8 The Four Insufficiencies|§12.3.8]]).
- **If it stays a uniform requirement,** it must explain why unchosen differences in access don’t determine who can satisfy it.

Either the condition varies with access, access is independently supplied, or unequal access remains part of the judgment. Calling the missing capacity universal doesn’t make a uniform demand fair.

**Depends on:** [[A doctrine of salvation must say what saves, how, and whom]] ([[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]])

## The Witness Protection Problem

*[[The Witness Protection Problem|Disjunction]] · [[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]*

What freedom or good does divine hiddenness protect?

- **If hiddenness protects freedom to decide whether God exists,** it withholds the evidence that would make the option available, and a person can’t responsibly choose between alternatives they have no fair opportunity to recognize. Ignorance doesn’t widen that freedom; it removes a condition of exercising it.
- **If hiddenness protects freedom to trust or give allegiance,** evidence can settle God’s existence without determining that further response.
- **If it protects individual discovery, formation, or noncoercive relationship,** those are goods for each person, so the spread of hiddenness should track them rather than birthplace and era. No account shows how the actual distribution of access beats plain address to everyone or why divided populations differ in ways relevant to those goods. The pattern is already what human testimony predicts, and [[A reply that fits every outcome explains none|an appeal that fits every distribution supplies no evidence for itself]].
- **If it protects a shared good of humans carrying the message to one another,** the defense must explain why eternal stakes ride on whether others discharged that responsibility (the transfer burden of [[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]). It must also specify who receives that good, how it compares with what the unreached lose, and why a less costly route wasn’t available ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).

Only the freedom to trust survives settled evidence, and it needs no hiddenness to protect it. The first freedom is removed by hiddenness, and the third and fourth remain unsupported by the observed distribution until such an account is given.

## Calibration cannot be used twice

*[[Calibration cannot be used twice|Dissolution]] · [[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]*

An appeal to deliberately calibrated evidence may block an inference from apparent disconfirmation, and it may connect difficulties so that they no longer compound. It cannot also count the resulting evidential situation as confirmation unless it shows that the observed mixture is likelier on calibration than on its rivals, including the rival on which no one is calibrating anything. If the evidence had leaned just as far the other way, would the same explanation have worked just as well? Held evenly, the model predicts an evidential situation in which neither side’s reading is surprising, and it therefore discriminates between them less than either party wants.

*Scope.* The dissolution grants that a calibration model may be true, that a tradition may hold it for independent reasons, and that connected difficulties don’t compound. It doesn’t make the model meaningless or settle whether any particular text is inspired. It fixes only that blocking disconfirmation and claiming confirmation cannot be combined without showing that the observed mixture is likelier on calibration than on its rivals.

**Depends on:** [[A reply that fits every outcome explains none]] ([[12. Exodus|Chapter 12]])

**Dissolves:** the use of a calibrated-disclosure model both to neutralize disconfirming evidence and to treat the resulting ambiguity as evidence for the position it protects

## The trust analogy equivocates

*[[The trust analogy equivocates|Dissolution]] · [[12.3 Divine Authority#12.3.7 Faith and Belief|§12.3.7]]*

Where required faith is defended by analogy to ordinary interpersonal trust, ordinary trust is *fiducia*, extended to a person whose existence and relevant history are already available. If an account of salvation also requires assent that Jesus was raised, it asks for something prior: belief that a particular event occurred, and an identification of its subject, which is what the required set of claims asks for. The trust analogy cannot establish that historical proposition. Either it concerns *fiducia*, in which case the existence, event, and identity of its object must already have been established; or it is stretched to supply that prior *assensus*, in which case it is no longer the ordinary trust that made the analogy plausible. If the revealer and event have been independently identified, the set escapes this objection and carries the adequacy of those identifying grounds instead.

**Dissolves:** the defense of required faith by ordinary-trust analogy where the object hasn’t already been adequately identified

## The Chain-of-Custody Problem

*[[The Chain-of-Custody Problem|Disjunction]] · [[12.3 Divine Authority#12.3.7 Faith and Belief|§12.3.7]]*

What authenticates the human chain the faith had to travel?

- **If the chain is authenticated by independent historical or philosophical standards,** those standards do the authenticating, not the chain, and confidence must track their strength.
- **If it is authenticated by its own transmission of divine revelation,** the divine source still needs an authentication that doesn’t presuppose the chain ([[A reply that fits every outcome explains none]]), which is the burden of [[The Sign–Source Dilemma]] ([[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]]).
- **If it is authenticated by internal testimony, communal authority or direct encounter,** that route must explain its own reach and how it discriminates among incompatible claimants, which is the burden of [[The Sign–Source Dilemma]] ([[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]]).

Human mediation is compatible with warranted faith. It isn’t self-authenticating merely because its reported object is divine.

**Depends on:** [[A reply that fits every outcome explains none]] ([[12. Exodus|Chapter 12]]); [[The Sign–Source Dilemma]] ([[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]])

## Faith discriminates nothing

*[[Faith discriminates nothing|Dissolution]] · [[12.3 Divine Authority#12.3.7 Faith and Belief|§12.3.7]]*

Where faith is offered in a dispute as an independent ground for what the evidence doesn’t warrant on its own, it must discriminate among candidates the disputants can tell apart. Adherents of mutually exclusive traditions reach their own conclusions by a method described in the same terms and with the same sincerity, so the method alone doesn’t select among them. Either faith independently warrants a particular conclusion, in which case it still owes an account of what tells that conclusion from its rivals. Or it is commitment downstream of grounds already had, in which case the grounds do the discriminating and faith cannot carry a belief the grounds are admitted not to support.

**Depends on:** [[A reply that fits every outcome explains none]] ([[12. Exodus|Chapter 12]])

**Dissolves:** faith as an independent public ground for belief; an externalist warrant is left standing, but it settles nothing between the disputants, since none of them can check it

## The Faith-Condition Problem

*[[The Faith-Condition Problem|Disjunction]] · [[12.3 Divine Authority#12.3.7 Faith and Belief|§12.3.7]]*

On salvation accounts that make conscious assent, trust or explicit belief necessary or evidentially central: if salvation turns on belief, what job is faith doing?

- **If faith is a condition the person must satisfy,** the account must show that people have adequate access to what they’re asked to believe and explain what they can do to meet the condition. That is the uniform-requirement problem this reading inherits, which is the burden of [[The Uniform Requirement Problem]] ([[12.3 Divine Authority#12.3.6 Divine Hiddenness|§12.3.6]]).
- **If it is a state produced by grace or election,** the direct-control objection recedes, but its distribution belongs to providence rather than to the recipient’s compliance, which is the burden of [[The Chosen History Problem]] ([[12.3 Divine Authority#12.3.1 Providence|§12.3.1]]).
- **If it is evidence of salvation already conferred,** faith can identify a condition without causing it, but it can’t serve as the gate it was invoked to explain.
- **If it is interpersonal trust after identification,** the trust may be coherent, but Scripture, prophecy, miracles, and hiddenness must identify its object before trust begins, which is the burden of [[The Sign–Source Dilemma]] ([[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]]).

These roles may coexist. A defender must distinguish which role is doing the work at each step, and if a set combines roles, it inherits every applicable burden; it may not use one role’s advantages while disclaiming its burdens.

## A saving message must pass four tests

*[[A saving message must pass four tests|Diagnostic]] · [[12.3 Divine Authority#12.3.8 The Four Insufficiencies|§12.3.8]]*

Four independent tests apply to any message made a requirement for salvation or culpable rejection:

- **delivery** asks whether an adequate presentation reaches the person;
- **clarity** asks whether the required content is intelligible through the set’s authorized interpretive channel;
- **compellingness** asks whether the grounds a person has let them assent responsibly, rather than merely on command;
- **historicity** asks whether the event asserted as indispensable occurred.

A set fails only the tests whose loads it retains. A second channel may carry a load, but then only the combined channel is sufficient. Passing one test supplies no result on the other three.

*Scope.* The diagnostic doesn’t assume that salvation always requires explicit belief, that scripture must operate without community or grace, or that disagreement by itself proves obscurity. It fixes what each selected set requires before testing whether the requirement is met.

**Depends on:** [[A doctrine of salvation must say what saves, how, and whom]] ([[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]]); [[The Delivery Tradeoff]] ([[12.3 Divine Authority#12.3.4 Scripture|§12.3.4]])

## A real event doesn’t bring its own report to everyone

*[[A real event doesn’t bring its own report to everyone|Dissolution]] · [[12.3 Divine Authority#12.3.8 The Four Insufficiencies|§12.3.8]]*

Grant that the indispensable event occurred. Who heard about it, what did they understand, and what reason did they have to believe the report? Its occurrence doesn’t establish that an adequate report reached each person, that the required content is intelligible through the authorized channel, or that the grounds they have let them assent responsibly. Those are claims about distribution, interpretation, and reception rather than the past. The account of salvation must therefore supply its own bridge and evidence for each load it retains.

**Depends on:** [[A saving message must pass four tests]] ([[12.3 Divine Authority#12.3.8 The Four Insufficiencies|§12.3.8]])

**Dissolves:** the assumption that showing the event occurred also shows that the message was delivered, clear, or compelling

## A moral gap needs a specified bridge before it points to God

*[[A moral gap needs a specified bridge before it points to God|Diagnostic]] · [[12.3 Divine Authority#12.3.9 The Moral Gap|§12.3.9]]*

Before a moral gap can identify divine assistance, an account must specify:

- the moral demand allegedly exceeding present capacity
- whether the incapacity is natural, acquired, culpable, or universal
- what change would make compliance possible
- how the proposed assistance produces that change
- what tells divine assistance from social formation, habituation, institutional support, revised understanding, or grace working through those same means

If the demand is revised, the original Kantian gap hasn’t been bridged but declined. If assistance is retained, the existence of the gap establishes a need for a bridge only conditionally; it doesn’t identify the bridge by itself.

*Scope.* The diagnostic doesn’t deny grace, reduce moral transformation to one natural mechanism, or establish the relational account of morality. It prevents the distance between demand and present performance from serving as evidence for a uniquely divine remedy without the missing comparative argument.

**Depends on:** [[A reply that fits every outcome explains none]] ([[12. Exodus|Chapter 12]])

## The Moral Credit Problem

*[[The Moral Credit Problem|Disjunction]] · [[12.3 Divine Authority#12.3.10 Borrowed Moral Capital|§12.3.10]]*

Does a tradition’s moral influence show that it is true, or only that it came first?

- **If it establishes historical genealogy,** the tradition selected, transformed or transmitted particular commitments. That history is compatible with both true and false supernatural claims.
- **If it establishes religious authentication,** the argument owes a bridge from valuable effects to this tradition’s truth: an independent case that the valuable effects are more likely given this tradition’s divine truth than given human cultural development or rival sacred genealogies. Calling the effects *valuable* also needs a moral criterion that doesn’t presuppose the authority being authenticated ([[A reply that fits every outcome explains none]]).

Antecedents don’t erase genuine transformation, and genuine transformation doesn’t by itself authenticate revelation: genealogy remains history, and only the independently defended bridge can add evidential force. The magnitude and shape of Christian influence remain questions for comparative history; at issue here is only the evidential use of whatever influence that history establishes.

## A command account must separate goodness from obligation

*[[A command account must separate goodness from obligation|Diagnostic]] · [[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]*

A divine-command account must distinguish the **goodness** of the commanded act from its **obligatoriness**, then specify:

- what gives the commander standing to bind the addressee
- whom that standing governs and over which matters
- whether the command creates a new duty, selects among permissible options, or declares a duty already grounded in another subject’s claim
- what limits follow from love, justice, welfare, covenant, consent, or the addressee’s own standing
- how the commander and command are identified without presupposing the authority being tested

A command may specify an obligation. It cannot establish its own jurisdiction merely by being issued.

*Scope.* The diagnostic doesn’t restore the simple Euthyphro dilemma, deny that social relations can generate duties, or assume that every obligation must be reducible to welfare. It tests the distinct authority step on which modified divine command theory depends.

Issuance and unlimited power do not establish jurisdiction. Until the authority-conferring relation, its scope, the command’s contribution, and the source’s authentication are independently supplied, no obligation follows from the bare fact of command; a supplied account survives only at the scope it earns.

## Divine punishment must be specified before it is called just

*[[Divine punishment must be specified before it is called just|Diagnostic]] · [[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]*

Before a divine consequence can be defended as just punishment, an account must specify:

- the wrong and whose standing it violated
- the agent’s capacity, knowledge, control, and contribution to that wrong
- God’s role as creator, selector of circumstances, determiner of outcomes, injured party, lawgiver, public judge, protector, or healer
- the relation that gives God jurisdiction in that role
- whether the consequence is retributive, protective, deterrent, remedial, annihilative, restorative, or the result of self-exclusion
- how its severity, duration, distribution, and exit conditions answer to that purpose
- whether the governing rule and stakes were adequately available to the person judged

Creation alone establishes neither that each outcome was arranged nor that God has unlimited standing to punish, and lack of personal injury establishes neither lack of public jurisdiction nor proportionality.

*Scope.* The diagnostic doesn’t deny divine judgment, assume that agents are the undetermined source of their acts, or treat every consequence as retribution. It prevents causal authorship, public authority, desert, protection, and restoration from performing one another’s work without the required bridge.

“God judges” supplies none of the required specifications. A punitive branch earns desert only after fixing providential authorship, jurisdiction, purpose, responsibility, proportionality, and access; changing any one of them changes the judgment being defended and may not be reversed when another objection arrives.

**Depends on:** [[A command account must separate goodness from obligation]] ([[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]); [[The Chosen History Problem]] ([[12.3 Divine Authority#12.3.1 Providence|§12.3.1]]); [[A doctrine of salvation must say what saves, how, and whom]] ([[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]])

## The Ark-or-Exit Problem

*[[The Ark-or-Exit Problem|Disjunction]] · [[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]*

On historical-local readings that keep the divine warning and the ark as an actual means of rescue: if the flood was local, why build a world that floats instead of leaving the water’s path?

- **If safe land was reachable,** the warning could have sent Noah’s household and its dependent animals there, just as Lot’s household is warned out of Sodom before its destruction. The ark and the year aboard weren’t needed for rescue.
- **If no safe land was reachable,** the local reading owes what blocked migration during the same advance period in which the ark could be built. The farther the water must extend to close every exit, the more planetary scale the reading brings back.

Locality removes the need for a global flood. It also removes the clearest need for an ark.

## The Two Penitents Problem

*[[The Two Penitents Problem|Disjunction]] · [[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]*

On accounts that remit eternal liability: is completed restitution to the injured person a necessary condition of that remission?

- **If completed restitution is required,** the account must state its timing, the scope of the requirement, and what governs cases where the injured person is dead, unreachable, or unaware. It must distinguish completed repair from the willingness to repair and identify any exceptions rather than borrow a different remission condition when no one can repair the harm (*[[A doctrine of salvation must say what saves, how, and whom]]*, [[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]], clauses (3), (5) and (7)).
- **If completed restitution is not required,** the same remitted status may coexist with different original assessments and continuing duties toward the injured person. The account must state whether willingness to repair is part of repentance, whether subsequent repair evidences that repentance, and what happens when an agent refuses repair that remains possible. Calling repair a fruit does not make it optional; calling pardon a gift does not show that the original judgment ignored harm (*[[A doctrine of salvation must say what saves, how, and whom]]*, [[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]], clause (3)).

The condition must stay the same across the comparison. Remission settles the liability the account says it settles; it does not by itself perform restitution or establish how the original desert was assessed.

Separate reparative duties do not alone show that punishment answers only an offense to God: public judgment of creaturely injuries remains a distinct rationale that [[Divine punishment must be specified before it is called just|an account of divine punishment can specify]]. A further objection must reach the actual mercy, repentance, or justification account rather than infer from equal pardon that the original judgment ignored harm. On the doctrine’s own account of destiny, degree and duration, the sentence doesn’t measure the harm.

## The Tuned-for-Hell Problem

*[[The Tuned-for-Hell Problem|Disjunction]] · [[12.3 Divine Authority#12.3.12 Divine Punishment|§12.3.12]]*

For accounts that combine a sustaining criterion for divine tuning with a doctrine of endless conscious punishment: if the criterion certifies both this world and hell, what is hell?

- **If hell sustains conscious beings indefinitely,** then it meets the stated sustaining condition. Indefinite continuation does not by itself establish better or best tuning ([[The Hell Is Fine Problem]], [[10.1.9 The Fine-Tuning Argument|§10.1.9]]).
- **If hell doesn’t sustain them,** conditional immortality or universal restoration is taken, and endless conscious punishment is given up.
- **If the criterion is revised to exclude hell,** some further difference between the two environments has to be named. Naming one is the one route left, and the named difference must not also exclude this world.

The doctrine and the criterion can be held separately; the problem arises for whoever holds both. If someone keeps the bare criterion alongside endless conscious punishment, the criterion admits both sustained life and sustained torment. The pair is not thereby inconsistent; the criterion alone fails to distinguish benevolent provision from torment.

Calling the created order tuned for its occupants requires a further rule about duration, welfare, and whose good is being assessed. Each of the three rules fails: a rule for each occupant fails every damned person, an aggregate rule trades persons for a sum, and a rule for the completed history returns to one of those two.

## The Law Fork

*[[The Law Fork|Disjunction]] · [[12.4 Problems of Evil#12.4.1 Teleological Evil|§12.4.1]]*

The laws build suffering into nature. Why are they the way they are?

- **If God could have chosen different laws,** selecting this law-set includes selecting the suffering it entails.
- **If the laws follow necessarily from God’s nature,** the suffering is rooted in that nature rather than moved away from God, and the necessity removes contrary selection.
- **If the laws are external constraints God couldn’t alter,** two cases differ. In the demiurge case, God didn’t make the contingent material, which limits divine power over the order being explained and gives up the omnipotence creator theism claims. A necessary bar on what can exist together doesn’t limit omnipotence, which never ranged over contradictions, but then the laws come with the ends God chose, selecting the suffering as in the first branch ([[Using power makes this happen, not that]], [[11.7 Agency#11.7.1 Omnipotence|§11.7.1]]).
- **If created agents corrupted the laws,** particular harms may be theirs. But the design confers or permits their power over the natural order. The capacity to suffer, the laws that govern it, and the permission itself still answer to the design, and that is the first branch’s selection again: the question returns to the permission their power was granted.

No branch leaves the law-set both attributable to God and outside the responsibility question.

## The Whose-Law Problem

*[[The Whose-Law Problem|Disjunction]] · [[12.4 Problems of Evil#12.4.2 Divinely Legislated Evil|§12.4.2]]*

Whose law is it, and what authority does it keep?

- **If the law is God’s ideal will,** the permitted harm is attributed directly to the divine legislator and can’t be assigned solely to creaturely misuse ([[A command account must separate goodness from obligation]], [[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]).
- **If it is an accommodation of an entrenched practice,** the defender must identify the restrained evil and name the best feasible rule available within the claimed constraints. The defender must also state the moral standard by which the temporary permission counts as an improvement, and what the victims of the rule were left to bear, because [[A greater good must be named before it justifies suffering|a greater good must be named before it justifies suffering]] ([[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If it is a rule later corrected by progressive revelation,** the earlier statute wasn’t the final moral norm and may not be cited as one elsewhere.
- **If it is culturally conditioned human legislation attributed to God,** divine legislative authorship recedes, but the text surrenders the direct-revelation claim used to authenticate it.

Ideal divine authorship carries the moral content of the statute; accommodation and progressive correction surrender its status as the final norm, and owe an account of the victims who remain and of the standard that does the correcting; human attribution removes divine authorship by surrendering the revelation claim. No branch preserves all four advantages.

## The Conquest Texts Problem

*[[The Conquest Texts Problem|Disjunction]] · [[12.4 Problems of Evil#12.4.3 Divinely Commanded Evil|§12.4.3]]*

What do the conquest and captivity texts attribute to God?

- **If the texts attribute literal divine directives to God,** the defense must justify the means or establish desert for every class harmed, since [[Guilt does not travel|guilt does not travel]] ([[12.1 Creation to Salvation#12.1.6 Inherited Guilt|§12.1.6]]). A preventive defense must show why the named end required the commanded means; a retributive defense must establish the desert of every class subjected to killing or captivity, which is the burden of [[Justice owes its standard]] ([[11.9 Moral Act#11.9.2 Righteousness|§11.9.2]]). If the defense is that God may end any life he gave, it must show why he can’t wrong the one whose life he takes.
- **If they record conventional war hyperbole,** the literal scope is reduced. But two things still need an answer: the narratives that treat incomplete destruction as disobedience, and the harms the non-total reading keeps, which is the burden of [[The Age-Old Problem]] ([[12.1 Creation to Salvation#12.1.2 Genesis as Primeval History|§12.1.2]]).
- **If they record human wartime judgments later attributed to God,** direct divine authorship recedes, and with it the revealed-authority claim that the same texts are cited to support. Once material is identified as human, it can’t be quoted back as divine law. That is the burden of [[The Whose-Law Problem]] ([[12.4 Problems of Evil#12.4.2 Divinely Legislated Evil|§12.4.2]]).
- **If they record commands later corrected by progressive revelation,** the later standard must be named, and the earlier command must stay provisional rather than being restored whenever convenient.

No branch preserves plain divine authorship, perfect goodness and freedom from justificatory burden together.

## A greater good must be named before it justifies suffering

*[[A greater good must be named before it justifies suffering|Diagnostic]] · [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]*

Before any theodicy can justify suffering by a greater good, whether the good is cited as explaining, permitting, outweighing, defeating or redeeming it, the defense must identify:

- the good produced or protected
- who receives it
- whether and how it may be compared with the suffering
- whether gains to one person may justify losses imposed on another
- the less harmful alternatives being ruled out
- any rights or side constraints that outcome improvement may not override
- whether the suffering causes, enables, risks, accompanies, or is merely followed by the nominated good

An unspecified good, beneficiary, or relation cannot do justificatory work merely by being called greater.

An unspecified greater good explains no suffering. Once the comparison rule, distribution rule, side constraints, and suffering–good relation are supplied, the defense is answerable to its own least-harm and recipient conditions; those specifications are the argument, not details that may remain indefinitely unstated.

## The Salvation-Count Fork

*[[The Salvation-Count Fork|Disjunction]] · [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]*

For an account claiming to justify a lower salvation count among the same people, what supports the choice?

- **If the count is not its sole standard of value,** the account must name the independent goods and defend their ranking against the additional restoration. It cannot use a salvation-only measure to establish its end and abandon that measure to justify the loss ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If the count is its sole standard and a higher-count history is both feasible and permissible,** the lower count is not best by that standard. An independent good cannot reverse that ranking while the count remains the sole standard of value.
- **If the sole-count standard is retained but no higher-count history is feasible,** the account must establish the relevant constraint. That would explain a limit on what can be achieved, not make fewer restored better by the accepted measure ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If the sole-count standard is retained and higher-count histories are feasible but none is permissible,** the account must specify the right or side constraint that excludes them and defend its authority. The claim is then about the best permitted outcome, not a reversal of the unrestricted value ranking ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).

The account must defend a different value measure, establish a limit on feasible or permissible histories, or accept that its outcome is worse by its own standard. This fork doesn’t establish that a higher-count history is feasible, nor that a person may be sacrificed to improve the total.

## The Grim Reaping Problem

*[[The Grim Reaping Problem|Disjunction]] · [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]*

Where completion, evangelization or further repentance is offered as the reason for delay: what is the delay waiting to complete?

- **If it waits for a fixed tally of persons restored,** the tally can state a stopping point. But it counts only the completed side. Under an aggregative mercy defense, the account must also include the persons lost during the interval, and show why continuing improves rather than worsens the good invoked to justify it.
- **If it waits for a proportion of humanity,** the denominator, target, and relevant time must be stated. Once a target is met, it no longer explains delay; an unmet target explains continued waiting only if the waiting is expected to move the proportion toward it rather than away.
- **If it waits for proclamation among all nations,** geographic or communal reach can supply a mission condition. It doesn’t supply a number or ratio of persons restored, and the account must say why delivery rather than reception is the stopping fact.
- **If none of these is a public stopping condition,** patience may remain a posture of mercy, but the appeal no longer explains why this interval continues rather than ending now.

Delay can be mercy only if the account specifies what it waits for and the waiting serves that end; a trigger with no stopping condition can’t explain why the interval stays open. This predicts no date, assumes no population estimate, and doesn’t deny that a theology may refuse an aggregative measure or leave the timing undisclosed. A non-aggregative account owes its own reason for the interval rather than the calculation tested here.

**Depends on:** [[The Bridge Premises]]; [[The No Apparent Future Problem]] ([[12.2 Messiah and Judgment#12.2.6 Final Judgment|§12.2.6]]); [[A doctrine of salvation must say what saves, how, and whom]] ([[12.1 Creation to Salvation#12.1.8 Salvation|§12.1.8]])

## The Victimless-Agency Dilemma

*[[The Victimless-Agency Dilemma|Disjunction]] · [[12.5 Theodicies#12.5.2 Free-Will Theodicy|§12.5.2]]*

Does a choice only matter if someone actually gets hurt?

- **If morally significant choice doesn’t require successful victimization,** the harm isn’t what the freedom required. If culpability can consist in disobedience directed at God, inward intention or a prevented attempt, responsible agency is possible without another subject’s suffering.
- **If it does require it,** the reading owes a reason why the cost had to fall on victims. It must explain why the required consequences include severe involuntary harm rather than changed relationships, lost opportunities, bounded corrective costs, or prevention after the agent’s intention and attempt are fixed ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).

On a literal suffering-free Eden, the tradition itself supplies a responsible obedience test before suffering, so treating the Fall’s harms as punishment or propagation needs a further justification beyond freedom. If completed harm is needed for some consequence, that consequence, not freedom, must justify the victim’s cost, so the free-will label can’t do both jobs.

This doesn’t show that every interpersonal good is available without risk, that prevented attempts have every consequence completed acts have, or that a nonliteral Eden supplies a historical counterexample; it blocks the inference from the value of responsible agency to the necessity of victims.

**Depends on:** [[A command account must separate goodness from obligation]] ([[12.3 Divine Authority#12.3.11 Divine Command Theory|§12.3.11]]); [[A greater good must be named before it justifies suffering]] ([[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]])

## The Free-Will Defense Fork

*[[The Free-Will Defense Fork|Disjunction]] · [[12.5 Theodicies#12.5.2 Free-Will Theodicy|§12.5.2]]*

What work does a free-will response claim to do?

- **If the response is only a logical defense,** it can’t also serve as God’s actual reason for any particular suffering. A coherent possible model need only show that significant freedom and unavoidable risk are compatible with God.
- **If it is a theodicy,** it must identify the freedom actually protected, then show why the range, magnitude, and distribution of suffering are necessary or proportionate to it ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).

A secondary-cause account may occupy either branch: under a defense it explains how harm remains possible, while under a theodicy it must also justify the actual risk, safeguards, preventable cases and alternatives. A compatibilist account may also attempt either job, but it gives up Plantinga’s transworld-depravity premise and owes a different reason for keeping these risks. An explanatory branch must choose its account of agency, say whether the risk or each particular harm is the means, and compare available safeguards and less harmful alternatives; changing branches changes what the defense has established.

## The Earned-Virtue Problem

*[[The Earned-Virtue Problem|Disjunction]] · [[12.5 Theodicies#12.5.3 Soul-Making Theodicy|§12.5.3]]*

What does developing virtue contribute that justifies its cost?

- **If development is required for perfect goodness as such,** the doctrine of a necessarily good divine character contradicts that universal requirement. This doesn’t refute a claim restricted to creaturely excellence ([[A God who acts morally incurs the conditions of acting]], [[11.9 Moral Act#11.9.1 Benevolence|§11.9.1]]).
- **If development or free appropriation is a distinct creaturely good,** its absence from divine character doesn’t by itself establish divine inferiority. The account must identify that good and explain why acquiring it requires the suffering at issue.
- **If development adds no relevant good, and the same complete virtue is available without the ordeal,** the ordeal can’t be justified by the value of development: the equivalent less harmful route defeats that necessity claim ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).

Divine and angelic goodness test the proposed requirement; they don’t alone settle what can be conferred on a finite creature without its own appropriation. Merely naming a gentler route doesn’t demonstrate its feasibility. Does any such good justify the cost actually imposed? That belongs to the distribution test ([[12.5 Theodicies#12.5.5 Skeptical Theism|§12.5.5]]).

## No Stakes, No Courage

*[[No Stakes, No Courage|Disjunction]] · [[12.5 Theodicies#12.5.3 Soul-Making Theodicy|§12.5.3]]*

What is claimed of the stakes-virtues: courage, fortitude, patience, and perseverance?

- **If God exercises them in the same vulnerable sense as creatures,** the account must supply the genuine risk or loss that exercise consists in. Aseity and impassibility can’t remove every stake while keeping that same exercise.
- **If they are creature-specific excellences,** their absence from divine character doesn’t alone establish divine inferiority. Their value must justify the costs of acquiring and exercising them; calling them the highest creaturely goods doesn’t settle that comparison.
- **If the divine predicates are analogical,** the account must specify the common content and the difference. The analogy can’t both withdraw every stake and keep the creaturely exercise unchanged.

Without the relevant stake there is no courage in that same sense. The name *virtue* doesn’t settle whether the resulting creaturely good justifies the imposed suffering; that is a further question.

**Depends on:** aseity and impassibility as the classical doctrine claims them ([[11.3 Aseity and Modal Standing#11.3.4 Impassibility|§11.3.4]])

## The Soul-Making Problem

*[[The Soul-Making Problem|Disjunction]] · [[12.5 Theodicies#12.5.3 Soul-Making Theodicy|§12.5.3]]*

What good justifies the suffering, and who receives it?

- **If each instance of suffering is claimed as the means of forming the one who bears it,** cases can contradict the proposed function by killing, incapacitating, traumatizing or deforming that bearer. If damage destroys a capacity, it doesn’t thereby develop that capacity.
- **If the good is a world with real stakes, where stable laws make real harm possible,** the account concerns a risk structure, not a formative purpose for every injury. It must justify the actual severity, distribution, safeguards, and alternatives, not only the possibility of harm ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If another person’s virtue is the good,** the sufferer bears a cost whose benefit may never become their own. By the golden rule the tradition itself teaches (Matt 7:12), no one may impose on another, for others’ gain, a cost they would refuse in that person’s place ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If the more harmful route is said to be necessary,** the account must exclude feasible gentler routes to the same good. Bounded challenge, voluntary cost, uncertainty, harmless temptation and prevented wrongdoing are comparisons to assess, not proof by themselves of a complete feasible alternative. Two features of the doctrine show that real stakes don’t require harm that destroys agency: its own caps on harm within real trials, and the choice among goods that heaven gives even to those with no earthly choices ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If formation is completed after death,** completion alone shows neither that earthly harm was indispensable nor that the history did no formative work. The account must connect that history to the completed person and justify its costs; later repair alone doesn’t show the injury was needed ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).

A risk-based explanation must justify the structure that permits harms, including those that form no one. If a harm destroys a capacity, it can’t be described as developing it, though that doesn’t rule out every possible permission of the risk. Type-level risk, benefits to others, and completion after death carry their own obligations of necessity, allocation, proportionality, and continuity, and switching between them doesn’t discharge those obligations.

**Depends on:** [[The Victimless-Agency Dilemma]] ([[12.5 Theodicies#12.5.2 Free-Will Theodicy|§12.5.2]]); [[A greater good must be named before it justifies suffering]] ([[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]])

## The Redemption Authorization Problem

*[[The Redemption Authorization Problem|Disjunction]] · [[12.5 Theodicies#12.5.4 Redemption Theodicy|§12.5.4]]*

Does eventual redemption license permitting the suffering in the first place?

- **If the suffering is gathered into eventual union with God,** redemption after the harm is explained, but authorization to permit it isn’t ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If the suffering heals or loosens the will,** the account becomes medicinal. Where the suffering instead destroys the relevant capacity, that destruction can’t be credited with developing the capacity merely because a later act restores it ([[The Soul-Making Problem]], [[12.5 Theodicies#12.5.3 Soul-Making Theodicy|§12.5.3]]).
- **If horror is required for a uniquely greater union,** the account becomes a *felix culpa* greater-good defense, and must show why that good was unavailable without horror ([[A greater good must be named before it justifies suffering]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]).
- **If permission rests on an independent reason,** that reason, not redemption, justifies the permission and must be assessed separately.

Redemption can answer what becomes of suffering without authorizing its permission, and in every branch defeat must belong to the very person who bore the harm.

## The One-Way Darkness Trilemma

*[[The One-Way Darkness Trilemma|Disjunction]] · [[12.5 Theodicies#12.5.5 Skeptical Theism|§12.5.5]]*

How far does skepticism about God’s reasons reach?

- **If the skepticism is modest,** a confident inference to gratuitousness may be blocked, but no positive explanation of the suffering is supplied.
- **If it is strong,** the same move disables the theist’s own inferences to divine purposes. Apparently pointless suffering may stop counting as evidence, but so do inferences from apparent order, providence, answered prayer or historical pattern to divine purposes.
- **If revelation supplies the asymmetry,** revelation must be authenticated without relying on the purpose-reading declared unreliable ([[The Sign–Source Dilemma]], [[12.3 Divine Authority#12.3.3 Miracles|§12.3.3]]).

Skepticism can limit an inference or supply an independently warranted asymmetry, but it can’t be drawn on in one direction only. Local duties to prevent suffering remain intact: this concerns global evidence, not moral paralysis.

## The Beatitude Loophole Problem

*[[The Beatitude Loophole Problem|Disjunction]] · [[12.6 The Passover of Christ#12.6.1 The Greatest Loophole|§12.6.1]]*

With guaranteed beatitude and a salvation-only outcome ranking granted: does that ranking also supply a complete rule for creaturely action?

- **If creatures must maximize that outcome without an overriding constraint,** the reading must accept what its full set of premises implies about action. The reading assumes separately that secure beatitude outranks the earthly goods forgone. Comparability, aggregation, and monotonicity leave that ranking open ([[The Bridge Premises]], [[12.5 Theodicies#12.5.1 Greatest Good|§12.5.1]]). The reading also supplies the authority and action principle that the ranking alone does not establish. A further stipulated branch of that construction belongs to [[The Irrevocable Loss Problem]] ([[12.6 The Passover of Christ#12.6.2 The Greatest Sacrifice|§12.6.2]]).
- **If the outcome ranking does not supply that complete rule,** a right, duty, reservation of authority, or other action principle blocks the inference from the ranked outcome to a creature’s permission or obligation to produce it. The account may retain a salvation-only outcome ranking while denying that the ranking exhausts right action; it must apply the additional constraint consistently.

These horns assume the beatitude guarantee. Denying or withholding that guarantee blocks a premise of the outcome comparison; it does not by itself show that salvation is an incomplete measure of value. Revising the outcome ranking and rejecting the action bridge are different replies, and each must be carried consistently through the doctrines that use it. Guaranteed beatitude alone supplies neither creaturely authority nor a license to act.

## The Irrevocable Loss Problem

*[[The Irrevocable Loss Problem|Disjunction]] · [[12.6 The Passover of Christ#12.6.2 The Greatest Sacrifice|§12.6.2]]*

Does the cross rank highest because Christ gave up beatitude forever? Resurrection restores him to life. It cannot undo his death or give him back the time he lost.

- **If greatness is measured by the permanent forfeiture of beatitude,** the hypothetical figure gives up more on that measure. Christ rises to glory.
- **If it is measured on another dimension,** then intensity, innocence, divine condescension or the value of what was temporarily relinquished has to be named and defended in its own right, and the comparison on irreversibility is conceded.

The passion remains a real sacrifice. An overall ranking requires an account of which costs count and how they are weighed.

## The Purpose Problem

*[[The Purpose Problem|Disjunction]] · [[12.7 What About a Novel God|§12.7]]*

Grant the arguments a mind. What does it want?

- **If the arguments are given the classical extension,** every burden already pressed follows with it. Perfect goodness, concern for creaturely welfare, desire for worship or salvation, exhaustive foreknowledge, and providential control are added, and the theodicy, hiddenness, revelation, and selected-history burdens follow ([[Every reply must be carried through]], [[12.8 No Exit|§12.8]]).
- **If they are given the novelty extension,** temporality, an open future, desire for unforeseen creaturely difference, and enough restraint not to script the field are added. Suffering and nonintervention no longer contradict attributes not claimed, but curiosity alone doesn’t predict their magnitude, hiddenness, religious diversity or frequency, and the extension must answer comparisons with safer worlds that still produce novelty ([[Every reply must be carried through]], [[12.8 No Exit|§12.8]]).

The comparison shows that the cosmological, design, and fine-tuning arguments leave the motive open, and that the two extensions differ in internal burden; it does not rank the creators by how probable the evidence makes them. They aren’t the only two. An open theist keeps perfect goodness with an open future, and so keeps the burdens of suffering and hiddenness from the first and the risk of an unsettled history from the second. Each extension is an additional hypothesis that must show how it could be true, how likely it is, and what it answers for morally, and without an independently defended bridge from source to character ([[10.1.4 The Necessary Foundation Argument|§10.1.4]]), none may be read back into the existence argument as though already established.

Against the cores granted, the novelty extension fits: a kalam creator is temporal from creation, and design and fine-tuning leave learning open; pure-actuality arguments are the exception ([[10.1.5 Cosmological Arguments|§10.1.5]]). The classical extension also owes an account of why desire for divine attention is a perfection while curiosity, a trait admired in finite minds, is a defect.
