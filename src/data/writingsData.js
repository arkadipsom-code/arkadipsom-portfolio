export const writings = [
  {
    slug: "industrial-audit-ultratech-dankuni",
    title: "Quality in Practice: UltraTech Dankuni Audit",
    description:
      "A field study on BIS compliance, laboratory automation, quality control testing, and industry awareness at UltraTech Cement Dankuni Unit.",
    date: "March 2026",
    readTime: "8 min read",
    tags: ["Industrial Audit", "Civil Engineering", "Quality Control"],
    content: [
      {
        type: "paragraph",
        text: "Stepping onto an active plant floor changes how you look at engineering specifications. Textbooks teach safety margins and equations. The shop floor shows you how things work in practice.",
      },
      {
        type: "paragraph",
        text: "On March 17, 2026, alongside Sanway De and Swarnavo Manna, under the mentorship of Prof. Dr. Anuj Kishore Budhkar at IIEST Shibpur, we visited UltraTech Cement Dankuni Unit. Supported by the Bureau of Indian Standards (BIS), our study looked into how IS 269 for OPC and IS 1489 for PPC are implemented on the ground.",
      },
      {
        type: "image",
        url: "/images/dankuni-team.jpeg",
        caption:
          "Our team with Unit Head Mr. Saurabh Bajpai and Production & Quality Control Head Mr. Manoj Singh.",
      },
      {
        type: "heading",
        text: "Why a Standalone Grinding Plant in West Bengal?",
      },
      {
        type: "paragraph",
        text: "West Bengal does not have limestone deposits. Because of this, setting up a full clinker kiln isn't feasible here. Dankuni operates strictly as a standalone grinding unit.",
      },
      {
        type: "paragraph",
        text: "Raw clinker arrives by train from Raavan in Chhattisgarh. Slag comes from steel belts like Tata and ECL, while fly ash is sourced from thermal power stations at Asansol and Bakreswar. Materials are stored in silos, including a 30,000-ton clinker silo and 5,000-ton airflow silos built to prevent clumping.",
      },
      {
        type: "heading",
        text: "Raw Material Precision & Code Realities",
      },
      {
        type: "paragraph",
        text: "We spoke with Unit Head Mr. Saurabh Bajpai, Quality Head Mr. Sanjib Bhowmik, and Production Head Mr. Manoj Singh about managing raw material variation.",
      },
      {
        type: "paragraph",
        text: "The IS code caps fly ash addition at 35%. However, plant experience shows that slight increases up to 37% hold up strength well when mixing is strictly controlled. Additionally, while BIS requires a 33 MPa minimum strength, Dankuni regularly achieves up to 52 MPa.",
      },
      {
        type: "heading",
        text: "Laboratory Infrastructure & Equipment",
      },
      {
        type: "paragraph",
        text: "The quality control and physical testing labs ensure material consistency at every stage.",
      },
      {
        type: "heading",
        text: "Electronic Tensile Tester",
      },
      {
        type: "paragraph",
        text: "Moisture ruins cement quickly. The lab uses an Electronic Tensile Tester to pull woven HDPE sacks apart, checking seam and fabric strength so bags don't burst during transport.",
      },
      {
        type: "image",
        url: "/images/tensile-tester.jpeg",
        caption:
          "Electronic Tensile Tester used for verifying cement sack seam strength.",
      },
      {
        type: "heading",
        text: "Oxygen Bomb Calorimeter",
      },
      {
        type: "paragraph",
        text: "Technicians measure the Gross Calorific Value of incoming coal and pet coke with a Parr Bomb Calorimeter. Stable fuel energy ensures clinker stays properly burnt.",
      },
      {
        type: "image",
        url: "/images/calorimeter.jpeg",
        caption:
          "Parr Oxygen Bomb Calorimeter for evaluating solid fuel energy potential.",
      },
      {
        type: "heading",
        text: "WDXRF Spectrometer & OXSAS Software",
      },
      {
        type: "paragraph",
        text: "For fast chemical checks, a WDXRF Spectrometer scans pulverized sample pellets. Paired with OXSAS software, it measures major oxides within minutes.",
      },
      {
        type: "image",
        url: "/images/wdxrf.jpeg",
        caption:
          "WDXRF Spectrometer pellet analysis and real-time OXSAS oxide readouts.",
      },
      {
        type: "image",
        url: "/images/cup-mill.jpeg",
        caption:
          "Vibratory Cup Mill used for pulverizing raw materials below 75 microns.",
      },
      {
        type: "heading",
        text: "Physical Strength & Environmental Control",
      },
      {
        type: "paragraph",
        text: "Mortar cubes rest in a humidity cabinet at 27°C and 90% humidity for their first 24 hours. They are then cured under water before crushing in an Automatic Compression Testing Machine.",
      },
      {
        type: "image",
        url: "/images/humidity-cabinet.jpeg",
        caption:
          "Environmental Humidity Cabinet maintaining precise thermodynamic curing conditions.",
      },
      {
        type: "image",
        url: "/images/curing-tank.jpeg",
        caption:
          "Submerged curing tank holding mortar cubes and drying shrinkage prisms.",
      },
      {
        type: "image",
        url: "/images/actm.jpeg",
        caption:
          "Automatic Compression Testing Machine evaluating mortar cube compressive strength.",
      },
      {
        type: "heading",
        text: "Automation & Dispatch Logistics",
      },
      {
        type: "paragraph",
        text: "Plant automation is managed from the Central Control Room using a Distributed Control System. Operators adjust mill feed rates live from screen dashboards.",
      },
      {
        type: "paragraph",
        text: "Alongside standard 50 kg bags, the facility uses multi-axle pneumatic bulkers. These sealed steel tankers pump dry cement directly into Ready-Mix Concrete silos.",
      },
      {
        type: "image",
        url: "/images/ccr-room.jpeg",
        caption:
          "Central Control Room (CCR) monitoring DCS mill telemetry in real time.",
      },
      {
        type: "image",
        url: "/images/cement-bulker.jpeg",
        caption:
          "Pneumatic Bulk Carrier used for sealed bagless cement delivery.",
      },
      {
        type: "heading",
        text: "Student Awareness & Field Realities",
      },
      {
        type: "paragraph",
        text: "As part of our study, we surveyed civil engineering students to gauge how well coursework matches real industrial practice. Most students noted a clear gap: classes cover code numbers and target limits, but rarely explain the operational logic behind them.",
      },
      {
        type: "heading",
        text: "Key Takeaways",
      },
      {
        type: "paragraph",
        text: "Our visit to Dankuni showed that industrial quality control relies on constant monitoring. Building codes work best when academic learning and real-world plant operations stay connected.",
      },
    ],
  },
  {
    slug: "vybk-stadium-concert-traffic-study",
    title:
      "A Morning Phone Call, Four Hours to Build and 16 Hours of Salt Lake Stadium Traffic",
    description:
      "How I built a 3-ring live traffic logger with the TomTom API in four hours for the Diljit Dosanjh concert at Salt Lake Stadium, what broke in the data and what the numbers showed.",
    date: "December 2026",
    readTime: "10 min read",
    tags: ["Traffic Engineering", "Data Collection", "TomTom API", "Kolkata"],
    content: [
      {
        type: "paragraph",
        text: "My professor called me on the morning of December 19, 2026. He asked me to measure live traffic around Salt Lake Stadium for the Diljit Dosanjh concert happening later the same day. Police restrictions were set to begin at 3:00 PM. I had four hours to read the traffic advisories, pick the right roads, fix my Python logger and start recording a clean baseline before crowds reached Kolkata.",
      },
      {
        type: "paragraph",
        text: "You plan clean experiments in classrooms. Real city events give you zero setup time. I wanted one clear dataset from the first baseline hour at 11:28 AM until the final cab cleared at 3:28 AM the next morning.",
      },
      {
        type: "heading",
        text: "Reading the Police Advisories First",
      },
      {
        type: "paragraph",
        text: "Before touching a single line of code, I mapped the concert schedule and the Kolkata Police and Bidhannagar Police orders for December 19. Gates at Vivekananda Yuba Bharati Krirangan opened at 3:00 PM. The main act was scheduled around 7:30 PM. Return dispersal ran from 10:00 PM to 11:35 PM, backed by extra late-night Metro trains on the Green and Blue lines.",
      },
      {
        type: "paragraph",
        text: "Police imposed traffic rules from 3:00 PM to 11:00 PM. Officers discouraged private cars and enforced towing in no-parking zones near the venue. Airport-bound vehicles had to take Chingrighata Flyover. City-bound vehicles from HUDCO Crossing shifted onto CIT Road, Kankurgachi and Maniktala Main Road. Traffic heading toward EM Bypass was told to skip Narkeldanga Main Road and use Phoolbagan CIT Road and Beliaghata Main Road instead.",
      },
      {
        type: "heading",
        text: "Why Police Closures Are Part of the Experiment",
      },
      {
        type: "paragraph",
        text: "My first worry was obvious. If police close the main roads around the stadium, how do you collect real congestion data? The answer is simple. You treat the road closures as the experiment itself. When police block one street, cars do not vanish. Drivers move onto alternate roads and create spillover jams elsewhere.",
      },
      {
        type: "paragraph",
        text: "To capture both the empty restricted zone and the crowded spillover routes inside a 5 km radius, I built a 3-ring corridor setup across 10 nodes:",
      },
      {
        type: "paragraph",
        text: "Ring 1 covered the 0 to 1 km stadium perimeter. Node 0 sat on VYBK Stadium EM Bypass frontage. Node 1 sat at Salt Lake Stadium Metro near Kadapara.",
      },
      {
        type: "paragraph",
        text: "Ring 2 covered the 1 to 3.5 km police diversion belt. Node 2 tracked Chingrighata Flyover. Node 3 tracked Narkeldanga Main Road, the avoid zone. Node 4 tracked Phoolbagan CIT Road. Node 5 tracked Beliaghata Main Road.",
      },
      {
        type: "paragraph",
        text: "Ring 3 covered the 3.5 to 5 km outer funnel. Node 6 tracked Ultadanga HUDCO Crossing. Node 7 tracked Kankurgachi CIT Road. Node 8 tracked Maniktala Main Road. Node 9 tracked Salt Lake Sector V College More.",
      },
      {
        type: "heading",
        text: "Adapting the TomTom Logger Under Time Pressure",
      },
      {
        type: "paragraph",
        text: "I already had a working Python logger built earlier for Central Kolkata traffic using the TomTom Traffic Flow API. That older script polled 8 nodes every 15 minutes over five days.",
      },
      {
        type: "paragraph",
        text: "A 15-minute gap fails during a concert exit. When tens of thousands of fans walk out at 10:00 PM, a 90-minute exit window gives you only six snapshots. You miss the exact minute the jam peaks. I switched the polling interval to 5 minutes across 16 hours. Ten nodes every five minutes meant 1,920 total API calls. My existing TomTom Evaluation key allows 2,500 calls per day, so I did not need a new key. I paused my Central Kolkata script to keep the quota safe.",
      },
      {
        type: "paragraph",
        text: "I also weighed CSV against JSONL for saving the output. CSV opens fast in Excel, but TomTom returns a variable list of latitude and longitude points for every road segment. Saving to JSONL kept every coordinate intact and protected the file with fsync after each cycle. A sudden power cut would drop at most one trailing line instead of shifting every CSV column.",
      },
      {
        type: "paragraph",
        text: "I added automated event phase tags right inside the logger so every row knew its exact window: pre_peak_baseline before 2:30 PM, restriction_ramp_up from 2:30 to 3:00 PM, arrival_ingress_surge from 3:00 to 7:30 PM, concert_in_progress from 7:30 to 10:00 PM, egress_dispersal_spike from 10:00 to 11:35 PM and post_event_recovery after 11:35 PM.",
      },
      {
        type: "paragraph",
        text: "The script went live at 11:28 AM. Over the next 16 hours, the logger completed 192 cycles with a 100 percent success rate. All 1,920 node readings came back valid with zero dropped cycles.",
      },
      {
        type: "image",
        url: "/images/vybk_concert_summary_poster.png",
        caption:
          "Executive traffic impact brief summarizing KPIs, mean Congestion Index by ring and peak corridor bottlenecks.",
      },
      {
        type: "heading",
        text: "What the Numbers Actually Showed",
      },
      {
        type: "paragraph",
        text: "I measured traffic using a Congestion Index from 0 for free flow to 1 for standstill. When I flattened the JSONL file into CSV and plotted all three rings, the concert split the night into two completely different traffic shapes.",
      },
      {
        type: "paragraph",
        text: "During the arrival surge from 3:00 PM to 7:30 PM, all three rings climbed together. Ring 1 jumped from a 0.148 baseline to 0.512. Ring 2 rose from 0.106 to 0.279. Ring 3 rose from 0.065 to 0.236. Every outer corridor and diversion route reached its worst slowdown during this incoming wave, between 6:08 PM and 7:43 PM.",
      },
      {
        type: "paragraph",
        text: "Once fans passed the security gates between 7:30 PM and 10:00 PM, pressure eased across every ring. Ring 1 dropped from 0.512 down to 0.338. At 7:33 PM, TomTom flipped its live road closure flag on Phoolbagan CIT Road. Those closure flags stayed active until 3:23 AM, recording 95 total closure readings.",
      },
      {
        type: "paragraph",
        text: "Then came the surprise at 10:00 PM. During the egress window from 10:00 PM to 11:35 PM, the network split apart. Ring 2 fell to 0.035 and Ring 3 fell to 0.049, close to empty midnight roads. At the exact same time, Ring 1 spiked to its highest average of the entire study at 0.534.",
      },
      {
        type: "image",
        url: "/images/vybk_traffic_report.png",
        caption:
          "Time-series Congestion Index across all three rings showing the arrival climb and the sharp Ring 1 egress spike after 10:00 PM.",
      },
      {
        type: "heading",
        text: "Worst Speed Drops by Corridor",
      },
      {
        type: "paragraph",
        text: "Salt Lake Stadium Metro at Kadapara recorded the worst reading of the entire night. Speed dropped to 5.0 km/h with a 0.792 Congestion Index at 10:28 PM. VYBK Stadium EM Bypass frontage hit 8.0 km/h and 0.742 CI ten minutes earlier at 10:18 PM. Crowds heading toward late-night Metro trains and cab pickup points trapped congestion right against the stadium gates.",
      },
      {
        type: "paragraph",
        text: "Outside Ring 1, every single corridor hit its peak during arrival rather than exit. Maniktala Main Road and Narkeldanga Main Road dropped to 10.0 km/h at 6:53 PM. Salt Lake Sector V College More fell to 9.0 km/h at 7:28 PM. Phoolbagan CIT Road fell to 9.0 km/h at 7:43 PM. Beliaghata Main Road hit 12.0 km/h at 7:23 PM. Ultadanga HUDCO Crossing dipped to 23.0 km/h at 6:28 PM while Chingrighata Flyover and Kankurgachi CIT Road dropped to 15.0 km/h at 6:08 PM.",
      },
      {
        type: "heading",
        text: "Where Our Setup Failed",
      },
      {
        type: "paragraph",
        text: "Building a logger in four hours leaves small flaws behind. When I audited the output CSV, I spotted two duplicate pairs in the speed tables.",
      },
      {
        type: "paragraph",
        text: "Maniktala Main Road and Narkeldanga Main Road returned identical speeds and identical peak timestamps at every cycle. Chingrighata Flyover and Kankurgachi CIT Road did the same thing. At TomTom Flow Segment zoom level 10, nearby latitude and longitude points snap to the same macro road segment. Instead of 10 distinct roads, we captured 8 unique road segments.",
      },
      {
        type: "paragraph",
        text: "Next time, switching to a tighter zoom level or spacing query points farther apart fixes this snapping issue before logging begins. Checking the first two cycles live right after launch catches duplicate responses within ten minutes.",
      },
      {
        type: "heading",
        text: "What You Take From This Run",
      },
      {
        type: "paragraph",
        text: "You do not need a separate control weekend to start learning from a live event. Starting the logger three and a half hours before police curbs gave us a workable same-day baseline from 11:28 AM to 2:30 PM. Running the exact same script on a normal Saturday gives the final delta across every ring.",
      },
      {
        type: "paragraph",
        text: "The bigger lesson sits right inside the charts. Police diversions spread arrival traffic across the 5 km network and kept outer corridors moving. Post-concert exit behaves like a tight perimeter jam around Metro exits and pickup lanes. Good field data captures what moved, what froze and where your own tools hit their limits.",
      },
    ],
  },
];
