/* =====================================================================
 RMU DATA  (edit this file on GitHub: open data.js > pencil icon > Commit)
 ===================================================================== */

// Same for every WTG. Written into every RMU report.
const RMU_FIXED = { material: "RM6", type: "NE IQI", maker: "Schneider Electric" };

// Serial number of every WTG:  <wind farm>: { <WTG number>: "<serial>" }
// New WTG? Add one line.  Replaced unit? Change the serial on its line.
const RMU_WTGS = {
  antia_aa: {
    1: "SF-2013-W15-7-0050",
    2: "SF-2013-W17-2-0191",
    3: "SF-2013-W17-2-0178",
    4: "SF-2013-W17-2-0187",
    5: "SF-2013-W17-2-0180",
    6: "SF-2013-W17-2-0186",
    7: "SF-2013-W17-2-0189",
    8: "SF-2013-W17-2-0190",
    9: "SF-2013-W17-2-0185",
    10: "SF-2013-W17-2-0181",
    11: "SF-2013-W17-2-0176",
    12: "SF-2013-W17-2-0184",
    13: "SF-2013-W17-2-0177",
    14: "SF-2013-W17-2-0194",
    15: "SF-2013-W15-7-0027",
    16: "SF-2013-W17-7-0037",
    17: "SF-2013-W17-7-0035",
    18: "SF-2013-W17-7-0036",
    19: "SF-2013-W17-2-0195",
  },
  antia_ab: {
    1: "SF-2013-W15-7-0011",
    2: "SF-2013-W15-7-0009",
    3: "SF-2013-W15-7-0016",
    4: "SF-2013-W15-7-0013",
    5: "SF-2013-W15-7-0018",
    6: "SF-2013-W15-7-0022",
    7: "SF-2013-W24-5-0002",
    8: "SF-2013-W15-7-0020",
    9: "SF-2013-W15-7-0023",
    10: "SF-2013-W15-7-0014",
    11: "SF-2013-W15-3-0065",
    12: "SF-2013-W15-7-0015",
    13: "SF-2013-W15-7-0025",
    14: "SF-2013-W15-7-0026",
    15: "SF-2013-W15-7-0021",
    16: "SF-2013-W15-7-0010",
    17: "SF-2013-W15-7-0024",
    18: "SF-2013-W15-7-0017",
    19: "SF-2013-W17-2-0193",
    20: "SF-2013-W17-7-0031",
    21: "SF-2013-W15-7-0017",
  },
  antia_b: {
    1: "SF-2013-W17-7-0074",
    2: "SF-2013-W17-7-0018",
    3: "SF-2013-W17-2-0192",
    4: "SF-2013-W17-2-0179",
    5: "SF-2013-W17-2-0183",
    6: "SF-2013-W17-2-0188",
    7: "SF-2013-W17-7-0013",
    8: "SF-2013-W17-7-0025",
    9: "SF-2013-W17-7-0027",
    10: "SF-2013-W17-7-0023",
    11: "SF-2013-W17-7-0028",
    12: "SF-2013-W17-7-0024",
    13: "SF-2013-W17-7-0029",
    14: "SF-2013-W17-7-0033",
    15: "SF-2013-W17-7-0012",
    16: "SF-2013-W17-7-0021",
    17: "SF-2013-W17-7-0032",
    18: "SF-2013-W17-7-0022",
    19: "SF-2013-W17-7-0026",
    20: "SF-2013-W17-7-0030",
    21: "SF-2013-W17-7-0073",
  },
};

// OPTIONAL per-WTG values. They fill in when you choose the WTG and can still be changed in the form.
// Right now the only one is the resistance reference range (R min / R max, in mOhm).
// Example:   antia_aa: { 3: { rmin: 29.24, rmax: 37.96 }, 4: { rmin: 30.1, rmax: 38.5 } },
// WTGs not listed here have no range: the question shows only "(mOhm)" and is never flagged.
const RMU_WTG_EXTRA = {
  antia_aa: {},
  antia_ab: {},
  antia_b: {},
};
