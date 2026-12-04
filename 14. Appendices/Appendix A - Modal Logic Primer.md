The argument runs in modal logic: the logic of what must be, what could be, and what could not be. This appendix assumes a reader has never studied it. More importantly, it teaches the vocabulary in the order [§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md) uses it.

That order is not the standard one. Many introductions begin with possible worlds and define possibility by counting across them. This one begins with the ordinary question—is this a way things can actually be?—and follows that question to Reality’s capacity. The symbols arrive only after their meaning is in hand. Possible-world semantics comes later, as one way of representing the same modal claims. It is not something a newcomer needs to learn first and then unlearn.

Part 1 teaches the modal vocabulary. Part 2 explains why, once possibility is read as Reality’s capacity, modal status does not vary. Part 3 sets the standard possible-worlds picture beside it. Part 4 adds the two further layers the rest of the book uses: scope and time-indexing. Part 5 runs the central derivation in full.

## Part 1: The modal vocabulary

### Why the distinction matters

People rarely mark the difference between what *is* and what *must be*. “The sky is blue” and “triangles have three sides” have the same grammatical shape, but the first could have been false and the second could not. Modal logic makes that difference exact.

That is the distinction the argument needs. Its central claim is not merely that time, space, and substance are present, but that Reality could not have lacked them. Before the argument can defend that claim, the words *possible*, *impossible*, *necessary*, *contingent*, and *actual* each need one stable meaning.

### Six senses of “possible”

One word carries several questions, and the argument needs only the first. The other five keep questions about logic, conception, evidence, laws, and likelihood distinct from the question of what Reality admits. Take one case and run it through all six: *is it possible that there’s a treasure chest buried somewhere in Central Park?*

**Real.** *Is it really possible?* Is a buried chest the kind of thing Reality allows? *Reality* means the whole within which anything can be real at all ([§1.1](../1.%20Groundwork/1.1%20Reality.md)). Plainly, there is room for a chest, gold, burial, and discovery. Given the desire and a shovel, burying one really *is* possible. Even so, that possibility does not make any chest actual.

To say something is really possible is to say there’s a *way* for it to be the case—which is why “there’s no way” and “impossible” mean the same thing in ordinary speech. And a way isn’t only a way to get somewhere. It’s just as much a way to become something, or to be something at all. The possibility of burying a chest is necessary (Part 2); that doesn’t mean that a buried chest is. One is a standing permission; the other is a particular fact about the world.

**Logical.** Is possibility a matter of what can be coherently specified? Take a chest both full and empty in the same respect at the same moment. The predicates cancel one another, and no state of the chest gets specified, the way “square circle” names no shape. That failure comes from the contradiction, not from any limit on anyone’s imagination. Every real possibility is coherent, but coherence alone doesn’t make anything real.

**Conceivable.** Does picturing something make it really possible? Suppose the chest refills itself with gold every time the lid closes. That’s easy enough to conceive of—no contradiction, no canceled words. Picturing it still settles nothing about Reality. **Inconceivability can expose a contradiction; conceivability doesn’t hand back a real capacity.** The full-and-empty chest fails outright; the refilling chest just stays open.

**Epistemic.** Is there actually a chest buried there? As long as the evidence hasn’t ruled one out, the question stays open—not because Reality is undecided, but because we are. This sense tracks the limits of our knowledge, and finding a chest would settle the question. It was possible before anyone found it.

**Nomological.** Do the actual laws of nature permit a self-refilling chest? Familiar physics may rule one out. But a law-relative exclusion is narrower than an exclusion from Reality’s complete capacity, since different laws may themselves be really possible. Physical possibility sorts what can happen given a law-set. Real possibility asks whether that law-set, or any configuration under it, could be at all.

**Probabilistic.** If something can possibly happen, does that mean it probably will? A buried chest in Central Park is wildly unlikely, and being unlikely doesn’t make it any less possible. Possibility settles whether something is a candidate at all; real chance only sorts the candidates once they’re in, which is why nothing can be probable without first being possible. Credence is a different animal: we can be confident about something that turns out impossible, because we didn’t know its modal status. Probability measures either chance or uncertainty. It never manufactures possibility.

Logic rules out only contradictions, imagination runs where it likes, evidence shifts as we learn, occasions come and go, laws distinguish physical ranges, and odds rise and fall. None of those changes answers the first question.

> [!note]
> **Possible ([§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md)).** Something is possible when it is a way Reality can be. *Possible* does not mean merely logically consistent, conceivable, not yet ruled out by what we know, permitted by the actual laws of nature, or likely to occur. Those distinctions can matter, but none defines the possibility the argument uses.

That matters more than any other distinction here, because the argument declines to enter a dispute that is conducted largely in conceptual terms: the Anselm–Plantinga–Oppy exchange asks what can be *conceived* as possible ([§7.1](../7.%20Modality/7.1%20Modal%20Semantics%20and%20Its%20Skeptics.md)). The argument starts elsewhere. It asks what Reality has room for, whether or not anyone can picture it.

