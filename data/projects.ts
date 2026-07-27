export type ProjectStat = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  year: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  tools: string[];
  stats: ProjectStat[];
  challenge: string;
  approach: string[];
  outcomes: string[];
  reflection: string;
  externalLinks?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "zaanstad-green-infrastructure",
    title: "Green Infrastructure for Healthier Neighbourhoods",
    shortTitle: "Zaanstad Green Infrastructure",
    eyebrow: "Featured case study · Urban sustainability",
    year: "2026",
    summary:
      "A mixed-method strategy for improving the quality, accessibility, and connectivity of urban green infrastructure around the HOV ZaanIJ corridor.",
    overview:
      "This Metropolitan Solutions project examined how green infrastructure could improve health outcomes in three Zaanstad neighbourhoods while using the planned HOV ZaanIJ corridor as a spatial catalyst. The work connected city-scale vulnerability mapping with site assessment, resident perspectives, expert knowledge, and network-based corridor design.",
    image: "/project-zaanstad.svg",
    imageAlt: "Abstract map showing green corridors, neighbourhood blocks, and planting points",
    tools: ["Python", "GeoPandas", "QGIS", "OSMnx", "MCA", "Survey research", "Expert interviews"],
    stats: [
      { value: "970", label: "suggested trees in the selected 300 m scenario" },
      { value: "6,115", label: "residential entrances connected to the analysis" },
      { value: "10", label: "priority locations assessed at site scale" },
    ],
    challenge:
      "The municipality needed an approach that went beyond mapping the amount of greenery. The strategy had to address spatial inequality, health vulnerability, the quality of existing green spaces, and the fragmented structure of the urban green network.",
    approach: [
      "Combined spatial indicators through a GIS-based multi-criteria analysis to identify vulnerable areas and priority locations.",
      "Assessed the quality of priority green spaces using health-oriented criteria informed by RECITAL and WHO guidance.",
      "Integrated resident survey findings and expert interviews to connect spatial patterns with lived experience and implementation constraints.",
      "Designed main and branch green corridors on a combined walking and cycling network, testing 50 m, 100 m, and 300 m access scenarios.",
    ],
    outcomes: [
      "A clear decision-support structure linking neighbourhood vulnerability, site quality, and green-network connectivity.",
      "A selected 300 m corridor scenario requiring 970 planting candidates to form a more continuous network.",
      "Practical recommendations for long-term municipal planning, coordinated planting, resident engagement, and future technical validation.",
    ],
    reflection:
      "The project demonstrated the value of combining quantitative spatial analysis with qualitative evidence. It also clarified the limits of strategic GIS work: underground infrastructure, detailed planting feasibility, biodiversity indicators, and implementation phasing require further technical study.",
  },
  {
    slug: "structural-greenhouse-design",
    title: "Lightweight Greenhouse Structural Design",
    shortTitle: "Structural Greenhouse",
    eyebrow: "Engineering case study · Structural analysis",
    year: "2026",
    summary:
      "A SAP2000-based assessment of a lightweight greenhouse frame under snow, wind, roof, and soil-related design conditions.",
    overview:
      "This study tested the structural behaviour of a compact greenhouse concept intended for a riverside site in Rotterdam. The model combined timber framing, polycarbonate roofing, cable elements, foundation shells, and soil springs to identify the governing structural weaknesses and refine the design direction.",
    image: "/project-greenhouse.svg",
    imageAlt: "Abstract structural greenhouse frame on an engineering grid",
    tools: ["SAP2000", "Structural modelling", "Load analysis", "Timber design", "Technical interpretation"],
    stats: [
      { value: "11.3 mm", label: "maximum vertical displacement in the analysed model" },
      { value: "43.7 kN·m", label: "representative peak beam bending moment" },
      { value: "3.0 m", label: "main structural span" },
    ],
    challenge:
      "The initial concept used slender timber members and small cable elements. The task was to determine whether the load path was credible and identify which members or connections controlled the design.",
    approach: [
      "Modelled frame, shell, cable, and spring elements to represent the superstructure, foundation, and approximate ground response.",
      "Applied roof live load, snow load, and wind loading and reviewed displacements, frame forces, shell stresses, and cable actions.",
      "Compared structural demand across beams, columns, and cables to distinguish local issues from overall system behaviour.",
      "Translated numerical output into design interventions rather than treating software results as a final design decision.",
    ],
    outcomes: [
      "Identified shear and bending demand in the primary beams as critical design concerns.",
      "Recognized that the initial columns were undersized and that the cable system contributed little to vertical stability.",
      "Recommended deeper beams, improved bracing or pre-tensioning, revised connection assumptions, and additional support or tie elements.",
    ],
    reflection:
      "The exercise reinforced that structural software is most useful when paired with a clear understanding of load paths, boundary conditions, and modelling uncertainty. The next stage would require code-based member checks, connection design, and geotechnical verification.",
  },
  {
    slug: "geospatial-decision-support",
    title: "Geospatial Decision-Support Workflow",
    shortTitle: "Urban GIS Workflow",
    eyebrow: "Methods case study · Spatial data",
    year: "2026",
    summary:
      "A reusable workflow for transforming fragmented urban datasets into transparent, map-based planning evidence.",
    overview:
      "Urban projects often begin with datasets that differ in coordinate systems, geometry, scale, ownership, and quality. This case study presents a structured workflow for cleaning, integrating, analysing, and communicating those datasets in a form that supports interdisciplinary decision-making.",
    image: "/project-data.svg",
    imageAlt: "Abstract spatial-analysis graphic with hexagons, networks, and data layers",
    tools: ["Python", "GeoPandas", "Pandas", "Folium", "NetworkX", "QGIS", "Data visualization"],
    stats: [
      { value: "4", label: "core stages: prepare, analyse, validate, communicate" },
      { value: "1", label: "reproducible workflow from source data to map output" },
      { value: "100%", label: "focus on traceable assumptions and editable parameters" },
    ],
    challenge:
      "Planning teams need results that are technically defensible but also understandable to non-specialists. Black-box analysis, inconsistent data preparation, and unclear thresholds can weaken confidence in spatial recommendations.",
    approach: [
      "Standardized coordinate reference systems, geometry validity, attribute names, and data types before analysis.",
      "Separated fixed source data from editable analytical parameters such as distance thresholds, weights, and classifications.",
      "Built intermediate validation outputs so unusual results could be inspected before final mapping.",
      "Designed final visualizations around the decision being supported, with controlled legends and explicit assumptions.",
    ],
    outcomes: [
      "A modular structure that can be reused for accessibility, vulnerability, corridor, and site-prioritization studies.",
      "Clearer communication between spatial analysts, designers, engineers, and public-sector stakeholders.",
      "A stronger audit trail connecting source data and assumptions to final recommendations.",
    ],
    reflection:
      "The strongest spatial workflows are not necessarily the most complex. Their value comes from reproducibility, parameter transparency, validation, and a visual language aligned with the planning question.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
