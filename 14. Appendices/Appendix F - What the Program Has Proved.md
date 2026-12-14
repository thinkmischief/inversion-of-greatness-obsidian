[Appendix E](Appendix%20E%20-%20The%20Mathematical%20Research%20Program.md) states a research program. This appendix states what the program has so far proved, and nothing else. The standard of admission is narrow and deliberate: a result appears here only if it has a proof. Research material stays outside these appendices: conjectures, formal targets, partial constructions, and the reasoning that failed.

These results concern one question. The three conditions can be described *pairwise*: recording what happens temporally and spatially, temporally and substantially, spatially and substantially, but never all three together. A description of that kind is not obviously deficient; a great deal of ordinary theorizing has exactly that shape. The question is whether anything is lost, and if so how much.

The answer is that something is lost, that the loss is specifically the work [Substantiality](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.3%20Something%20Has%20to%20Carry%20It) does, and that the loss for two bearers grows without bound as succession deepens.

## The model

The results are proved of a finite model built to the conditions as the proof specifies them, and they are claims about that model. Each component is taken in the sense the argument actually draws on, and no further.

*Temporality* is a strict partial order: asymmetry and transitivity, the whole of what the theorem draws on at [§2.4.1](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.1%20One%20Thing%20After%20Another%20Needs%20Time). Directionality concerns what fills the role: how the structural role is realized in a particular system.

