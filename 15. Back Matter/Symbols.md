The notation used throughout the argument, collected for reference. The sections before **Scoped notation** are the **canonical legend**: symbols a reader may carry from one section to another. The scoped section records stable, readable forms confined to particular arguments.

Each symbol is defined in full where it’s introduced; the italic tag at the end of an entry points to the section where it first appears. Established logical, mathematical, and physical notation takes priority: no private glyph is introduced where a standard sign already does the work. Book-defined single-letter constants are upright; schematic variables are italic; named operators, predicates, and multi-letter mnemonic propositions are upright. Bold is reserved for conventional system names and imported temporal operators. A numeric subscript marks one specific member of the family its base letter names: $w_0$ is one particular configuration among the $w$, $t_0$ one particular moment, and $\mathrm{CG}_0$ one particular stipulated description rather than classical theism at large.

## Logical and modal notation

Each entry below gives what its symbol means, how to read it aloud, and shows it at work. $P$ and $Q$ stand for any claims, such as *the coin lands heads* or *the chest holds gold*.

**$\neg$** · *Not (negation)* · $\neg P$ is true exactly when $P$ is false. Read it *not P*. If $P$ is *the coin lands heads*, then $\neg P$ is *the coin doesn’t land heads*.

**$\land$** · *And (conjunction)* · $P \land Q$ is true only when both $P$ and $Q$ are true; if either fails, the whole claim fails. Read it *P and Q*. *The chest is buried* $\land$ *the chest holds gold* asserts both at once. The classic impossibility is a chest full $\land$ empty at the same time ([§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md)).

**$\lor$** · *Or (disjunction)* · $P \lor Q$ is true when at least one of $P$ and $Q$ is true, and also when both are. Read it *P or Q*. *The coin lands heads* $\lor$ *the coin lands tails* is true on every flip.

**$\to$** · *If … then (conditional)* · $P \to Q$ means that whenever $P$ is true, $Q$ is true too. It is false only when $P$ is true and $Q$ is false. Read it *if P, then Q*. *Socrates is a bachelor* $\to$ *Socrates is unmarried*. It doesn’t mean that $P$ causes $Q$, and when $P$ is false the conditional counts as true.

**$\leftrightarrow$** · *If and only if (biconditional)* · $P \leftrightarrow Q$ is true when $P$ and $Q$ are both true or both false: each one brings the other. Read it *P if and only if Q*. For a two-sided coin, *it lands heads* $\leftrightarrow$ *it doesn’t land tails*.

**$\forall$** · *For every (universal quantifier)* · $\forall x$ means that what follows holds of everything $x$ could stand for. Read it *for every x*. $\forall x(\operatorname{Bachelor}(x) \to \operatorname{Unmarried}(x))$: every bachelor is unmarried.

**$\exists$** · *There is (existential quantifier)* · $\exists x$ means that at least one thing fits what follows. Read it *there is an x such that*. $\exists x\,\operatorname{Chest}(x)$: at least one chest exists.

**$\Box$** · *Necessarily (necessity)* · $\Box P$ is true when $P$ couldn’t have failed: it holds in every configuration Reality permits. Read it *necessarily P*. $\Box(P \lor \neg P)$: necessarily, the coin either lands heads or doesn’t. Formally, $\Box P$ means Reality lacks the capacity for $P$’s failure. *First use: [§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md).*

**$\Diamond$** · *Possibly (possibility)* · $\Diamond P$ is true when $P$ could be the case: it holds in at least one configuration Reality permits. Read it *possibly P*. $\Diamond$ *a chest of gold lies buried in Central Park*. The two symbols mirror each other: $\Box P$ means the same as $\neg\Diamond\neg P$, *it can’t be that P fails*. Formally, $\Diamond P$ means Reality has the capacity for $P$. *First use: [§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md).*

**$\top$** · *Truth (verum)* · Stands for any claim that can’t be false, such as $P \lor \neg P$. The book uses it to show that the possible side is never empty: at least one claim, $\top$, is possible. Not the condition $\mathrm{T}$ or the system $\mathbf{T}$. *First use: [§2.1.3](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.3%20The%20Room%2C%20Not%20What%20Fills%20It).*

