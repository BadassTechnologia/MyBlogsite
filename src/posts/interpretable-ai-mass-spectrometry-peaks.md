---
title: "How Interpretable AI Links Mass-Spectrometry Peaks to Molecules"
date: 2027-01-01
category: ai
excerpt: "Follow one tandem mass spectrum from a list of peaks to a ranked molecular hypothesis using ICEBERG’s fragment-level explanations."
draft: true
---

{add banner image here}

Two proposed structures have the same molecular formula. Both could explain the mass of the ion you measured. One of them rises to the top of an AI model's shortlist. The score is a starting point. The next question is which peaks supported that ranking and which part of the proposed molecule could produce each one. That question turns an automated search into a chemical hypothesis someone can inspect.

ICEBERG, a model described in Nature Methods, predicts tandem mass spectra from candidate molecular structures. It proposes fragments and estimates the peaks those fragments could contribute. It can then rank candidates by how closely their predicted spectra match the observed spectrum. The fragment assignments give an analyst a way to explore why two candidates received different scores. They remain predictions, with the uncertainty that comes with any proposed interpretation of an instrument signal.

## What an instrument measures

A mass spectrometer detects ions. Their mass-to-charge ratio, written m/z, is expressed on the horizontal axis of a typical mass spectrum. Peak intensity describes the measured signal associated with an m/z value, often scaled relative to the strongest peak for display. A peak has a position and a height. Its label does not contain a molecular drawing. Moving from a peak to a structure requires assumptions, related measurements and comparisons with plausible chemistry.

In tandem mass spectrometry, an instrument can select a precursor ion and induce fragmentation. It then measures product ions. A precursor measurement can narrow the set of possible molecular formulas when the ion form, charge and measurement tolerance are known. Product ions provide more detail about possible substructures. Two molecules whose atoms are arranged differently can share the same formula while producing some different fragments. They can also produce many of the same fragments. That overlap is one reason annotation remains difficult even with high-quality data.

Experimental settings affect the comparison. A compound might be observed as a protonated ion in one acquisition and in a different ion form in another. Collision energy can change how extensively the precursor fragments and the relative intensities that appear. Check polarity, precursor information and acquisition settings before interpreting a match. A library spectrum, a model prediction and your experimental trace are easiest to compare when those conditions are compatible.

## From a candidate structure to a predicted spectrum

| Step | What the workflow produces | Question to ask |
| --- | --- | --- |
| Assemble candidates | Structures consistent with relevant constraints | Could the actual molecule be missing? |
| Generate fragments | A graph of plausible substructures and fragmentation relationships | Which parts of the candidate could explain the peaks? |
| Score fragments | Predicted intensities and supported mass contributions | Do the predicted peaks occur in the measured spectrum? |
| Compare spectra | A ranking of candidate structures | Which matches distinguish the leading candidates? |
| Confirm when needed | A comparison against stronger independent evidence | What level of confidence does the use case require? |

The two stages do different jobs. ICEBERG-Generate constructs plausible fragmentations from a candidate structure, concentrating on a tractable set of possibilities. ICEBERG-Score estimates intensities and accounts for hydrogen shifts in forming predicted peaks. The resulting spectrum can be compared with the measured trace. Because the prediction passes through proposed molecular fragments, there is an intermediate result to inspect instead of only a list of peak heights.

That intermediate step helps when the candidates are closely related. If both candidates match several prominent peaks, ask whether those peaks reflect a shared part of the molecules. Then look for a peak that one proposed structure can explain more plausibly than the other. Check whether that peak is actually present above background and whether the assignment relies on the conditions used for your measurement. One good question raised by a fragment graph can matter more to the next experiment than a small score difference.

## Walk through a fictional peak comparison

Suppose a spectrum has strong signals near 121 and 149 m/z and a weaker signal near 177 m/z. These numbers are illustrative. They describe an invented example with no compound assignment. Candidate A matches the strong pair and predicts a moderate peak around 177. Candidate B matches the strong pair but predicts little signal there. Both match much of the trace, so make the decision around the peak that could actually separate them.

Inspect the proposed source of the 177 peak. Does the model trace it to a structural feature that A has and B lacks? Check the peak's mass error, intensity and repeatability. An isolated point near the noise floor is less persuasive than a clean repeatable peak. If the sample contains overlapping compounds or the precursor isolation contains an interfering ion, the apparent discriminator might come from another molecule. Follow up using another acquisition or a reference comparison appropriate to the analytical question.

Now imagine B fits the relative intensity of the main peaks better. You might see B win the overall spectral score while A gives a plausible explanation for the weaker peak. Write down both observations. Is the difference in main peak intensity compatible with the collision energy or instrument used? Does the weak peak recur across replicates? The useful outcome may be to test both candidates, with the suspected diagnostic peak highlighted in the review notes. A ranking can tell you where to start without forcing a final answer from weak evidence.

## Read the explanation as a proposal you can test

A model's fragment drawing tells you how it produced a prediction. To assess the chemical interpretation, compare it with what the experiment can independently support. Different structural fragments can share an m/z, and multiple fragmentation paths can lead to the same product ion or nominal mass. The observed trace generally cannot show the exact sequence of every bond change. A plausible fragment explanation earns weight when it agrees with the measurement and distinguishes among reasonable alternatives.