*Spatiality* is a set of positions any two of which are crossable in principle, per [§1.4.2](../1.%20Groundwork/1.4%20Three%20Conditions.md#1.4.2%20Space). No metric, dimension, or topology is assumed, those likewise concerning what fills the role. Exclusivity is read as in the space account ([§1.4.2](../1.%20Groundwork/1.4%20Three%20Conditions.md#1.4.2%20Space)), at the level of complete configurations rather than individual occupants, so two bearers may occupy one position.

*Substantiality* is persistence across the interval without production. At [§2.4.3](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.3%20Something%20Has%20to%20Carry%20It), distinctness and persistence are fixed as the proof specifies them and transmission is left to what fills the role. A bearer is represented by its trajectory and by nothing else.

A *registration* assigns to each bearer a position at each time; the model here takes both bearers to exist at every time. Its three pairwise shadows record which positions are occupied at each time, which bearers exist at each time, and which positions each bearer ever occupies.

One point of neutrality matters for reading what follows. *Persist*, as fixed at [§2.4.3](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.3%20Something%20Has%20to%20Carry%20It), means “a structural fact spanning the interval, not an endurantist metaphysics of the thing that persists,” and notes that a perdurantist’s four-dimensional whole and a stage theorist’s counterpart relation each supply that fact. A trajectory is that structural fact under any of the three decompositions. The results are therefore not artifacts of treating bearers as enduring individuals; on the stage-theoretic reading they concern which counterpart relation obtains.

## The obstruction

Two registrations can agree on all three pairwise shadows and still differ. The smallest case beyond mere exchange of the bearers runs two bearers over three times between two positions. In the first, each bearer holds its position and then crosses; in the second, they cross and cross back:

$$
R_1:\; 0,0,1 \;\big|\; 1,1,0
\qquad\qquad
R_2:\; 0,1,0 \;\big|\; 1,0,1
$$

Both positions are occupied at every time in both. Each bearer visits both positions in both. Every pairwise fact is identical, and the histories are not: they differ over **which bearer followed which trajectory**, and no pairwise view records it.

This is worth distinguishing from a superficially similar failure. An unstructured ternary relation (three coordinates with no types) also resists pairwise reconstruction, by a parity construction symmetric in all three coordinates and present at the smallest size. That failure is not this one. The obstruction here is asymmetric between the axes, absent in the smallest cases, and concerns identity across the order rather than three-way co-occurrence. Typing the conditions changes which failure appears, which is the first indication that a precise version at this level of detail tracks the argument rather than its shadow.

## Where nothing is lost

> [!proposition]
> **One bearer or one transition leaves no ambiguity** · *Proposition*
>
> *No shortfall below two bearers or two transitions, beyond exchange of the bearers.*
>
> A single bearer’s trajectory is determined by the pairwise shadows, at every temporal depth and for any spatial structure. If a pair of bearers is observed at two times, it is determined up to exchange of the bearers, which here coincides with exchange of the two positions; the crossing count uses the same convention.
>
> **Depends on** the finite model here, which takes Ordered Succession ([§2.4.1](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.1%20One%20Thing%20After%20Another%20Needs%20Time)), Spatiality ([§1.4.2](../1.%20Groundwork/1.4%20Three%20Conditions.md#1.4.2%20Space)), and Cross-Interval Persistence ([§2.4.3](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.3%20Something%20Has%20to%20Carry%20It)) as the proof derives them

*Proof.* With one bearer, the temporal-spatial shadow is the sequence of its own positions, which is the trajectory. With one time, each bearer’s position-set is a singleton and fixes its position.

With two bearers at two times, write them as ordered pairs $(x_1,y_1)$ and $(x_2,y_2)$. The bearer-position shadow fixes each bearer’s position-set, so any alternative registration reverses some subset of the bearers, and the temporal-spatial shadow fixes $X=\{x_1,x_2\}$ and $Y=\{y_1,y_2\}$. Reversing one bearer alone, say the first, requires $\{y_1,x_2\}=\{x_1,x_2\}$; since $y_1\neq x_1$, the equality forces $y_1=x_2$. The left-hand set is then the singleton $\{x_2\}$, so $x_1=x_2=y_1$, a contradiction. Reversing both gives $X'=Y$ and $Y'=X$, so the shadows survive only when $X=Y$; the pairing $y_1=x_1$ is excluded, leaving $y_1=x_2$ and $y_2=x_1$, which is the transposition of the two bearers. That labeled registration differs, but only by the exchange symmetry under which the crossing classes are counted, so it is not a second class. ∎

The result is stated because it locates the phenomenon rather than because it is difficult. The shortfall is not a general feature of pairwise description. Beyond exchange of the bearers, it requires both a plurality of bearers and more than one transition. That is, it requires the conditions under which the question *which one is this?* can arise at all. With one bus on the route, every sighting is the same bus.

## How much is lost

> [!theorem]
> **Two bearers’ pairwise record misses exponentially many histories** · *Theorem*
>
> *Exact shortfall for two bearers.*
>
> Fix two bearers over $m\ge2$ times and any number of positions $k\ge2$. Call a registration *complementary* when the bearers occupy opposite positions at every time and each visits both. The complementary registrations on a fixed pair of positions number $2^m-2$, share a single pairwise-shadow signature, and form exactly $2^{m-1}-1$ classes distinct up to exchange of bearers and permutation of positions. No pairwise-shadow class contains more. **The bound is exact and does not depend on the number of positions.**
>
> **Depends on** the finite model here, which takes Ordered Succession ([§2.4.1](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.1%20One%20Thing%20After%20Another%20Needs%20Time)), Spatiality ([§1.4.2](../1.%20Groundwork/1.4%20Three%20Conditions.md#1.4.2%20Space)), and Cross-Interval Persistence ([§2.4.3](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.3%20Something%20Has%20to%20Carry%20It)) as the proof derives them

*Proof.* For the family: a complementary registration is fixed by one bearer’s trajectory $w$, the other being its complement; requiring each bearer to visit both positions excludes exactly the two constant trajectories, since $w$ is nonconstant if and only if its complement is. Both positions are occupied at every time, both bearers are present at every time, and each bearer visits both positions. These are the same three shadows throughout the family. Exchange of bearers and exchange of the two positions coincide on it, both carrying $(w,\neg w)$ to $(\neg w,w)$, so the symmetry group acts through a quotient of order two, every class has two members, and the count is $(2^m-2)/2$.

For maximality at arbitrary $k$: the temporal-spatial shadow fixes the occupied set $O_t$ at each time, and with two bearers $1\le|O_t|\le2$. Where $|O_t|=1$ nothing is open. Where $|O_t|=2$, two positions are occupied by two bearers, so exactly one stands at each and there are two possibilities. Let $d$ count the times with two occupied positions. If $d=0$, there is only one registration, within the claimed bound for $m\ge2$. If $d\ge1$, there are $2^d$ registrations with the fixed temporal-spatial shadow. Exchanging bearers pairs them with no fixed points. Position permutations can only identify more classes, so the number is at most $2^{d-1}\le2^{m-1}$. Attaining $2^{m-1}$ would require every time to have two occupied positions and all $2^m$ choices to share one bearer-position shadow up to exchange. Suppose the occupied pair is not the same at every time. Then some position $c$ lies in one pair and not in another; let $T_c$ be the times at which $c$ is occupied. If $|T_c|\ge2$, compare the choice placing bearer 1 at $c$ at every time of $T_c$ with the choice differing from it at a single time of $T_c$: in the first exactly one bearer’s position-set contains $c$, in the second both do, and no exchange of bearers matches them. If $|T_c|=1$, at a time $s$ with pair $\{c,x\}$, fix the other times by placing bearer 1 at some position $u$ occupied among them wherever $u$ is available, and compare the two choices at $s$. Their position-sets are $A\cup\{c\},\,B\cup\{x\}$ and $A\cup\{x\},\,B\cup\{c\}$, where $A$ and $B$ collect the other times and $c\notin A\cup B$; these agree up to exchange only if $A=B$, and $u\in A\setminus B$. Either way the $2^m$ choices do not share one shadow, and the classes fall short of $2^{m-1}$. With the pair constant, the two constant assignments form one class under bearer exchange. They have a different bearer-position shadow from the nonconstant assignments. Their class has size one after quotienting, and the nonconstant assignments attain the stated maximum. ∎

## What follows

*The shortfall is unbounded as the number of times increases.* In this finite model, with two bearers observed at $m\ge2$ times and at least two available positions, the largest class of histories with the same pairwise records has exactly $2^{m-1}-1$ members, counted up to exchange of bearers and permutation of positions. The complementary histories attain that maximum. As stated in the succession analysis ([§2.4.1](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.1%20One%20Thing%20After%20Another%20Needs%20Time)), a bare ordering “doesn’t yet supply a subject persisting across the replacement.” The theorem measures the gap so described. It is not a constant to be absorbed once: it roughly doubles with every step of temporal depth ($2^{m-1}-1$ becomes $2^m-1$).

*Enlarging space does not help.* The attained maximum is the same for every number of available positions from two upward. Within this two-bearer model, the worst-case ambiguity grows with the number of observed times.

*The three conditions are not interchangeable as the proof derives them.* That is the sharper form of the same point. The deficit is indexed to temporality and repaired by substantiality. Spatiality enters only by supplying the two positions the deficit needs, and more positions don’t help. If a formalism treats the three as three columns of one table, it cannot exhibit this, because it cannot tell the columns apart. The asymmetry is visible only once each condition is given the logical type assigned to it.

None of this establishes that the conditions are necessary, which is Chapter 2’s work and not an appendix’s. The results establish something narrower and worth having on its own: that the third condition is not ornamental, and that the work it does can be counted.

## What is not here

The results are exact for two bearers. The maximum for larger bearer counts remains open. In the proof, whenever two positions are occupied at a time, exactly one of the two bearers stands at each. With more bearers, an occupied set of two positions leaves further assignments to count.

The model implements two of the three parts of the criterion for positional distinctness in [§2.4.2](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.2%20Here%20and%20There%20Need%20Space). Extension and traversability are represented. Both ends of a crossing must be *occupiable*, and that requirement is currently automatic rather than tested; the sharper instrument would be a model that admits unoccupiable positions.

A separate body of results concerns the *unstructured* ternary encoding: the interaction defect and its behavior under products and coarse-graining, and a proof that no measure of it can be stable under both. Those are proved, and they are about the untyped object rather than about the Conditions, so they belong with the research notes rather than here.

One further proved result sits outside this appendix for a different reason. *Decoration is not derivation*, stated at [Appendix E](Appendix%20E%20-%20The%20Mathematical%20Research%20Program.md), establishes that freely adjoining T, S, and Φ to a base transition theory is conservative over the base language. That conservativeness is a constraint on what the program must supply rather than a result about what pairwise description loses, so it belongs with the program it constrains.

A live objection to the Φ-limb is an open question: whether the crossing obstruction is the same obstruction that the physics of identical particles resolves by denying there is a fact of the matter. The question is not settled here, and it is not settled by any result in this appendix.


← [Appendix E: The Mathematical Research Program](Appendix%20E%20-%20The%20Mathematical%20Research%20Program.md) | [Symbols](../15.%20Back%20Matter/Symbols.md) →