### What real possibility means

The first sense now has its subject. **Something is really possible when Reality has the capacity for it**—when Reality has room for it, when it is a way things can be. *Possibility* and *capacity* name the same global modal fact from two sides. Neither names a separate power hiding behind Reality and handing permissions out.

This is Reality’s complete capacity, not the local ability of one object or the options one situation presently makes available. A locked door can remove a person’s opportunity to cross a room without making crossing rooms impossible. Circumstances determine which possibilities are available here and now. They do not supply the capacity within which those circumstances arise.

All real possibility together makes up the **modal maximum**: the whole range of what could really be. The word *maximum* does not say that every possibility happens, that incompatible possibilities happen together, or that every possibility is reachable from every local state. It says only that no further *real* possibility waits outside Reality to be added later.

### The operators

The symbols abbreviate distinctions already in hand.

- **R** names Reality.
- **◇P** says that Reality has the standing capacity for P to be the case.
- **Reality’s range** names the whole field: every P for which ◇P holds. It is Reality’s complete admissible range, rather than its verdict on any one proposition.
- *The diamond (◇)* reads “possibly.” **◇P** reads “possibly P”: Reality has room for P.
- *The box (□)* reads “necessarily.” **□P** means ¬◇¬P: Reality has no room for P to fail.
- **¬◇P** reads “P is impossible”: Reality has no capacity for P.

Propositional logic supplies the rest: ¬ (not), ∧ (and), ∨ (or), → (if-then), and ↔ (if-and-only-if).

The box and diamond are interdefinable. Something is necessary exactly when its negation is impossible, and possible exactly when its negation is not necessary:

□P ≡ ¬◇¬P and ◇P ≡ ¬□¬P

Give either operator and the other follows. Most texts keep both because the notation is easier to read that way.

### The five statuses

