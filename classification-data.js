/*
=========================================================
 PELDRA UNIVERSAL KNOWLEDGE MASTER CATALOG
 INTERNATIONAL CLASSIFICATION DATA
 Version: 1.0.1

 Initial sources:
 - UNESCO ISCED-F 2013
 - OECD FORD / Frascati Manual 2015
 - Universal Decimal Classification
 - Dewey Decimal Classification

 IMPORTANT:
 This is an initial top-level dataset.
 It is NOT the final Core Subject inventory.
=========================================================
*/

(function () {
  "use strict";

  if (window.PELDRA_CLASSIFICATION_DATA) {
    console.warn(
      "PELDRA classification data is already registered."
    );
    return;
  }

  const api = window.PELDRA_CLASSIFICATION;

  if (!api) {
    throw new Error(
      "Load classification-frameworks.js before this file."
    );
  }

  const datasets = [

    // ================================================
    // 1. UNESCO ISCED-F 2013
    // ================================================

    {
      framework: {
        id: "unesco-isced-f",
        name: "International Standard Classification of Education: Fields of Education and Training",
        abbreviation: "ISCED-F",
        organization: "UNESCO Institute for Statistics",
        purpose:
          "Classifies education and training programmes and qualifications by field.",
        officialWebsite:
          "https://www.uis.unesco.org/en/methods-and-tools/isced",
        version:
          "ISCED-F 2013; comprehensive revision underway, with adoption targeted for 2029.",
        geographicScope: "International",
        classificationType: "Education and training classification",
        sourceReferences: [
          "https://www.uis.unesco.org/en/methods-and-tools/isced",
          "https://unstats.un.org/unsd/classifications/Family/Detail/1046",
          "https://unesdoc.unesco.org/ark:/48223/pf0000235049"
        ],
        coverageNotes:
          "Three-level classification: 11 broad fields, 29 narrow fields and approximately 80 detailed fields. The 2013 classification is being comprehensively revised."
      },

      classifications: [
        ["00", "Generic programmes and qualifications"],
        ["01", "Education"],
        ["02", "Arts and humanities"],
        ["03", "Social sciences, journalism and information"],
        ["04", "Business, administration and law"],
        ["05", "Natural sciences, mathematics and statistics"],
        ["06", "Information and Communication Technologies"],
        ["07", "Engineering, manufacturing and construction"],
        ["08", "Agriculture, forestry, fisheries and veterinary"],
        ["09", "Health and welfare"],
        ["10", "Services"]
      ],

      source:
        "https://www.uis.unesco.org/en/methods-and-tools/isced"
    },

    // ================================================
    // 2. OECD FIELDS OF RESEARCH AND DEVELOPMENT
    // ================================================

    {
      framework: {
        id: "oecd-ford",
        name: "Fields of Research and Development",
        abbreviation: "FORD",
        organization: "Organisation for Economic Co-operation and Development",
        purpose:
          "Classifies research and development by the subject matter of research.",
        officialWebsite:
          "https://www.oecd.org/en/publications/frascati-manual-2015_g1g57dcb-en.html",
        version: "Frascati Manual 2015",
        geographicScope: "International",
        classificationType: "Research and development classification",
        sourceReferences: [
          "https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/10/frascati-manual-2015_g1g57dcb/9789264239012-en.pdf",
          "https://unstats.un.org/unsd/classifications/Family/Detail/1039"
        ],
        coverageNotes:
          "Six broad research fields and 42 second-level subfields. Used for reporting research and development."
      },

      classifications: [
        ["1", "Natural sciences"],
        ["2", "Engineering and technology"],
        ["3", "Medical and health sciences"],
        ["4", "Agricultural and veterinary sciences"],
        ["5", "Social sciences"],
        ["6", "Humanities and the arts"]
      ],

      source:
        "https://www.oecd.org/content/dam/oecd/en/publications/reports/2015/10/frascati-manual-2015_g1g57dcb/9789264239012-en.pdf"
    },

    // ================================================
    // 3. UNIVERSAL DECIMAL CLASSIFICATION
    // ================================================

    {
      framework: {
        id: "universal-decimal-classification",
        name: "Universal Decimal Classification",
        abbreviation: "UDC",
        organization: "UDC Consortium",
        purpose:
          "Organizes recorded knowledge using a hierarchical and faceted classification system.",
        officialWebsite:
          "https://udcc.org/",
        version:
          "Latest release must be checked against the UDC Master Reference File. The official fact sheet lists MRF12 and a planned MRF13 release in 2026.",
        geographicScope: "International",
        classificationType: "Bibliographic and knowledge organization classification",
        sourceReferences: [
          "https://udcc.org/index.php/site/page?view=about_structure",
          "https://udcc.org/index.php/site/page?view=factsheet",
          "https://udcc.org/index.php/site/page?view=mrf"
        ],
        coverageNotes:
          "Ten main classes, with Class 4 currently vacant in the published structure. Includes common and special auxiliary tables and compound subject expressions."
      },

      classifications: [
        ["0", "Science and knowledge. Organization. Computer science. Information science."],
        ["1", "Philosophy. Psychology."],
        ["2", "Religion. Theology."],
        ["3", "Social sciences."],
        ["4", "Vacant class — reserved."],
        ["5", "Mathematics. Natural sciences."],
        ["6", "Applied sciences. Medicine. Technology."],
        ["7", "The arts. Entertainment. Sport."],
        ["8", "Linguistics. Literature."],
        ["9", "Geography. History."]
      ],

      source:
        "https://udcc.org/index.php/site/page?view=about_structure"
    },

    // ================================================
    // 4. DEWEY DECIMAL CLASSIFICATION
    // ================================================

    {
      framework: {
        id: "dewey-decimal-classification",
        name: "Dewey Decimal Classification",
        abbreviation: "DDC",
        organization: "OCLC",
        purpose:
          "Organizes recorded knowledge and library collections by discipline.",
        officialWebsite:
          "https://www.oclc.org/en/dewey.html",
        version:
          "Continuously maintained classification; consult current official schedules for detailed entries.",
        geographicScope: "International",
        classificationType: "Library and knowledge organization classification",
        sourceReferences: [
          "https://www.oclc.org/content/dam/oclc/dewey/versions/print/intro.pdf",
          "https://help.oclc.org/Metadata_Services/WebDewey/WebDewey_user_guide/DDC_appendix/Use_DDC_main_classes"
        ],
        coverageNotes:
          "Ten main classes, 100 divisions and 1,000 sections in its top three summarized levels. The full schedules are more detailed."
      },

      classifications: [
        ["000", "Computer science, information and general works"],
        ["100", "Philosophy and psychology"],
        ["200", "Religion"],
        ["300", "Social sciences"],
        ["400", "Language"],
        ["500", "Science"],
        ["600", "Technology"],
        ["700", "Arts and recreation"],
        ["800", "Literature"],
        ["900", "History and geography"]
      ],

      source:
        "https://www.oclc.org/content/dam/oclc/dewey/versions/print/intro.pdf"
    }

  ];

  // ================================================
  // REGISTER DATA
  // ================================================

  let registeredFrameworks = 0;
  let registeredClassifications = 0;

  for (const dataset of datasets) {
    const framework = api.addFramework(dataset.framework);

    registeredFrameworks++;

    for (const item of dataset.classifications) {
      api.addClassification(framework.id, {
        id: framework.id + "-" + item[0],
        code: item[0],
        name: item[1],
        level: "Broad / main class",
        sourceReference: dataset.source
      });

      registeredClassifications++;
    }

    api.updateFrameworkStatus(
      framework.id,
      "under-review"
    );
  }

  // ================================================
  // PUBLIC DATASET INFORMATION
  // ================================================

  window.PELDRA_CLASSIFICATION_DATA = Object.freeze({
    version: "1.0.1",
    registeredFrameworks,
    registeredClassifications,
    status: "initial-top-level-data",
    note:
      "Detailed schedules, mappings and Core Subject coverage audits are still required."
  });

})();