Separate three questions in your notes. Is the experimental peak trustworthy? Does the proposed fragment reasonably account for its mass and conditions? Does that observation help distinguish candidate A from the other plausible structures? If each candidate contains the same substructure, a peak can be credible and still do little to break a tie. If the m/z looks distinctive but the signal occurs in one noisy injection, check it again before elevating it into a decisive finding.

Also review prominent peaks that the leading candidate fails to explain. A model may miss a true fragmentation pathway or work less well in a chemical class that differs from its training data. Another possibility is that part of the measured spectrum comes from interference. Keeping the unexplained peaks in the record makes it possible for a second reviewer to see what the score left out. It also helps you decide whether another injection or a different candidate set would be more valuable than another round of scoring.

## The candidate list can decide the answer before scoring starts

ICEBERG's described annotation workflow ranks structures supplied to it. The true structure can only rise to the top if it is in that set. Check how the candidates were obtained, whether the search used the correct precursor form and mass tolerance, and which database or generation process defined the possible structures. A narrow shortlist is convenient. It can also exclude an unrecorded, modified or incorrectly represented compound. A long list can include many redundant or nearly indistinguishable structures.

A laboratory can start with a library search when suitable references exist. A predicted spectrum can extend comparisons to plausible structures that lack a measured reference. Keep the source of each spectrum visible. It is easy for a reference trace and a computational prediction to look equally authoritative in a chart. Note the instrument or conditions behind a library record and the model version or settings behind a prediction. Use those details when deciding how to weigh a mismatch.

For a more consequential annotation, compare a reference standard under compatible conditions when appropriate and available. Retention time, product-ion patterns and other independent observations can strengthen or weaken a candidate's case. Run the confirmation that fits the domain and the confidence level you need. A preliminary shortlist can guide research while final reporting may require more evidence. Decide what you will call a tentative annotation before seeing an attractive top hit.

## How to read a benchmark without overselling it

The Nature Methods paper reports 40% top-1 accuracy for the stated NIST'20 protonated-ion benchmark. Read the number together with its dataset, candidate construction and evaluation rules. Top-1 asks how often the known answer leads the supplied list under those conditions. It does not turn a score displayed for one unknown sample into a 40% probability. The benchmark describes a group of tests. A single sample has its own quality, candidate coverage and acquisition conditions.

If you are evaluating a tool for a lab, choose reference cases that resemble your everyday samples. Include examples with close structural alternatives and compounds measured under different documented conditions. Keep cases with known answers out of tuning when you want an honest final check. Report both the fraction that lead the list and the fraction that make a shortlist of a useful size. A screening team may benefit from finding the correct structure among three candidates if independent confirmation is affordable. A workflow that automatically records one label needs a stronger basis before it acts.

Record the failures, too. Separate cases where the answer was absent from the candidates from cases where it was present and ranked poorly. That distinction affects what improvement is likely to work. The first calls for examining upstream candidate selection. The second calls for inspecting spectra, settings, similarity criteria and fragment explanations. If an evaluation combines those outcomes into one number, repeat it with both counts visible before making a decision about the workflow.

## A practical review checklist

1. **Start with the raw observation.** Record precursor m/z, ion form and relevant acquisition conditions next to the experimental spectrum.
2. **Keep the candidate set.** Save how it was filtered and note plausible structures missing from it.
3. **Overlay measured and predicted traces.** Mark the strongest shared evidence, the candidate-specific peaks and the prominent unexplained peaks.
4. **Read the fragment paths.** Ask how the proposed substructure contributes to each discriminating signal and how competing candidates fare.
5. **Choose the next measurement.** Retain the result as tentative or request an appropriate standard or independent test, depending on what the decision requires.

If you hand the result to a colleague, attach a compact record of measured peaks, proposed assignments and the unresolved alternatives. Make it possible for that person to reach a different judgment using the same evidence. For instance, they may notice an interference you missed or identify an additional structure worth considering. An explanation serves the work when it makes that follow-up practical.

## Frequently asked questions

### Can a spectrum identify every molecular isomer?

Some isomers yield distinguishing product ions under useful conditions. Others fragment similarly. Consider retention behavior, an authentic standard or a complementary measurement when the distinction matters. Report the level of identification supported by the available evidence.

### Why can the same candidate show different spectra?

The ion form, collision energy, instrument and sample context can change the trace. Check those variables before judging whether a prediction or library match fits. Compare conditions as closely as your application and reference data allow.

### Does the model discover the molecule from nothing?

The workflow described here predicts a spectrum for each candidate and ranks candidates by agreement with the measurement. A separate process gives it structures to consider. The stronger that candidate set and the cleaner the spectrum, the more informative the resulting ranking can be.

## Leave the analysis with an answer someone can check

A good annotation note explains what was measured, what the leading candidate explains and what still needs an independent check. Use the fragment graph to identify evidence that matters for the closest alternatives. If a single peak carries the decision, document its reproducibility and the physical conditions under which it appears. That record is more useful than a score by itself when the next analyst has to decide what to test.

## References

- [Nature Methods — Neural spectral prediction for structure annotation with tandem mass spectrometry](https://www.nature.com/articles/s41592-026-03376-4)
- [Goldman et al. — Generating Molecular Fragmentation Graphs with Autoregressive Neural Networks](https://arxiv.org/html/2304.13136v2)
- [Coley Research Group — Mass Spectral Prediction](https://github.com/coleygroup/ms-pred)
