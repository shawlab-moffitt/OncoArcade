# 🔬 FlowQuest: Immune & Cancer Cell Detective

Part of [OncoArcade](../../). Players act as flow cytometry scientists. They receive virtual patient samples, design antibody panels, acquire synthetic data, draw gates and solve immunology and cancer mysteries. Every event carries a hidden true identity, so gates are scored on **purity** and **recovery**, not by multiple choice.

## Workflow (each case)
1. **Sample**: peripheral blood, bone marrow or a dissociated tumour biopsy, with a clinical story
2. **Panel**: choose fluorescent antibodies within the cytometer's colour limit (and, at PI level, fluorochromes)
3. **Acquire**: simulated FSC-A, FSC-H, SSC-A and fluorescence for 8,000–14,000 cells
4. **Gate**: rectangle, polygon and quadrant gates in a nested hierarchy with live % of parent and % of total
5. **Identify**: label gates as cell types; scored against the hidden truth
6. **Solve**: report a number from your gates and choose the diagnosis; then read the explanation and key papers

## Difficulty levels
| Level | Audience | Colours | What's added |
|---|---|---|---|
| Explorer | High school | 5 | Clean samples, gating coach, suggested markers |
| Analyst | Undergraduate | 6 | Debris; coach on request |
| Scientist | Graduate | 8 | Dead cells (non-specific staining) and doublets: viability dye and FSC-A/FSC-H singlet gating needed |
| Principal Investigator | Researcher | 10 | Fluorochrome brightness (dim antigens need bright dyes) and spectral spillover needing compensation |

## Cases
| # | Case | Sample | Teaches | Key references |
|---|---|---|---|---|
| 1 | The Healthy Baseline | PBMC | Lymphocyte subsets, scatter gating | Maecker 2012; Cossarizza 2019 |
| 2 | The Vanishing Helpers | PBMC | CD4:CD8 inversion in HIV | Mehandru 2004 |
| 3 | One Clone to Rule Them All | Blood | CLL: CD19+CD5+CD23+, light-chain restriction | Hallek 2018 (iwCLL); EuroFlow 2012 |
| 4 | Blasts in the Marrow | Marrow | CD45/SSC blast gate, AML immunophenotype | Döhner 2022 (ELN) |
| 5 | The Young Patient | Marrow | B-ALL: CD19+CD10+CD34+ | EuroFlow 2012; Campo 2011 |
| 6 | Inside the Tumour | NSCLC biopsy | CD45−EpCAM+ tumour, PD-1+ exhausted CD8, FOXP3+ Treg | Tumeh 2014 |
| 7 | The Escape Artist | Post-CAR-T marrow | CAR detection, CD19-negative relapse | Maude 2018; Orlando 2018 |
| 8 | The Itchy Red Skin | Blood | Sézary syndrome: CD4+CD7−CD26− | Olsen 2011 |

## Scoring (100 per case)
Panel 20 · Gating 40 · Quantitative answer 20 · Diagnosis 20. Each hint, truth reveal or re-stain costs 10. The best score per case per level is kept.

## Simplifications
- Data are synthetic. Each population is a Gaussian cluster on a log-like display scale (0–1023), not real FCS files.
- Spillover is modelled for a few fluorochrome pairs only; compensation is all-or-nothing.
- Population frequencies are illustrative, not diagnostic thresholds for any individual patient.
- Intracellular staining (FOXP3) is treated like surface staining. In the lab it needs fixation and permeabilisation.
