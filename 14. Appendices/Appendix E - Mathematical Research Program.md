Mathematics describes what can be quantified in Nature. Once a real case is shown to realize a mathematical profile, its proved consequences apply to that case ([§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md)). This appendix asks what a description of change can recover from the information it retains.

## The first formal pass

The smallest test begins with a bare transition system $\langle X,\to\rangle$ containing an edge $x\to y$ with $x\ne y$. The edge supplies an ordered source and target. It does not determine whether one bearer changes from x to y or one bearer at x is replaced by another at y. Two photographs, a full cup and then an empty one, don’t say whether one cup was drained or a second cup was set down. The edge likewise does not determine whether x and y occupy one position, different positions, or internally structured regions. A two-cycle supplies local direction while failing to select one asymmetric global time on its state set.

Explicit two-state expansions establish the resulting projection failure. One expansion assigns the transition’s endpoints to the same bearer; another assigns them to two bearers. They are non-isomorphic as persistence structures and become identical when bearer structure is forgotten. Parallel spatial expansions likewise collapse under the projection. The bare transition cannot invert the projection and recover what was forgotten.

Let the expanded theory include the base theory and add symbols and axioms for T, S, and Φ. Suppose every base model has at least one expansion that satisfies the added axioms and leaves the original domain and interpretations fixed. If a sentence P in the base language fails in a base model, it still fails in that model’s expansion because the symbols P uses have kept their interpretations. Every base countermodel to P thus gives a countermodel in the expanded theory. The expanded theory has exactly the same consequences in the base language. Racing stripes don’t make a car faster. The two-state examples show that the added structure can be underdetermined. Conservativity requires the separate assumption that every base model admits an expansion.

> [!proposition]
> **Decoration is not derivation** · *Proposition*
>
> *First formal constraint.*
>
> Bare state succession does not naturally recover global temporal order, spatial decomposition, or bearer persistence. If every base transition model can receive an arbitrarily chosen T-S-Φ expansion, that expansion is conservative over the base language. Mathematical leverage requires recoverable structure or principled exclusion, not universal decoration.

The two-state expansions and that expansion lemma are the proof. The proposition does not refute the conclusion of [§2.4](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md) that change requires time, space, and substance, since neither witness there is a bare graph edge. A displacement is one thing crossing an interval, and the reflective episode keeps the earlier content it compares. The proposition determines what the next semantics must represent: retention of earlier content, registration of a difference, and whatever identity conditions make the retained and current contents phases of one episode. Those additions must be independently motivated. Naming retention Φ or comparison S before the proof would reproduce the circularity the formal pass was built to detect.

## What the pairwise view omits, exactly