With the operators fixed, the five modal statuses can be set out together. Possibility is primitive—basic, rather than defined from another status ([§1.2.1](../1.%20Groundwork/1.2%20Modal%20Status.md#1.2.1%20Possibility)). Impossibility is its negation, and necessity and contingency divide the possible by whether a proposition’s negation is ruled out or left open. Actuality isn’t derived from the operators at all. It stands alongside them, tied in only by the rule that whatever is actual is thereby possible.

| Status     | Holds when                                       | Formal    |
| ---------- | ------------------------------------------------ | --------- |
| Necessary  | Reality has no capacity for its failure          | □P ≡ ¬◇¬P |
| Possible   | Reality has the capacity for it                  | ◇P        |
| Impossible | Reality has no capacity for it                   | ¬◇P ≡ □¬P |
| Contingent | Reality has room both for it and for its failure | ◇P ∧ ◇¬P  |
| Actual     | it is the case                                   | P         |

The five statuses aren’t mutually exclusive slots, and reading them that way is the first mistake to avoid.

Under the premise that every claim is possible or not ([§2.1.1](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.1%20Modal%20Bivalence)), which the argument defends and Part 2 sets out, the genuine partition is **necessary**, **impossible**, and **contingent**: every determinate proposition falls into exactly one of them. *The modal square* names their interdefinability. P is necessary if and only if ¬P is impossible, and contingent if and only if Reality has room both for P and for ¬P.

**Possible** isn’t a fourth category alongside those three. It is what the necessary and the contingent share. If something is necessary, it is thereby possible (□P → ◇P): if Reality has no room for P to fail, it has room for P. “Possible” and “necessary” therefore overlap rather than exclude one another, and only “impossible” is genuinely exclusive with “possible.”

**Actual** stands outside the partition rather than being a further member of it. It records what is the case, not the breadth of Reality’s capacity, and it can accompany either a necessary or a contingent status. If something is actual, it is thereby possible (P → ◇P): if P obtains, Reality plainly has room for it. Neither converse holds.

> [!note]
> **Quick check.** A particular coin toss landed heads. That fact is actual and contingent: it happened, and Reality had room for it to go otherwise. Tails was possible without being actual. Impossible: 2 + 2 = 5. Necessary: every triangle has three sides. If those four verdicts are clear, the vocabulary the argument needs is in hand.

**The modal-collapse error.** A common misconception is the slide from *actual* to *necessary*—from “this is the case” to “this had to be the case.” When something carries these words to a reader—ink, pixels, a charge held in a screen—it is actual and contingent; it could have been otherwise. Each of its atoms is identical to itself, and that is necessary. Confusing the two flattens contingency into necessity, and it’s a standing hazard in modal reasoning. (The related *modal-collapse* worry in [§8.2.5](../8.%20Metaphysics/8.2%20Contingency%2C%20Necessity%2C%20and%20Nothingness.md#8.2.5%20The%20Modal%20Collapse%20Objection) asks whether a necessary ground makes everything it grounds necessary too.)

One impossibility matters most for the argument: **∅**, the joint absence of temporality (T), spatiality (S), and substantiality (Φ). Its impossibility follows directly from □(T ∧ S ∧ Φ): if the three are necessary, their joint absence is impossible. Read as the absence of every fact, ∅ is impossible not because it is unlikely, and not because no listed world happens to contain it, but because it can’t be a real alternative at all ([§2.7.2](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.2%20Incoherence%20of%20%E2%88%85)).

> [!note]
> **For readers of Chapter 2.** With the conditions as the proof needs them, the impossibility of ∅ is a direct corollary of □(T ∧ S ∧ Φ), valid in the basic modal logic **K**. The further no-free-standing-residue thesis ([§2.7.4](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.4%20Preclusion%20Boundary)) adds that ∅ also cannot qualify as an evaluation point, and that the two readings coincide. The *Reality is Nature* theorem ([§2.8](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md)) separately excludes a second modal domain. The role-relative *Only time, space, and substance can ground change* theorem ([§2.9.2](../2.%20The%20Argument/2.9%20The%20Whole%20Line.md#2.9.2%20Exclusivity%20of%20Nature)) tests rival grounds of concrete change-realization.

### Necessity comes in kinds

The same box □ can express different claims depending on the kind of failure being excluded. Four kinds are worth separating, and only three do work here.

*Logical necessity* rules out failure by logic alone: the truths of logic and mathematics. *Metaphysical necessity* rules out failure from Reality’s complete capacity, whether or not logic alone settles it: that water is H₂O <sup>[[Bibliography#^ref-kripke1980|1]]</sup>, for example, if water and H₂O are one thing rather than two things that happen always to travel together. *Physical (nomological) necessity* rules out failure given the actual laws of nature, and is weaker than metaphysical necessity. *Epistemic necessity* concerns what must be so given what is known. It is a fact about knowers and plays no role here.

It helps to watch one claim slide across the kinds. ‘Nothing travels faster than light’ is physically necessary if the actual laws prohibit it. It is not thereby metaphysically necessary, since different laws may be really possible. ‘Water is H₂O’ is metaphysically necessary without being logically necessary: if the identity holds, Reality has no room for water to fail to be H₂O, yet logic alone does not establish the identity.

The kinds nest. Every logical necessity is a metaphysical one, and every metaphysical necessity a physical one—but not conversely. *Logically necessary* is therefore the strongest verdict a claim can get, and *physically necessary* the weakest of the three.

When □ is written, it means metaphysical necessity: the *alethic* necessity of the standard literature, what the argument calls *real* necessity, and the dual of the real possibility fixed in [§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md). □(T ∧ S ∧ Φ) means neither “logic alone proves T ∧ S ∧ Φ” nor “the actual laws happen to require it.” It means Reality has no capacity for their joint failure.

## Part 2: Why modal status does not vary

Part 1 fixed the meaning of possibility. Before setting the standard semantics beside it, one question remains: could Reality’s capacity itself vary—could something be possible from one standpoint and impossible from another?

### Two verdicts

Take any determinate proposition P and hold its content fixed. Reality has the capacity for P, or Reality lacks it: ◇P ∨ ¬◇P. That is **Every claim is possible or not** ([§2.1.1](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.1%20Modal%20Bivalence)). Uncertainty about the verdict does not create a third verdict in Reality. It tells us only that we do not yet know which one holds.

> [!note]
> **For specialists.** P may be qualitative or singular (about one particular thing); changing a world-relative anchor or counterpart standard varies a local interpretive relation rather than the global status of that one P.

The two sides matter equally. Reality’s modal structure is fixed by what it permits and what it precludes, so the result has to preserve possibility and impossibility together. The target is bilateral invariance:

(◇P → □◇P) ∧ (¬◇P → □¬◇P)

### The boundary cannot move

Begin with the negative side. Suppose P is really impossible: ¬◇P. That says no configuration in Reality’s complete admissible range contains P. Now propose an evaluation on which P is possible after all. Either that evaluation is real, in which case it already belongs to Reality’s range and shows that P was never impossible, or it is not real, in which case it is no alternative to anything. There is no range beyond Reality’s from which it can be revised.

Impossibility does not lapse: ¬◇P → □¬◇P. The same fact holds possibility fixed: Reality’s capacity for P carries no evaluation index, so if P belongs to Reality’s range, no evaluation can exclude it from that same range (*Evaluation-Invariance*). Every claim is possible or not, and that premise does no more than make the two verdicts exhaustive. Possibility does not lapse either: ◇P → □◇P. **Whatever is possible, its possibility is necessary.**

This is why S5 describes the argument’s modal logic. The argument does not select S5 because a universal accessibility relation looks intuitive. It derives the bilateral invariance of Reality’s capacity, and S5 validates the resulting operator forms.

### Local availability is not modal status

The obvious objection is that possibilities seem to come and go. About 36,000 to 11,000 years ago, the Bering land bridge made it possible to cross from Asia to America by foot <sup>[[Bibliography#^ref-farmer2023|2]],[[Bibliography#^ref-jakobsson2017|3]]</sup>. Then the ice melted, the sea rose, and that walk was gone.

Look closely at what was lost. The coastlines changed, the bridge vanished, and one route became unavailable. Those changes did not make land bridges or journeys across them impossible. They changed what could be done there and then, not what Reality could admit at all.

That distinction goes only partway. An occasion is itself one way Reality can be. Before it can make anything locally available, it must already fall within Reality’s capacity. It cannot grant the permission it needs to arise. Circumstances determine which possibilities are actual or locally reachable; they do not draw the boundary of real possibility.

### What the result establishes

The result fixes modal status, and with it one limit: no candidate gets to hand out possibility as a gift, because its own eligibility to do the grounding would already have to be possible. It does not make every possibility actual, let incompatible possibilities hold together, give every state a locally available successor, or prove that any particular candidate for the ground of things exists.

## Part 3: The standard picture and its debates

Standard Kripkean semantics represents modal claims using possible worlds. A *possible world* is a complete way things could have been. Modal claims are evaluated at worlds, and an accessibility relation determines which worlds count as alternatives from a given world. On that semantics, ◇P is true at a world when P holds at some accessible world, and □P is true when P holds at every accessible world.

That machinery is powerful, and it helped standardize the notation adopted here. But the machinery is representational here. A world depicts a configuration Reality has the capacity to admit; a relation between worlds does not create that capacity or explain why the configuration is really possible. The newcomer can therefore learn the modal vocabulary without first adopting an ontology of worlds.

Three disputes run through the field. A newcomer will hear them referenced; a specialist will want to know where the argument stands. Here they are as *open questions*, with the capacity-first answer from Part 2 kept in view.

### Debate 1: Are possible worlds real?

Everyone uses possible-worlds talk. Not everyone agrees what it commits a person to.

David Lewis’s *modal realism* ([§7.2.3](../7.%20Modality/7.2%20The%20Grounds%20of%20Modality.md#7.2.3%20Modal%20Realism)) takes the talk at face value: other possible worlds are concrete places, as real as the actual one, just spatiotemporally disconnected from it. Most philosophers balk, and take worlds to be something less robust—maximal consistent sets of propositions, abstract representations, useful fictions. The possible-worlds picture makes modal logic so tractable, and the question is whether it describes a plurality of *places* or a way of *representing* how one reality could go.

At stake is ontological cost against explanatory power. Lewis’s plenitude is extravagant—an infinity of concrete worlds—and it earns its keep by analyzing modality in wholly non-modal terms: “possibly P” becomes “some world, flatly, contains P.”

The deflationary options buy modesty and face the reverse worry. If a world is just a maximal *consistent* set of propositions, consistency is itself a modal notion, so the analysis risks presupposing the very modality it meant to explain.

The capacity account avoids both horns (Parts 1–2): it takes possibility as basic, so it owes no non-modal analysis, and it posits no plurality of concrete worlds.

### Debate 2: Which system is correct, and why S5?

Given the ladder **K** → **T** → **S4** → **S5**, which system captures *metaphysical* necessity?

Each system adds a principle. In relational semantics, that principle corresponds to a constraint on accessibility. Adding constraints narrows the class of admissible frames and increases the formulas valid on every remaining frame.

| System | Characteristic schema | Frame condition | What the schema says |
| --- | --- | --- | --- |
| **K** | □(P → Q) → (□P → □Q) | none | Necessity distributes over implication |
| **T** | □P → P | reflexive | Whatever is necessary is actual |
| **S4** | □P → □□P | transitive | Whatever is necessary is necessarily necessary |
| **B** | P → □◇P | symmetric | Whatever is actual is necessarily possible |
| **S5** | ◇P → □◇P | equivalence | Whatever is possible, its possibility is necessary |

**K** is the base normal system. **T** extends **K**, **S4** extends **T**, and **S5** extends **S4**. **B** sits off that main chain, though **S5** validates its schema too.

Standard propositional S5 is complete for equivalence frames: every formula valid on all frames whose accessibility relation is an equivalence relation is provable in S5 <sup>[[Bibliography#^ref-kripke1963|4]]</sup>.

The case for climbing all the way to S5 rests on a single intuition: for metaphysical modality, a thing’s possibility or necessity isn’t itself a contingent matter. Modal status shouldn’t shift depending on which world it is evaluated from. Follow that intuition and it leads up each rung in turn.

Reflexivity (**T: □P → P**) is non-negotiable for a logic of how things must *be*, as opposed to what is merely known or permitted. If P is necessary, P is actually the case.

Transitivity (**S4: □P → □□P**) says a necessity isn’t a local accident. If P is necessary, that necessity is itself necessary. Denying it allows that something could have been necessary without having to be—strange, for a metaphysical necessity whose ground doesn’t vary.

Symmetry (**B: P → □◇P**) says whatever is actual is necessarily possible, so no world can be cut off from the ones that can reach it. Combined with transitivity it yields the *Euclidean* condition and S5’s characteristic axiom, ◇P → □◇P: if P is possible at all, it is possible from every world, so its possibility is necessary.

The word *Euclidean* is only a technical label for that relational condition. It has nothing to do with Euclidean geometry, the parallel postulate, or the shape of physical space.

Put together, these make modal status world-invariant and collapse iterated modalities (□□P ≡ □P, ◇◇P ≡ ◇P). That invariance is exactly what is wanted if metaphysical possibility and necessity are features of the space of possibilities as such, rather than facts that change from standpoint to standpoint. Williamson <sup>[[Bibliography#^ref-williamson2013|5]]</sup> presses the line, arguing S5 is the correct logic of metaphysical modality.

The honest ledger for that *standard intuition-based route*: the whole case leans on one premise, that modal status is non-contingent, and the premise is deniable. Three ways to deny it are available.

An opponent can dig in at S4, keeping necessity-of-necessity while rejecting the Euclidean axiom. Or hold outright that some possibilities are themselves contingent—that P might be reachable here yet unreachable from some other represented world. Or go further and admit *non-normal* worlds, at which the ordinary evaluation rules lapse and modal formulas are settled by stipulation. That last is the standard technical device for invalidating necessitation, and a semantic route to blocking the lift; it is engaged in [§7.3.1](../7.%20Modality/7.3%20Modal%20Logic%20and%20Modal%20Knowledge.md#7.3.1%20Impossible%20Worlds%20and%20Relative%20Modality).

On a fit-based argument there is no non-question-begging way to force such an opponent up to S5.

This is precisely why S5 is not rested on fit. Part 2 begins with the negative boundary instead: if P is really impossible, no real evaluation admits P. An alleged exception is either real, in which case it already belongs to R’s complete admissible range and P was never impossible, or unreal, in which case it can’t revise that range. The same evaluation-invariance of Reality’s capacity, applied to ◇P, holds possibility fixed; every claim is possible or not, and that premise does no more than make the two verdicts exhaustive. The S5 forms are therefore framework results about Reality’s modal maximum, not merely a preference for a strong system.

#### The book’s models

A model for the book’s modal claims has three parts. *W* is a nonempty set of worlds, each depicting a complete configuration Reality has the capacity to admit. The accessibility relation is universal: every world is an alternative to every world, since Reality’s range is one and the same from any of them (Part 2). A valuation says which propositions are true at which worlds. The truth clauses follow:

- □P is true at a world *w* if and only if P is true at every world in *W*.
- ◇P is true at a world *w* if and only if P is true at some world in *W*.

Neither clause mentions *w*. Modal status is therefore the same at every world of a model, which is the invariance Part 2 argues for, stated formally, and iterated modalities collapse: □□P ≡ □P and ◇□P ≡ □P.

Universal frames lose nothing against the wider class of equivalence frames. An equivalence relation divides its worlds into classes, and each class is a universal frame in its own right. The truth of a formula at a world depends only on the worlds in its class, so a formula valid on every universal frame is valid on every equivalence frame. S5 is therefore sound and complete for universal frames as well <sup>[[Bibliography#^ref-hughesCresswell1996|6]]</sup>.

A second layer is first-order. A mathematical profile is a first-order theory, and a formally valid consequence of it is a sentence true in every model of that theory. If a real configuration realizes the profile, its structure is one of those models, and it satisfies the consequence ([§3.5](../3.%20Convergence/3.5%20Formal%20and%20Physical%20Realization.md)). The transfer is the definition of semantic consequence, applied to a model the world supplies. The substantive step is that realizing a profile is being a model of it.

### Debate 3: Domain constancy (the Barcan question)

When a proposition quantifies (∀x, ∃x), is the domain the same in every world, or does it vary?

*Possibilism / necessitism* holds it fixed: if an individual exists in any world, it exists in all of them. Williamson’s necessitism is the modern form. *Actualism / contingentism* lets the domain grow and shrink world to world.

The dispute shows up formally in the *Barcan Formula* and its converse:

Barcan Formula: ◇∃x: φ(x) → ∃x: ◇φ(x) · Converse: ∃x: ◇φ(x) → ◇∃x: φ(x)

Both are valid in S5 on constant domains and fail on variable ones, which is why they serve as the test of where a framework stands. The formulae are due to Ruth Barcan Marcus, 1946 <sup>[[Bibliography#^ref-barcanMarcus1946|7]]</sup>.

At stake is whether merely possible things must in some sense already be there. Read the Barcan formula left to right: if there could have been something that φs, then there already is something that could φ.

Constant domains keep the logic clean and validate both directions. The commitment is one a newcomer should feel—a fixed stock of individuals, so that a possible extra person isn’t a genuine addition to what exists but something already in the domain, merely uninstantiated. Variable domains honor the ordinary thought that different things could have existed, but the logician accepts messier quantifier rules and the loss of the Barcan directions.

Part 4 takes up how each commitment is avoided.

## Part 4: Two further layers

### The quantified layer: scope, and de dicto / de re

Everything so far attaches operators to whole propositions. Quantified modal logic adds ∀x (for all x) and ∃x (there exists an x), and lets them interact with □ and ◇. That raises the question of *scope*: does a necessity govern a whole proposition, or a particular thing inside it?

A de dicto necessity attaches to a proposition. ‘Necessarily, every finite nonempty group has an oldest member’ is true: the necessity governs the whole claim. A de re necessity attaches to a thing. ‘Someone is such that they are necessarily the oldest member of the group’ is false: no particular person has to retain that place however the membership and ages vary.

The central claim is de dicto. It is necessary *that* Reality’s modal constitution includes temporality, spatiality, and substantiality, not that some particular individual necessarily bears them. Keeping the two apart lets the argument stay neutral on whether the same individuals exist across alternatives. That is the Barcan question raised in Part 3.

### The temporal layer: propositions at times

Many of the propositions the book evaluates aren’t true or false simply. They are true or false *at a time*: that a region is compressed, that a gradient is still usable, that a change occurs.

The operators themselves are unaffected. □ and ◇ still concern Reality’s capacity, never times. The operators apply to a proposition about a specified moment or interval. The main text usually leaves the time index implicit. Two consequences follow.

**First, the de dicto / de re distinction has a temporal analogue: a global modal claim doesn’t shift into a local, state-relative one.** ‘Reality necessarily retains the capacity for change’ is de dicto and true: □◇C fixes a global modal standing.

‘Every state has a locally available successor’ is a different claim, state-relative, and it doesn’t follow from □◇C. Still less does any particular later state necessarily obtain. No state is last (*No-last*), derived from passage instead in [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions): time has no last moment ([§4.2.2](../4.%20Nature%20Alone/4.2%20Time.md#4.2.2%20The%20Requirement)), and No Changeless Duration makes the later moments differ. Passage leaves unsettled which future is exercised.

Global doesn’t mean structurally empty. Change requires all three conditions ([§2.4](../2.%20The%20Argument/2.4%20Constitutive%20Requirement.md)), and that requirement identifies what that capacity consists in: before and after (T), here and there or this genuinely apart from that (S), and bearing from one state into another (Φ). Applying the requirement to □◇C therefore yields the *actual* necessity of the conditions, □(T ∧ S ∧ Φ), not merely their possible availability.

**Second, distinguish a necessary link from the actual facts it connects.** Take a necessary conditional whose parts are indexed to different times—□(Cmp → E), where Cmp, a region’s being compressed, obtains at one moment and E, its expansion, at a later one—and add the *actual*, contingent fact that Cmp obtains. Reflexivity (**T**) drops the box to give Cmp → E, and modus ponens yields E.

In the premise, the link is necessary. The inference establishes that E is actual, without settling whether E is necessary or contingent. That is the schema the singularity argument runs on ([§4.6.3](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.3%20Predictions)), and it’s why that argument isn’t an instance of the modal-collapse error already noted. Nothing is inferred from *actual* to *necessary*. The inference runs from a necessary conditional together with an actual antecedent to an actual consequent.

One smaller point, easy to miss. Change isn’t something that happens at an instant; it takes an interval of time. Claims about changelessness quantify over *intervals* rather than moments—‘no interval of positive duration is changeless’ ([§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions))—and the interval form is deliberate rather than loose. An instant-by-instant version would be a different claim, and if an argument needs the one, it doesn’t get the other for free.

None of this bookkeeping takes a side on whether temporal passage is real or the universe is a single block laid out at once. Indexing propositions to times is available to either picture. It records only that some propositions differ in truth-value across a history, which both sides grant. Where the main argument does take a side in this vicinity, it does so on its own grounds rather than through the notation.

### Symbols at a glance

| Symbol | Reads |
| --- | --- |
| ¬P | not P |
| P ∧ Q | P and Q |
| P ∨ Q | P or Q |
| P → Q | if P then Q |
| P ↔ Q | P if and only if Q |
| □P | necessarily P—Reality has no capacity for ¬P |
| ◇P | possibly P—Reality has the capacity for P |
| ≡ | is equivalent to (interdefinable) |
| ∀x / ∃x | for all x / there exists an x |
| R | Reality, the one whole |

*A note on history.* The notation and its possible-worlds reading were built up across the twentieth century. Lewis and Langford <sup>[[Bibliography#^ref-lewisLangford1932|8]]</sup> systematized the Lewis modal systems in axiomatic form. Kripke <sup>[[Bibliography#^ref-kripke1963|4]]</sup> supplied the relational semantics that remains standard. Hughes and Cresswell <sup>[[Bibliography#^ref-hughesCresswell1996|6]]</sup> is the canonical graduate text; Girle <sup>[[Bibliography#^ref-girle2009|9]]</sup> a gentler entry.

## Part 5: Worked example of the central derivation

*Addressed to readers of the main argument. Primer-only readers can stop at Part 4.*

The argument itself is easier to say than the machinery used to defend each step. In the wording of Chapter 2, it runs:

> [!argument]
> **The Necessity of Nature** · *The Cogito-to-S5 Pipeline*
>
> 1. **Reality has no beyond.** Every real alternative therefore belongs to Reality’s complete range. R is the whole (*No Beyond*, [§1.1](../1.%20Groundwork/1.1%20Reality.md))
>
> 2. **Every fixed contentful proposition is either really possible or really impossible.** ◇P ∨ ¬◇P (*Every claim is possible or not*, [§2.1.1](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.1%20Modal%20Bivalence))
>
> 3. **Real possibility reports membership in that complete range.** It is not merely what is reachable from one local configuration. Because ◇P is a fact about Reality’s one range, it carries no evaluation index: ◇P holds at every real evaluation or at none ([§1.2.1](../1.%20Groundwork/1.2%20Modal%20Status.md#1.2.1%20Possibility); [§2.1.6](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.6%20Necessary%20Possibility))
>
> 4. **Modal status answers to Reality’s complete permitting-and-precluding boundary.** Local arrangements can vary without replacing that boundary (*Modal Constitution*, [§2.1.3](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.3%20Modal%20Constitution))
>
> 5. **Impossibility is invariant.** If an evaluation admitted an excluded P, it would either be real and already within R—so P was not excluded—or unreal and irrelevant to real possibility. ¬◇P → □¬◇P (*Invariant Exclusion*, [§2.1.4](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.4%20Modal%20Stability))
>
> 6. **Possibility is invariant.** ◇P carries no evaluation index (line 3), so if P is within R’s complete range, no local evaluation can exclude it from that same range; the premise that every claim is possible or not does no more than make the two verdicts exhaustive. ◇P → □◇P (*Invariant Complement*, [§2.1.4](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.4%20Modal%20Stability))
>
> 7. **Thus the modal status of every fixed P—qualitative or singular—is invariant across every real evaluation.** Qualitative and singular propositions are both included. Local reachability, evaluation anchors, and counterpart standards may vary, but no such variation supplies a second real modal maximum or changes the global status of one fixed P. (◇P → □◇P) ∧ (¬◇P → □¬◇P) (*Possibility and impossibility never vary*, [§2.1.6](../2.%20The%20Argument/2.1%20The%20S5%20Pipeline.md#2.1.6%20Necessary%20Possibility))
>
> 8. **Change is actual, and therefore possible.** Things move: reading carries the eyes, or a fingertip, along the line, and a hand to the next page. Displacement is actual, so movement is really possible, and movement is one species of change, so ◇M entails ◇C (*Movement is really possible*, [§2.4.2](../2.%20The%20Argument/2.4%20Constitutive%20Requirement.md#2.4.2%20Distinction%20Requires%20Spatiality)). Doubting change reaches the same line by a second witness: the doubt is itself a transition from not entertaining it to entertaining it, given that the doubting had an actual predecessor (*Predecessor*). C; therefore ◇C (*Change is really possible*, [§2.2](../2.%20The%20Argument/2.2%20Cartesian%20Certainty.md))
>
> 9. **Therefore, the possibility of change is necessary.** □◇C (*Change is necessarily possible*, from 7 and 8, [§2.3](../2.%20The%20Argument/2.3%20Necessary%20Possibility%20of%20Change.md))
>
> 10. **Change can be possible only if Reality’s modal constitution includes temporality, spatiality, and substantiality.** □(◇C → (T ∧ S ∧ Φ)) (*Change requires time, space, and substance*: Ordered Succession, Relational Distinctness met by displacement (*From Displacement*, [§2.4.2](../2.%20The%20Argument/2.4%20Constitutive%20Requirement.md#2.4.2%20Distinction%20Requires%20Spatiality)), Cross-Interval Persistence, and Capacity Constitution, [§2.4](../2.%20The%20Argument/2.4%20Constitutive%20Requirement.md))
>
> 11. **Therefore, those three conditions necessarily obtain.** □(T ∧ S ∧ Φ) (*Time, space, and substance are necessary*, from 9 and 10 by necessity distribution and modus ponens, [§2.5](../2.%20The%20Argument/2.5%20Triconditional%20Necessity.md))
>
> 12. **Nature names the one joint structure of the three conditions; given the premise that formal descriptions depend on operative work, they are three mutually implicating aspects of it wherever they operate in a concrete change-realizer, not three coincident requirements.** The naming is definitional ([§1.4.4](../1.%20Groundwork/1.4%20Three%20Conditions.md#1.4.4%20Triconditional%20Structure)); the premise is stated in [§2.6.1](../2.%20The%20Argument/2.6%20Triconditionality%20of%20Nature.md#2.6.1%20Three%20Conditions%2C%20One%20Nature) (*Nature is time, space, and substance*, [§2.6.10](../2.%20The%20Argument/2.6%20Triconditionality%20of%20Nature.md#2.6.10%20Triconditional%20Identity))
>
> 13. **Nothing real remains outside Nature’s modal structure; given Univocal Existence and *What tells things apart is structure*, with the Abstracta Fork, nothing remains alongside it as an independently constituted surplus.** Any alleged surplus must have a determinate way to be within Reality’s one modal structure. Univocal Existence ([§2.8.2](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md#2.8.2%20Existence%20Has%20One%20Sense)) makes any real non-abstract item other than the modal structure itself an occupant of T, S, and Φ, and so a determinate operation of the conditions (*To be in Nature is to be time, space, and substance at work*). The [Abstracta Fork (§2.8)](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md) places every real abstractum within Nature as an abstraction of its articulations or its own modal standing. Every positive concrete individuator lies within the complete structure, by the theorem that what tells things apart is structure. All three draw on the account of existence in [§1.5](../1.%20Groundwork/1.5%20Being.md), and the third also draws on the Concrete Individuation Fork ([§2.4.8](../2.%20The%20Argument/2.4%20Constitutive%20Requirement.md#2.4.8%20What%20Tells%20Things%20Apart)). No reader can block this identity step while retaining □(T ∧ S ∧ Φ) and structure inclusion: each way of blocking it needs a difference in nothing. If an independently existing abstractum or an atemporal concrete ground differs from structure in nothing, positing it denies the Difference Principle (*The Univocity of Existence*, [§2.8](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md)). If a ground is said to differ from structure only by subsisting, it differs, if at all, as pure act, which leaves either structure in the ground or no difference from Nature ([§10.2.2](../10.%20Rival%20Ultimates/10.2.2%20Via%20Negativa.md)). If a primitivist counts two concrete occupants of one complete standing, the primitivist denies the theorem that what tells things apart is structure ([§2.4.8](../2.%20The%20Argument/2.4%20Constitutive%20Requirement.md#2.4.8%20What%20Tells%20Things%20Apart)), and so does a ground kept apart from structure by primitive thisness alone. The alleged twins still stand in the conditions; their numerical nonidentity is determinate difference, not a domain beyond Reality. Given these premises, N = R (*Reality is Nature*, [§2.8](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md))
>
> 14. **∴ Reality is Nature, and its temporal, spatial, and substantial structure is necessary.** The theorem does not determine which configurations occupy that structure. (N = R) ∧ □(T ∧ S ∧ Φ).

Lines 1–6 derive the modal closure represented by S5; line 7 states the bilateral result. The iteration keeps P fixed. If a chained-origin semantics lets singular possibility vary with a starting world, it therefore rejects line 3’s global-capacity operator rather than retaining the line and defeating line 7. The formal step from lines 9 and 10 to line 11 uses the distribution axiom (**K**) introduced in Part 3 and modus ponens. That is valid bookkeeping. The argumentative weight sits in the global-capacity account at lines 1–6 and the result that change requires time, space, and substance at line 10.

Line 8 is the only contact with actuality. Reading instantiates movement: the eyes, or a fingertip, travel along the line, and a hand turns or clicks to the next page. Doubting and recognizing the doubt instantiate change as well, given that the doubting had an actual predecessor; denying that premise is self-defeating to argue, though not impossible to occupy. Line 9 applies the modal theorem to that fixed witness; it does not make any particular change necessary.

Line 11 establishes the joint necessity of the three conditions: time, space, and substance are necessary. Line 10 draws on characterization only, so it doesn’t depend on the theorem that what tells things apart is structure (which belongs to the identity argument). Lines 12 and 13 then add two further arguments: the identification of the conditions as one Nature in [§2.6](../2.%20The%20Argument/2.6%20Triconditionality%20of%20Nature.md), and the identity of Reality and Nature in [§2.8](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md). Line 14 conjoins the modal and identity results. The modal proof does not carry those further conclusions before their own bridges arrive.

## Continue with the book

Continue with the Introduction, then read Chapters 1–3 in order. Part 5 remains here when a reader wants to see the central derivation run in formal form.

## Further reading

For independent study, these texts form a sensible progression:

- **First independent text:** Rod Girle, *Modal Logics and Philosophy* <sup>[[Bibliography#^ref-girle2009|9]]</sup>, the gentlest of the works cited here.
- **Formal standard reference:** G. E. Hughes and M. J. Cresswell, *A New Introduction to Modal Logic* <sup>[[Bibliography#^ref-hughesCresswell1996|6]]</sup>.
- **Advanced philosophical treatment:** Timothy Williamson, *Modal Logic as Metaphysics* <sup>[[Bibliography#^ref-williamson2013|5]]</sup>.
- **Historical semantic turning point:** Saul Kripke, “Semantical Analysis of Modal Logic” <sup>[[Bibliography#^ref-kripke1963|4]]</sup>.


← [Acknowledgments](../15.%20Back%20Matter/Acknowledgments.md) | [Appendix B: Summary of the Formal Proof](Appendix%20B%20-%20Summary%20of%20the%20Formal%20Proof.md) →
