
/*
=========================================================
 PELDRA CLASSIFICATION COMPARISON DATA
 Version: 1.0.0

 Scope:
 Initial broad-level comparison candidates across:
 - UNESCO ISCED-F 2013
 - OECD FORD 2015
 - Universal Decimal Classification
 - Dewey Decimal Classification

 IMPORTANT:
 All relationships are PROPOSED.
 None are automatically considered equivalent.
 Detailed classification comparison remains necessary.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_CLASSIFICATION_COMPARISON_DATA) {
    console.warn("Comparison data already registered.");
    return;
  }

  const comparisonAPI =
    window.PELDRA_CLASSIFICATION_COMPARISON;

  const classificationAPI =
    window.PELDRA_CLASSIFICATION;

  if (!comparisonAPI || !classificationAPI) {
    throw new Error(
      "Load classification frameworks, classification data, " +
      "and classification comparison engine first."
    );
  }

  const SOURCES = {
    unesco:
      "https://www.uis.unesco.org/en/methods-and-tools/isced",

    unescoDescriptions:
      "https://www.uis.unesco.org/sites/default/files/medias/fichiers/2025/04/international-standard-classification-of-education-fields-of-education-and-training-2013-detailed-field-descriptions-2015-en.pdf",

    oecd:
      "https://unstats.un.org/unsd/classifications/Family/Detail/1039",

    udc:
      "https://udcc.org/index.php/site/page?view=about_structure",

    dewey:
      "https://entities.oclc.org/worldcat/ddc/"
  };

  const candidates = [];

  /*
  -------------------------------------------------------
  HELPER
  -------------------------------------------------------
  */

  function addCandidate(
    sourceFrameworkId,
    sourceCode,
    targetFrameworkId,
    targetCode,
    explanation,
    evidence
  ) {
    const sourceId =
      sourceFrameworkId + "-" + sourceCode;

    const targetId =
      targetFrameworkId + "-" + targetCode;

    candidates.push({
      sourceFrameworkId,
      sourceClassificationId: sourceId,
      targetFrameworkId,
      targetClassificationId: targetId,
      relationship: "related-to",
      explanation,
      evidence,
      reviewStatus: "proposed",
      notes:
        "Candidate broad-level relationship. " +
        "Requires detailed academic review."
    });
  }

  /*
  =======================================================
  GROUP 1 — UNESCO ISCED-F ↔ OECD FORD
  =======================================================

  Education fields and research fields are different
  classification dimensions. These are subject-area
  relationships, not direct equivalences.
  */

  const U = "unesco-isced-f";
  const O = "oecd-ford";

  addCandidate(
    U, "05", O, "1",
    "Both cover natural sciences, mathematics and related " +
    "scientific knowledge. UNESCO classifies education " +
    "programmes, while OECD classifies research subject matter.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "07", O, "2",
    "Engineering and technology are shared subject areas. " +
    "The UNESCO category also includes manufacturing and " +
    "construction, so the scopes are not identical.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "09", O, "3",
    "Both include health-related knowledge. UNESCO also " +
    "includes welfare, while OECD focuses on medical and " +
    "health research.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "08", O, "4",
    "Both cover agriculture and veterinary-related areas. " +
    "Their detailed boundaries require comparison.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "03", O, "5",
    "Both include social science subject matter. UNESCO " +
    "also explicitly groups journalism and information " +
    "within this broad education field.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "04", O, "5",
    "Business, administration and law overlap with parts " +
    "of social science research. This is a partial " +
    "relationship, not an equivalent classification.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "02", O, "6",
    "Arts and humanities overlap with the humanities " +
    "and arts research field. Detailed subject boundaries " +
    "must still be examined.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "06", O, "2",
    "Information and communication technologies overlap " +
    "with engineering and technology research, although " +
    "ICT is a distinct education field in UNESCO.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  addCandidate(
    U, "01", O, "5",
    "Education is a field of study in UNESCO. Research " +
    "about education may be classified within social " +
    "sciences in OECD. The dimensions differ.",
    [SOURCES.unescoDescriptions, SOURCES.oecd]
  );

  /*
  =======================================================
  GROUP 2 — UDC ↔ DEWEY
  =======================================================

  These are broad structural comparisons. UDC uses
  an analytico-synthetic and faceted system, whereas
  Dewey uses a decimal hierarchical structure.
  */

  const D = "dewey-decimal-classification";
  const C = "universal-decimal-classification";

  addCandidate(
    C, "0", D, "000",
    "Both broad classes include knowledge organization, " +
    "information and general works. Their individual " +
    "subdivisions are not identical.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "1", D, "100",
    "Both cover philosophy and psychology-related knowledge. " +
    "Their exact scope and subdivisions differ.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "2", D, "200",
    "Both cover religion and theology-related knowledge. " +
    "Their internal structures differ.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "3", D, "300",
    "Both cover social sciences. Detailed subject placement " +
    "and classification rules require further comparison.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "5", D, "500",
    "Both cover mathematics and natural sciences. " +
    "Their subdivisions and notation differ.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "6", D, "600",
    "Both cover applied sciences and technology-related " +
    "knowledge. UDC also explicitly includes medicine " +
    "within its broad class description.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "7", D, "700",
    "Both cover arts and recreation-related knowledge. " +
    "The boundaries of entertainment and sport require " +
    "more detailed comparison.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "8", D, "400",
    "UDC combines linguistics and literature in one broad " +
    "class, while Dewey separates language and literature.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "8", D, "800",
    "UDC's literature component overlaps with Dewey's " +
    "literature class. UDC also includes linguistics, " +
    "which is classified separately in Dewey.",
    [SOURCES.udc, SOURCES.dewey]
  );

  addCandidate(
    C, "9", D, "900",
    "Both cover geography and history-related knowledge. " +
    "The internal arrangements are not identical.",
    [SOURCES.udc, SOURCES.dewey]
  );

  /*
  =======================================================
  GROUP 3 — OECD FORD ↔ UDC
  =======================================================
  */

  addCandidate(
    O, "1", C, "5",
    "Natural sciences research overlaps with UDC's " +
    "mathematics and natural sciences class.",
    [SOURCES.oecd, SOURCES.udc]
  );

  addCandidate(
    O, "2", C, "6",
    "Engineering and technology research overlaps with " +
    "UDC's applied sciences and technology class.",
    [SOURCES.oecd, SOURCES.udc]
  );

  addCandidate(
    O, "3", C, "6",
    "Medical and health sciences research overlaps with " +
    "the medicine component of UDC class 6.",
    [SOURCES.oecd, SOURCES.udc]
  );

  addCandidate(
    O, "4", C, "6",
    "Agricultural and veterinary research overlaps with " +
    "parts of UDC applied sciences. Detailed placement " +
    "must be checked.",
    [SOURCES.oecd, SOURCES.udc]
  );

  addCandidate(
    O, "5", C, "3",
    "Social sciences research overlaps with UDC social " +
    "sciences. Both classifications have different purposes.",
    [SOURCES.oecd, SOURCES.udc]
  );

  addCandidate(
    O, "6", C, "7",
    "Arts research overlaps with UDC arts and recreation. " +
    "The humanities component is broader than this match.",
    [SOURCES.oecd, SOURCES.udc]
  );

  addCandidate(
    O, "6", C, "8",
    "Humanities research overlaps with UDC linguistics " +
    "and literature. This is only one part of humanities.",
    [SOURCES.oecd, SOURCES.udc]
  );

  /*
  =======================================================
  GROUP 4 — OECD FORD ↔ DEWEY
  =======================================================
  */

  addCandidate(
    O, "1", D, "500",
    "Natural sciences research overlaps with Dewey science.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  addCandidate(
    O, "2", D, "600",
    "Engineering and technology research overlaps with " +
    "Dewey technology and applied sciences.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  addCandidate(
    O, "3", D, "600",
    "Medical and health sciences research overlaps with " +
    "Dewey's applied sciences and technology class, " +
    "which includes medicine.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  addCandidate(
    O, "4", D, "600",
    "Agricultural and veterinary research overlaps with " +
    "parts of Dewey technology and applied sciences.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  addCandidate(
    O, "5", D, "300",
    "Social sciences research overlaps with Dewey social sciences.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  addCandidate(
    O, "6", D, "700",
    "Arts research overlaps with Dewey arts and recreation.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  addCandidate(
    O, "6", D, "800",
    "Humanities research overlaps with Dewey literature, " +
    "but this does not cover all humanities disciplines.",
    [SOURCES.oecd, SOURCES.dewey]
  );

  /*
  =======================================================
  GROUP 5 — UNESCO ISCED-F ↔ UDC
  =======================================================
  */

  addCandidate(
    U, "01", C, "3",
    "Education as a field of study overlaps with UDC " +
    "social sciences, including education-related areas.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "02", C, "1",
    "Arts and humanities overlap with UDC philosophy " +
    "and psychology in some humanities-related areas.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "02", C, "2",
    "Arts and humanities include religious studies, " +
    "which overlap with UDC religion and theology.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "02", C, "7",
    "The arts component of UNESCO's broad field overlaps " +
    "with UDC arts, entertainment and sport.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "02", C, "8",
    "Humanities include language and literature-related " +
    "areas that overlap with UDC class 8.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "02", C, "9",
    "History and archaeology-related humanities overlap " +
    "with parts of UDC geography and history.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "03", C, "3",
    "Social sciences overlap with UDC social sciences. " +
    "Journalism and information also require separate " +
    "subfield comparisons.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "04", C, "3",
    "Business, administration and law overlap with " +
    "UDC social sciences.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "05", C, "5",
    "Natural sciences, mathematics and statistics overlap " +
    "with UDC mathematics and natural sciences.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "06", C, "0",
    "Information and communication technologies overlap " +
    "with UDC computer science and information science.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "06", C, "6",
    "ICT also overlaps with applied technology in UDC, " +
    "depending on the specific subject.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "07", C, "6",
    "Engineering, manufacturing and construction overlap " +
    "with UDC applied sciences and technology.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "08", C, "6",
    "Agriculture, forestry, fisheries and veterinary " +
    "overlap with applied sciences in UDC.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  addCandidate(
    U, "09", C, "6",
    "Health-related education overlaps with medicine in UDC. " +
    "Welfare requires separate comparison.",
    [SOURCES.unescoDescriptions, SOURCES.udc]
  );

  /*
  =======================================================
  GROUP 6 — UNESCO ISCED-F ↔ DEWEY
  =======================================================
  */

  addCandidate(
    U, "01", D, "300",
    "Education is included within parts of Dewey's " +
    "social sciences classification.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "02", D, "100",
    "Some humanities subjects overlap with Dewey philosophy " +
    "and psychology.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "02", D, "200",
    "Religious studies within humanities overlap with " +
    "Dewey religion.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "02", D, "700",
    "Arts within UNESCO's broad field overlap with Dewey " +
    "arts and recreation.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "02", D, "800",
    "Literature-related humanities overlap with Dewey literature.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "02", D, "900",
    "History and archaeology-related humanities overlap " +
    "with parts of Dewey history and geography.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "03", D, "300",
    "Social sciences overlap with Dewey social sciences. " +
    "Journalism and information also connect to parts " +
    "of Dewey class 000.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "04", D, "300",
    "Business, administration and law overlap with " +
    "Dewey social sciences.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "05", D, "500",
    "Natural sciences, mathematics and statistics overlap " +
    "with Dewey science.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "06", D, "000",
    "ICT overlaps with Dewey computer science and " +
    "information-related subjects.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "06", D, "600",
    "ICT also overlaps with some applied technology subjects.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "07", D, "600",
    "Engineering, manufacturing and construction overlap " +
    "with Dewey technology.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "08", D, "600",
    "Agriculture, forestry, fisheries and veterinary " +
    "overlap with parts of Dewey applied sciences.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  addCandidate(
    U, "09", D, "600",
    "Health-related education overlaps with medicine " +
    "and related subjects in Dewey.",
    [SOURCES.unescoDescriptions, SOURCES.dewey]
  );

  /*
  =======================================================
  REGISTER CANDIDATES
  =======================================================
  */

  let registered = 0;
  const errors = [];

  for (const candidate of candidates) {
    try {
      comparisonAPI.addMapping(candidate);
      registered++;
    } catch (error) {
      errors.push({
        candidate,
        error: error.message
      });
    }
  }

  /*
  -------------------------------------------------------
  PUBLIC DATASET INFORMATION
  -------------------------------------------------------
  */

  window.PELDRA_CLASSIFICATION_COMPARISON_DATA =
    Object.freeze({
      version: "1.0.0",

      status: "initial-proposed-comparison-dataset",

      totalCandidates: candidates.length,

      registeredCandidates: registered,

      failedRegistrations: errors.length,

      relationshipType: "related-to",

      reviewStatus: "proposed",

      sources: SOURCES,

      note:
        "These are broad-level comparison candidates, " +
        "not verified equivalences or an exhaustive " +
        "crosswalk of detailed classification schedules.",

      errors: errors.map(item => ({
        sourceClassificationId:
          item.candidate.sourceClassificationId,
        targetClassificationId:
          item.candidate.targetClassificationId,
        error: item.error
      }))
    });

  if (errors.length > 0) {
    console.error(
      "Some comparison candidates could not be registered:",
      errors
    );
  }

  console.info(
    "PELDRA comparison candidates registered:",
    registered
  );

})();