Fix a finite model at the level of detail the proof actually draws on. Temporality is a strict partial order, with directionality left to what fills the role ([§2.4.1](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.1%20One%20Thing%20After%20Another%20Needs%20Time)). Spatiality is separation with crossability in principle and no metric, dimension, or topology ([§1.4.2](../1.%20Groundwork/1.4%20Three%20Conditions.md#1.4.2%20Space)). Substantiality is persistence across the interval without production; transmission, the bearer producing the next state, likewise concerns what fills the role ([§2.4.3](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.3%20Something%20Has%20to%20Carry%20It)). A registration assigns each bearer a position at each time it exists. Its three pairwise shadows record which positions are occupied when, which bearers exist when, and which positions each bearer ever occupies.

Two registrations can agree on all three shadows and still differ over which bearer followed which trajectory. The smallest instance runs two bearers over three times between two positions: in one registration each bearer stays put and then crosses, in the other they cross and cross back. Every pairwise fact is identical; the histories are not. The shadows record that both positions were occupied throughout and that each bearer visited both, and that is all they can record. Suppose two shuttle buses trade places between two stops all day. A log of when each stop had a bus, and of which stops each bus visited, can’t say which bus stood where at noon.

The shortfall admits an exact count, proved in [Appendix F](Appendix%20F%20-%20What%20the%20Program%20Has%20Proved.md). Its shape is worth stating here because it is what the program has so far returned. Call a registration *complementary* when the two bearers occupy opposite positions at every time and each visits both. For $m$ times the complementary registrations on a fixed pair of positions number $2^m-2$, share a single pairwise-shadow signature, and fall into exactly $2^{m-1}-1$ classes distinct up to exchange of bearers and permutation of positions. No pairwise-shadow class contains more, at any number of positions, so the bound is exact and independent of how many positions the model has.

The maximum concerns two bearers in this finite model. Larger bearer counts require a separate argument.

## Recovering the same bearer

If two clock observations show a hand at twelve, both observations locate a hand. Following the same hand across the gap requires a further basis for matching. A mark can help if there is reason to think it stayed with that hand and was never copied onto a replacement.

Suppose an independently justified compatibility rule admits exactly one perfect matching. That matching pairs each earlier bearer with exactly one later bearer and includes every later bearer. If a relabeling preserves compatibility, it preserves that matching. Applying the result requires evidence that compatibility tracks the same bearer.

## The leverage gate

For an extension to yield a new consequence in the original language, it must be nonconservative over the theory it extends. Let D be the accepted background theory in a problem’s native language, Q the target sentence, and F a T-S-Φ extension. If $D+F$ is conservative over D for native sentences, F cannot prove Q or its negation unless D already could. Leverage therefore requires a nonconservative but independently justified bridge, or else a native witness or counterexample. The bridge may be an estimate, invariant, reduction, duality, compactness argument, or construction; metaphysical interpretation alone cannot discharge it. Knowing that every lock has a key doesn’t open this one.

The gate is worth stating on its own because the failure it describes is the tempting one. If an application moves directly from the necessity of T, S, and Φ to a conclusion in some domain, it has skipped both the mathematical profile and the bridge proof required by the theorem that whatever realizes a structure carries its theorems. A new invariant, a new definability result, or a new restriction on an independently specified profile would count instead.

There is an exact necessary test for whether such a bridge has succeeded: failing it refutes the bridge, and passing it clears the way for a definition or a proof. Let U forget a rich mathematical model while retaining only its T-S-Φ profile, and let Q be the desired theorem, quantity, or invariant, assigning a value to each admissible rich model. Suppose two records agree on the stages and occupied positions but differ on which bearer moved. If U retains only those stages and positions, neither record can be distinguished by the data U keeps. In general, Q is determined by the retained data exactly when any two admissible models with the same reduct agree on Q. When they do, assign each reduct that occurs the common value of Q among its models. This gives a well-defined function on the image of U through which Q factors. Conversely, such a function assigns a single value to Q for each reduct. If two admissible models cast the same T-S-Φ shadow but disagree on Q, the derivation cannot be completed from that shadow alone. The theory must refine the profile, independently exclude one model, or add a bridge strong enough to make Q constant on the surviving family. This **Fiberwise Determinacy Criterion** turns “keep pushing” into a proof protocol: construct the fiber, search for a same-shadow counterexample, and, if none survives, prove constancy over the whole fiber.

## The three-condition representation target

> [!question]
> **Role-Faithful Three-Condition Reconstruction and Minimality** · *Formal conjecture*
>
> Every independently adequate model of registered change admits a reconstruction in which temporal order, relational differentiation, and bearer persistence are naturally recoverable rather than freely adjoined. The recovered roles are non-degenerate, jointly sufficient, and individually indispensable to the model’s valid distinctions. If every such model requires a further structure, that structure either factors through the three conditions, is definable in its combined language, or fails the independent criterion for an existence-axis.
>
> The conjecture does not claim that every temporal, spatial, or substantial structure has one privileged exact version; that every mathematical object is concrete; or that the three conditions select a dimension, topology, metric, dynamics, physical law, or ontology of mathematical objects. A bare state-transition graph is not yet an adequate model of registered change: it does not recover global time, spatial decomposition, or bearer identity from its edge relation alone.

Relativity supplies a proved instance of recovery and its limit. In spacetimes where no two events share their whole past or their whole future, the causal order alone fixes the topology and the conformal geometry <sup>[[Bibliography#^ref-hawkingKingMcCarthy1976|1]],[[Bibliography#^ref-malament1977|2]]</sup>. A reconstruction can recover spatial structure from the causal order without adding it separately. The order leaves the metric’s scale factor undetermined. Two spacetimes with the same causal order can differ in volume, so the reconstruction needs volume as a separate input. A role-faithful reconstruction of registered change would have to show the same for bearer persistence, and say what, like volume in relativity, stays outside the recovered profile.

Representation, minimality, and exhaustiveness each require their own argument.

## Beyond representation: universality and definability

A universal factorization theorem would show that every adequate presentation preserves the three roles or an equivalent structure.

> [!question]
> **Three-Condition Definability Completeness** · *Formal conjecture*
>
> Let X be invariant under the admissible isomorphisms of genuine-change models and necessary in every such model. If X satisfies the independent existence-axis criterion, then X is explicitly definable in the combined T-S-Φ language, or every adequate representation of X factors through a structure already definable there.
>
> Mere truth in every intended model is insufficient. The target requires a definability or factorization result, not another statement of co-extension.

In first-order logic the definability half has a classical form. Svenonius’s theorem makes a relation definable by a finite disjunction of explicit definitions, and by a single one when the theory is complete, exactly when, in every model of the theory, every automorphism of the rest of the structure preserves it <sup>[[Bibliography#^ref-svenonius1959|3]]</sup>. Beth’s definability theorem is the companion result: a relation fixed alike in any two models with the same reduct is explicitly definable. If models of registered change admit a first-order axiomatization whose automorphisms are the admissible isomorphisms, the definability clause follows from that theorem, as a single definition when the theory is complete, provided the theory is read over all its models and not only the finite ones, where Beth’s theorem fails. Two questions then remain open: whether the theory of registered change is first-order, or lies in a logic with the Beth property, and whether X meets the independent existence-axis criterion.

## From formal consistency to real possibility

A mathematical model shows that its axioms can hold together in the background mathematics. Applying it to Nature requires grounds for saying that the specified relations and operations can be realized together. A drawing of a bridge can have every line in order and still call for steel no one can make. An actual case can settle this for a particular profile once its fit is established. A general criterion remains open.

> [!question]
> **The Realizability Problem** · *Open problem*
>
> Find necessary and sufficient conditions for a mathematical profile to have a really possible concrete realization, or prove that no recursively specifiable criterion can decide that class at the proposed level of generality. Distinguish structural admissibility from physical availability and both from actuality.

The second alternative is not idle. Whether a precisely specified quantum lattice model has a spectral gap is undecidable in general, and for some models it is independent of the axioms of mathematics <sup>[[Bibliography#^ref-cubitt2015|4]]</sup>. That result concerns a physical property of a given model rather than realizability, but it shows that a sharply specified question about physical systems can fall outside every recursive criterion.


← [Appendix D: Empirical Predictions](Appendix%20D%20-%20Empirical%20Predictions.md) | [Appendix F: What the Program Has Proved](Appendix%20F%20-%20What%20the%20Program%20Has%20Proved.md) →