**$\bot$** · *Contradiction (falsum)* · Stands for any claim that can’t be true, such as $P \land \neg P$, *the chest is full and not full*. The book uses it to show that the impossible side is never empty: at least one claim, $\bot$, is impossible. *First use: [§2.1.3](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.3%20The%20Room%2C%20Not%20What%20Fills%20It).*

**$\therefore$** · *Therefore* · Marks the conclusion of an argument. *Every bachelor is unmarried. Socrates is a bachelor.* $\therefore$ *Socrates is unmarried.* The book keeps it for the conclusion lines of formal arguments.

**$=_{\mathrm{df}}$** · *Defined as* · Introduces a definition: the left side is a new name for the right side. Read it *is defined as*. Reality’s range $=_{\mathrm{df}} \{P \mid \Diamond P\}$: the range is, by definition, every $P$ that is possible.

**$\equiv$** · *Logically equivalent* · $P \equiv Q$ means that $P$ and $Q$ always come out true or false together, so either can replace the other. $\Box P \equiv \neg\Diamond\neg P$: *necessarily P* and *it can’t be that P fails* are two ways of saying the same thing. Unlike $=_{\mathrm{df}}$, it introduces no definition. *First use: [§8.2.4](../8.%20Metaphysics/8.2%20Contingency%2C%20Necessity%2C%20and%20Nothingness.md#8.2.4%20Pizzi%E2%80%99s%20Impossibility%20of%20Nothingness); set out in [Appendix A](../14.%20Appendices/Appendix%20A%20-%20Modal%20Logic%20Primer.md).*

**$\models$** · *Semantic consequence* · $M\models Q$ means that every admissible realization of the profile $M$ satisfies $Q$: anything that fits the pattern $M$ also makes $Q$ true. If $M$ is *a two-sided coin*, then $M \models$ *each flip lands on one side*. Here $M$ names a profile, a class of structures fixed by its elements and relations, so the sign is used for consequence over that class, as in $T\models Q$ for a theory, not for satisfaction by one model. It is not a further modal operator. *First use: [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$\neq$** · *Is not (non-identity)* · $x \neq y$ means $x$ and $y$ are two, not one. Read it *x is not y*. *Here* $\neq$ *there*: the two places are different. *First use: [§2.4](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md).*

**$\notin$** · *Is not a member of* · $x \notin A$ means $x$ is not among the members of $A$. Read it *x is not in A*. *First use: [§3.2](../3.%20Convergence/3.2%20Time%2C%20Space%2C%20and%20Substance%20-%20All%20the%20Way%20Down.md).*

**$\vdash$** · *Yields (derivation)* · $P \vdash Q$ means $Q$ follows from $P$ by the book’s rules. Read it *P yields Q*. $\neg\Diamond\Box g \vdash \neg\Box g$: if a proposed ground couldn’t be necessary, it isn’t. *First use: [§3.6](../3.%20Convergence/3.6%20What%20the%20Convergence%20Shows.md).*

**$\blacksquare$** · *End of proof* · Marks the point where a proof is complete. *First use: [§10.4](../10.%20Rival%20Ultimates/10.4%20What%20the%20Rivals%20Carried.md).*

## Variables

**$P, Q$** · *Propositional variables* · Schematic propositional variables, ranging over contentful claims. *First use: [§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md).*

**$M$** · *Model or profile variable* · A schematic mathematical or physical-mathematical profile. Italic $M$ follows the ordinary model-theoretic convention and is distinct from upright $\mathrm{M}$, the fixed symbol for Movement. *First use: [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$L$** · *Law-profile variable* · A schematic independently specified physical law-profile in a conditional such as $\Box\forall x(\operatorname{Realizes}(x,L)\to Q(x))$. It is a local variable, not a proposition or a second necessity operator. *First use: [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$p$** · *Contingent-configuration variable* · A propositional variable ranging over claims about which contingent configuration is occupied. Lowercase $p$ is the scoped variable used in *Necessity permits contingency*, not a second book-wide propositional-variable convention. *First use: [§2.9.4](../2.%20The%20Argument/2.9%20Necessity%20of%20Nature.md#2.9.4%20Necessity%20Precedes%20Contingency).*

**$x, y, z$** · *Individual variables* · Variables ranging over individuals or relata. In a locally defined predicate such as $\operatorname{Grounds}(x,y)$, the arguments are variables even when the predicate name has a separate fixed use elsewhere.

**$g$** · *Ground-candidate variable* · A proposed additional ground of Nature or concrete actuality, bound fresh in each argument that tests a candidate ground. *First use: [§2.8](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md).*

**$t$** · *Temporal index variable* · A time or temporal evaluation point within a locally indexed argument. *First use: [§2.7.2](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.2%20Nothing%20Isn%E2%80%99t%20an%20Option).*

**$w, w', w_0, w_1, w_2$** · *Possible-world representation variables* · These belong to the standard or rival semantic apparatus and represent complete configurations $\mathrm{R}$ could be claimed to admit; they don’t denote plural Realities. $w$ is generic; $w_0$ is the candidate representation posited to lack the structural conditions in [§2.7.4](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.4%20What%20Stays%20Open); $w_1, w_2, \ldots$ enumerate representations. *First use: [§2.1.6](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.6%20Local%20Horizons).*

## The Conditions

Related structural vocabularies are used at different levels of resolution. The two symbolic columns come first; the prose columns then give the role disclosed by change and the condition’s name as borne in Reality. The rows mark corresponding role-families, not identities or automatic entailments. In particular, the Chapter 3 roles $\mathrm{O}$, $\mathrm{D}$, and $\mathrm{B}$ (order, difference, and bearing) don’t by themselves establish the fully specified conditions $\mathrm{T}$, $\mathrm{S}$, and $\Phi$.

| Condition (as specified) | Order, difference, or bearing | Role disclosed by Change | Condition as borne in Reality |
| --- | --- | --- | --- |
| $\mathrm{T}$ · Temporality | $\mathrm{O}$ · directed order | Succession | Time |
| $\mathrm{S}$ · Spatiality | $\mathrm{D}$ · determinate difference | Distinction | Space |
| $\Phi$ · Substantiality | $\mathrm{B}$ · bearing or realization | Exchange | Substance |

### Conditions as the Proof Specifies Them

**$\mathrm{T}$** · *Temporality* · The condition of Reality’s modal constitution that permits ordered succession (asymmetric, transitive) and precludes self-reversing order; directionality concerns what fills the role. Its necessity, $\Box\mathrm{T}$, is earned in [§2.5](../2.%20The%20Argument/2.5%20Triconditional%20Necessity.md). *First use: [§1.4](../1.%20Groundwork/1.4%20Three%20Conditions.md).*

**$\mathrm{S}$** · *Spatiality* · The condition of Reality’s modal constitution that permits positional distinction across a crossable interval and precludes positional collapse ($\mathrm{SC}$). Difference without position is $\mathrm{D}$, not $\mathrm{S}$. Its necessity, $\Box\mathrm{S}$, is earned in [§2.5](../2.%20The%20Argument/2.5%20Triconditional%20Necessity.md). *First use: [§1.4](../1.%20Groundwork/1.4%20Three%20Conditions.md).*

**$\Phi$** · *Substantiality* · The condition of Reality’s modal constitution that permits bearing across transition and precludes unborne exchange. Its necessity, $\Box\Phi$, is earned in [§2.5](../2.%20The%20Argument/2.5%20Triconditional%20Necessity.md). Because the glyph is stipulated, the chapters avoid lowercase Greek for schematic formulas: propositions are $\mathrm{P}$ and $\mathrm{Q}$, so that $\varphi$ is never set beside $\Phi$ where only case would tell them apart. Unlike $\mathrm{T}$ and $\mathrm{S}$, the glyph is stipulated rather than mnemonic: it was fixed when the condition was named *Physicality* and is retained across the rename so that every formula in print keeps its reference. *First use: [§1.4](../1.%20Groundwork/1.4%20Three%20Conditions.md).*

**$\mathrm{T}(x),\ \mathrm{S}(x),\ \Phi(x)$** · *Predicate form* · Applied to an individual $x$, each means that $x$ instantiates the corresponding condition.

**$\operatorname{Concrete}(x)$** · *Existence predicate* · $\operatorname{Concrete}(x)$ means that $x$ can make or undergo a real change. Chapter 2 derives $\operatorname{Concrete}(x) \to \mathrm{T}(x) \land \mathrm{S}(x) \land \Phi(x)$ ([§2.4.7](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.7%20Doing%20Anything%20Brings%20All%20Three)); *concrete* marks no second kind of existence ([§2.8.2](../2.%20The%20Argument/2.8%20Reality%E2%80%93Nature%20Identity.md#2.8.2%20Existence%20Has%20One%20Sense)). This replaces the private notation $\operatorname{Exists}^{\mathrm{c}}(x)$: the superscript $\mathrm{c}$ was a local qualifier, not a standard operator. Quantification over numbers, sets, and propositions is read as talk about structure, not about further existents, and isn’t represented by this predicate. *First use: [§1.5](../1.%20Groundwork/1.5%20Being.md).*

### Order, difference, and bearing

Chapter 3 introduces $\mathrm{O}$, $\mathrm{D}$, and $\mathrm{B}$ together ([§3.1](../3.%20Convergence/3.1%20Change%20Is%20Necessarily%20Possible%20-%20From%20Every%20Angle.md)) and uses them across its convergence routes ([§3.2](../3.%20Convergence/3.2%20Time%2C%20Space%2C%20and%20Substance%20-%20All%20the%20Way%20Down.md)–[§3.4](../3.%20Convergence/3.4%20Reality%20Is%20Nature%20-%20Nothing%20Left%20Over.md)).

**$\mathrm{O}$** · *Directed order* · Asymmetric order between things. It isn’t yet temporality: $\mathrm{O}$ is directed order, not temporal succession.

**$\mathrm{D}$** · *Determinate difference* · Distinctness between things. It isn’t yet spatiality: $\mathrm{D}$ is difference, not concrete separation.

**$\mathrm{B}$** · *Bearing or realization* · Carrying a fact, act, state, or arrangement. It isn’t yet substantiality: $\mathrm{B}$ is bearing, not persistence across a transition.

**$\mathrm{X}$** · *Variable over the Conditions* · A bound variable ranging over the conditions themselves, $\mathrm{X} \in \{\mathrm{T}, \mathrm{S}, \Phi\}$, used where a claim holds for each and is stated once. It isn’t one of those three: $\mathrm{O}$, $\mathrm{D}$, and $\mathrm{B}$ are weaker than the conditions, whereas $\mathrm{X}$ takes the conditions as its values. *Used at: [§2.4.4](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.4%20Nothing%20Starts%20from%20Nothing) (No condition can begin from its own absence, *The Onset Fork*); [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md) (Nothing lies before time, outside space, or beyond substance).*

## Structural notation

**$\mathrm{R}$** · *Reality* · The whole within which any thing is a thing, identified with Nature in $\mathrm{N} = \mathrm{R}$. The necessity established by the completed line attaches explicitly to Reality’s T ∧ S ∧ Φ constitution. *First use: [§2.1.5](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.5%20Necessary%20Possibility).*

**$\mathrm{C}$** · *Change* · The kind of transition of which the concrete transition witnessed in reading, doubting, and recognizing the doubt is a token, fixed at minimum resolution as *one state, then another*. Reflection is evidential, not part of its intension. Formal $\mathrm{C}$ retains that referent at book scope; it doesn’t denote maximally thin generic succession. *First use: [§1.3](../1.%20Groundwork/1.3%20Change.md).*

**$\mathrm{N}$** · *Nature* · The name of the joint structural complex of $\mathrm{T}$, $\mathrm{S}$, and $\Phi$. Because $\mathrm{N}$ names a structure rather than a proposition, that definitional identity is stated in prose; $\mathrm{N} = \mathrm{R}$ states the theorem that Reality is Nature. The necessity $\Box(\mathrm{T} \land \mathrm{S} \land \Phi)$ is the separately earned theorem that time, space, and substance are necessary ([§2.5](../2.%20The%20Argument/2.5%20Triconditional%20Necessity.md)). *First use: [§2.1.5](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.5%20Necessary%20Possibility).*

**$\mathrm{M}$** · *Movement* · Change of position: one thing at a position and afterwards at another, having crossed what lay between. A species of $\mathrm{C}$, so $\Diamond\mathrm{M}$ entails $\Diamond\mathrm{C}$. Its containment of $\mathrm{T}$, $\mathrm{S}$, and $\Phi$ is constitutive rather than inferred, which is what lets *From Movement* draw on none of the three constitutive premises. *First use: [§2.4.2](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.2%20Here%20and%20There%20Need%20Space).*

**$\varnothing$** · *Absolute Absence* · The joint absence of $\mathrm{T}$, $\mathrm{S}$, and $\Phi$ as the proof derives them, excluded by $\Box(\mathrm{T} \land \mathrm{S} \land \Phi)$. Read as absolute nothingness, the absence of every fact, it fails worldhood outright; that the absence of T, S, and Φ as the proof specifies them is also the absence of every fact holds only given the no-free-standing-residue thesis ([§2.7.4](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.4%20What%20Stays%20Open)). *First use: [§2.7.1](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.1%20Absolute%20Absence%20%28%E2%88%85%29).*

**$\mathrm{Con}$** · *Convergence proposition* · Some separated physical trajectories reduce their separation and enter a common region or phase. Paired with $\mathrm{Div}$ in the theorem that Reality can always draw together and spread apart: $\Box\Diamond\mathrm{Con} \land \Box\Diamond\mathrm{Div}$. The modal operators have global scope; the embedded proposition remains minimal convergence and doesn’t abbreviate total cosmic reconvergence. *First use: [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$\mathrm{Div}$** · *Divergence proposition* · Some separated physical trajectories increase their separation. Paired with $\mathrm{Con}$ in the same theorem, that Reality can always draw together and spread apart: $\Box\Diamond\mathrm{Con} \land \Box\Diamond\mathrm{Div}$. *First use: [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$\mathrm{Con}^{>}_U,\ \mathrm{Div}^{>}_U$** · *Totality-scale dominance propositions* · $\mathrm{Con}^{>}_U$ means convergence dominates expansion at the scale of the total universe; $\mathrm{Div}^{>}_U$ means expansion dominates convergence there. The superscript marks dominance and the subscript marks totality scale. In the theorem that the whole can always contract, bounce, and expand, the conditional witness to the contraction before the bounce and observed expansion yield $\Box\Diamond\mathrm{Con}^{>}_U\land\Box\Diamond\mathrm{Div}^{>}_U$. Neither proposition is interchangeable with the minimal local $\mathrm{Con}$ or $\mathrm{Div}$. *First use: [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).*

**$H(t),\ A(t),\ t_0,\ t_1,\ t_*,\ \varepsilon$** · *Dominance-crossing notation* · $H(t)$ is the totality-scale expansion rate: positive in expansion, zero at turnaround, and negative in contraction. $A(t)=-\dot H(t)$ is its net contraction-directed change, not gravity alone. In the theorem that an expansion that slows past zero becomes a contraction, $t_0$ begins the evaluated expansion interval, $t_1$ is a finite point by which integrated reduction exceeds $H(t_0)$, and $t_*$ is the intervening zero-crossing. A persistent positive lower bound $A\geq\varepsilon>0$ is a stronger sufficient condition. *First use: [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).*

## Scoped notation

These forms have a stable, readable job within the indicated argument but aren’t book-wide metaphysical constants.

**$\operatorname{Acc}(x,y)$, $\operatorname{Reach}(x,P)$** · *Accessibility relation; reachability predicate* · In Kripke semantics, R often stands for the accessibility relation. Here R stands for Reality, so we use Acc for accessibility. In the locally introduced rival semantics, $\operatorname{Acc}(x,y)$ means that $y$ is accessible from $x$, and $\operatorname{Reach}(x,P) =_{\mathrm{df}} \exists y(\operatorname{Acc}(x,y) \land P(y))$. These are readable names for the rival apparatus; neither belongs to the capacity-based ground of modality. *First use: [§2.1.4](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.4%20Why%20Real%20Possibility%20Can%E2%80%99t%20Change).*

**$\mathrm{SC}$** · *Square-circle proposition* · Two complete, incompatible configurations at one position in the same respect ([§2.4.5](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.5%20Possible%20Change%20Needs%20All%20Three)); its familiar metric instance, used in [§2.1.5](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.5%20Necessary%20Possibility), is one figure square and circular in the same respect at the same boundary. Its invariant exclusion, $\neg\Diamond\mathrm{SC} \to \Box\neg\Diamond\mathrm{SC}$, supplies the spatial example of the negative modal arm. *First use: [§2.1.5](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.5%20Necessary%20Possibility).*

**$\operatorname{Begin}(x)$, $\operatorname{Place}(x)$, $\operatorname{Borne}(x)$** · *Onset predicates* · Respectively: $x$ begins, $x$ is placed, and $x$ is borne across an interval. They occur only in the three Parasitic-Negation reductios and remain distinct because they carry distinct warrants. *First use: [§2.4.1](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md#2.4.1%20One%20Thing%20After%20Another%20Needs%20Time).*

**$\operatorname{Past}(\varnothing)$** · *Past-null proposition* · Absolute Absence $\varnothing$ obtained at some past time $t$. The temporal reductio concludes $\neg\operatorname{Past}(\varnothing)$. *First use: [§2.7.2](../2.%20The%20Argument/2.7%20Nothing%20to%20Consider.md#2.7.2%20Nothing%20Isn%E2%80%99t%20an%20Option).*

**$\operatorname{Grounds}(x,y)$** · *Grounding relation* · A locally introduced two-place predicate saying that $x$ grounds $y$. *First use: [§3.1](../3.%20Convergence/3.1%20Change%20Is%20Necessarily%20Possible%20-%20From%20Every%20Angle.md).*

**$\operatorname{Realizes}(x,M)$** · *Realization predicate* · The concrete system or configuration $x$ instantiates the elements or positions of profile $M$ and preserves the relations relevant to the stated consequence. The named predicate is used because no single standard logical glyph expresses physical realization; its typography follows the standard convention for multi-letter predicates. *First use: [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$M_{\Delta}, I, X, \gamma$** · *Transformation-profile notation* · $M_{\Delta}$ is the locally defined non-trivial transformation profile; $I$ is its ordered index set, $X$ its state space, and $\gamma:I\to X$ the map assigning states to indices. The symbols retain their standard schematic mathematical roles. Italic $X$ is a state-space variable and is distinct from upright $\mathrm{X}$, the variable over the conditions. *First use: [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$\mathrm{MGB}$** · *Maximally-great-being proposition* · The proposition that a maximally great being is instantiated in Plantinga’s modal ontological argument. S5 validates $\Diamond\Box\mathrm{MGB} \to \Box\mathrm{MGB}$ without supplying the possibility premise. *First use: [§2.1.10](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md#2.1.10%20What%20the%20S5%20Step%20Needs).*

**$\mathrm{MGB}_0$** · *Maximally-great-being description, as classically specified* · $\mathrm{MGB}$ conjoined with necessary maximal excellence, concrete personal powers, and denial of $\mathrm{T}$, $\mathrm{S}$, and $\Phi$ together with every determinate analogue that could perform their roles. The Modal Ontological Reductio establishes $\Box\neg\mathrm{MGB}_0$ for that conjunction only; Plantinga’s thinner maximal-greatness predicate is untouched by it. *First use: [§10.1.1](../10.%20Rival%20Ultimates/10.1.1%20Ontological%20Arguments.md).*

**$\mathrm{CG}_0$** · *Contentless-God description* · The stipulated description that combines atemporality, aspatiality, and denial of any bearer-role with determinate active-ground predicates while refusing every truth-condition of only order, difference, and bearing, or an analogue of them, that those predicates might have. The contentless God has no referent establishes $\Box\neg\mathrm{CG}_0$ for that description only. *First use: [§11.10](../11.%20Reclaiming%20Greatness/11.10%20What%20Remains%20of%20God.md).*

**$\mathrm{Resolution}$** · *Resolution proposition* · The proposition that a history or mechanism preserves $\mathrm{T} \land \mathrm{S} \land \Phi$ through a would-be classical singular boundary. Necessary Resolution Possibility is $\Diamond\mathrm{Resolution} \to \Box\Diamond\mathrm{Resolution}$. *First use: [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$A$** · *Aggregation proposition* · Gravitational aggregation: matter converges into bound systems under mutual attraction. As a locally bound propositional letter it remains italic: $A \to \Diamond A \to \Box\Diamond A$. *First use: [§4.6.3](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.3%20Predictions).*

**Bounce, expansion, contraction** · *Cycle phases (standard cosmology terms, no symbols)* · The three phases of the cycle in [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md), named as cosmology names them: *expansion* (the expansion-dominant phase, Hubble rate $H>0$), *contraction* (the compression-dominant return, $H<0$), and the *bounce* (the maximal-compression boundary at which contraction turns into expansion). In the theorem that every bounce of the same kind brings an expansion, a *bounce class* is a dynamically complete maximal-compression phase-class. The cycle runs bounce → expansion → contraction → bounce. *First use: [§4.6.3](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.3%20Predictions).*

**$\langle p_n\rangle,\ \mathcal{P},\ f,\ i,\ j,\ r,\ m,\ N,\ q$** · *Autonomous phase-dynamics notation* · $\langle p_n\rangle$ is a macro-phase history, $\mathcal{P}$ its phase-type set, and $f:\mathcal{P}\to \mathcal{P}$ the time-independent successor function satisfying $p_{n+1}=f(p_n)$. In the theorem that once a phase repeats, the history repeats from there, $p_i=p_j$ for $i<j$ entails $p_{i+r}=p_{j+r}$ for every $r\geq0$, with period $m=j-i$. In the corollary that a long enough past puts the present on the loop, $N=|\mathcal{P}|$ and $q$ indexes the target phase. The specialization $\langle p_n\rangle_{n\in\mathbb Z}$ marks the two-sided history used in the corollary that a history endless both ways simply repeats. These are local mathematical variables; $F$ elsewhere denotes force, and $\mathbf{F}$ the temporal operator. *First use: [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).*

**$\Gamma,\ \phi,\ \sim,\ [x]$** · *Physical-state quotient notation* · $\Gamma$ is the complete physical state space, $\phi:\Gamma\to\Gamma$ its one-step evolution, $\sim$ the equivalence relation grouping complete states into phase-types, and $[x]$ the phase-class of $x$. The induced phase map $f([x])=[\phi(x)]$ is well-defined when $\sim$ is a forward dynamical congruence. If the induced $f$ is also injective on finite $\mathcal{P}=\Gamma/{\sim}$, it is a permutation, by the theorem that finitely many phases, each with one successor, make a loop. *First use: [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).*

**$M_{\mathrm{phase}}$** · *Autonomous physical phase-profile* · Whichever complete phase-level autonomous profile is used to apply the theorems that whatever realizes a structure carries its theorems and that a realized sufficient condition guarantees its result to a recurrence result: a finite injective phase map, an actual repeated complete phase, a finite profile with sufficient past depth, or the bi-infinite finite profile. The transfer establishes the conditional consequence of realizing the profile; it doesn’t establish that the universe realizes it. *First use: [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).*

**$\mathrm{Sustain}$** · *Gradient-sustaining phase-type* · In the theorem that the same kind of phase recurs, not the same contents, $\mathrm{Sustain}$ names a bounded totality-scale functional phase-class in which usable gradients sufficient for macroscopic productivity are maintained or renewed. It may recur after depletion or remain continuously occupied in a nonequilibrium steady regime. The symbol names a functional phase-type, not a repeated token configuration or a return to the bounce. Introduced in [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).

**Low-entropy bounce** · *Phase type (words, no new symbol)* · In the theorem that each cycle restores the gradients the last one spent, a low-entropy bounce is the dense, nearly smooth compressed phase from which the present expansion proceeded, together with its passage into expansion. It is more specific than $\mathrm{Sustain}$: recurrent gradient-sustaining productivity entails recurrent low-entropy bounces through the return-to-bounce bridge and a recurring Past Hypothesis, which holds because every bounce is the same kind as ours. Introduced in [§4.6.5](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.5%20Conclusions).

## Conventional notation in local examples

These symbols retain established meanings within the indicated technical example. They aren’t additional book-wide metaphysical constants.

**@** · *Actual world* · The actual world, the point from which other worlds are surveyed in a modal model. *First use: [§2.1](../2.%20The%20Argument/2.1%20The%20S5%20Bottleneck.md).*

**$\operatorname{Ch}$, $\Omega$, $A$** · *Chance notation* · $\operatorname{Ch}$ is an objective chance function, $\Omega$ its possibility-respecting sample space, and $A$ an event assigned positive chance. Here italic $A$ is an event variable, distinct from the local aggregation proposition in [§4.6.3](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.3%20Predictions). *First use: [§2.9.5](../2.%20The%20Argument/2.9%20Necessity%20of%20Nature.md#2.9.5%20Possibility%20Precedes%20Probability).*

**$\mathbf{K}$, $\mathbf{T}$, $\mathbf{S4}$, $\mathbf{B}$, $\mathbf{S5}$** · *Modal-system names* · Conventional names for normal modal systems in Appendix A. Bold system-name $\mathbf{T}$ and $\mathbf{B}$ are metalogical labels, not the constants $\mathrm{T}$ and $\mathrm{B}$. *First use: [§1.2](../1.%20Groundwork/1.2%20Modal%20Status.md); set out in [Appendix A](../14.%20Appendices/Appendix%20A%20-%20Modal%20Logic%20Primer.md).*

**$\mathbf{F}$, $\mathbf{P}$, $\mathbf{G}$, $\mathbf{H}$** · *Temporal-logic operators* · Conventional operators for *will sometime*, *was sometime*, *will always*, and *has always been*. The singularity analysis ([§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md)) uses $\mathbf{G}\mathbf{F}P$ diagnostically for a liveness claim (at every point, $P$ occurs again later) without adding that claim to the modal derivation. Bold distinguishes these operators from the conventional physical variables $F$ and $G$. *First use: [§2.11](../2.%20The%20Argument/2.11%20Three%20Logical%20Strata.md).*

**$F, G, m_1, m_2, r$** · *Newtonian symbols* · Force, the gravitational constant, two masses, and their separation in $F = Gm_1m_2/r^2$. Italic $F$ and $G$ retain their conventional physical meanings locally; they aren’t upright $\mathrm{F}$ or $\mathrm{G}$. *First use: [§4.6.3](../4.%20Nature%20Alone/4.6%20Singularity.md#4.6.3%20Predictions).*

**$M_{\mathrm{SR}}, E, E_0, p, m, c$** · *Special-relativistic example* · $M_{\mathrm{SR}}$ is the locally specified special-relativistic profile; $E$ is energy, $E_0$ rest energy, $p$ momentum, $m$ invariant mass, and $c$ invariant speed in $E^2=p^2c^2+m^2c^4$. The roman subscript is a descriptive abbreviation; the physical symbols retain their standard meanings. *First use: [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$\infty$** · *Infinity* · Without end. $[t_0, \infty)$ is a stretch of time from $t_0$ onward with no last moment; $|\mathcal{P}| < \infty$ means a set has finitely many members. *In [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$\rho,\ P,\ \pi$** · *Expansion-equation symbols* · In $\dot H = 4\pi G(\rho + P)$, which holds at the bounce in effective loop quantum cosmology, $\rho$ is the total energy density, $P$ the pressure, and $\pi$ the circle constant. *In [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$\int_{t_0}^{t_1}$** · *Integral* · The total of a quantity accumulated from $t_0$ to $t_1$. $\int_{t_0}^{t_1} A(t)\,dt > H(t_0)$ means the slowing built up over that stretch exceeds the starting expansion rate. *In [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$\sigma$** · *Standard deviation (significance)* · How far a measurement sits from a model’s prediction, in units of its uncertainty: 3σ is a strong signal, 1.4σ a weak one. *In [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**ΛCDM** · *Standard cosmological model* · The model with a constant dark-energy term (Λ) and cold dark matter. *In [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md).*

**$\Omega,\ \Omega'$, $\supsetneq$** · *Model expansion* · $\Omega' \supsetneq \Omega$ means the model $\Omega'$ contains everything in $\Omega$ and more. *In [§2.9](../2.%20The%20Argument/2.9%20Necessity%20of%20Nature.md).*

**$\Delta$** · *Any theory* · A placeholder for any theory that describes change, in the argument that time, space, and substance hold whatever the framework. *In [§2.4](../2.%20The%20Argument/2.4%20What%20Change%20Needs.md).*

**$\omega$-sequence** · *Natural-number structure* · Any infinite sequence ordered like the natural numbers, with a first element and a next element after every element. *In [§8.1.5](../8.%20Metaphysics/8.1%20Time%2C%20Change%2C%20and%20the%20Changeless.md#8.1.5%20Platonism).*

**$\Longrightarrow$** · *Metalogical implication* · Used between two statements about models: if the left holds, the right does. *In [§3.5](../3.%20Convergence/3.5%20What%20Math%20and%20Physics%20Confirm.md).*

**$\leq,\ \cup,\ \setminus$** · *Order and set operations* · $\leq$ is *at most*; $A \cup B$ is everything in $A$ or $B$; $A \setminus B$ is what is in $A$ but not in $B$. *In [§4.6](../4.%20Nature%20Alone/4.6%20Singularity.md) and Appendix F.*


← [Appendix F: What the Program Has Proved](../14.%20Appendices/Appendix%20F%20-%20What%20the%20Program%20Has%20Proved.md) | [Glossary](Glossary.md) →
