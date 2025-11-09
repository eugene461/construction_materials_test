const quizData = {
    // Test 1: Construction Materials Quiz
    set1: [
        {
            id: 1,
            title: "Construction Materials Quiz - 62 Essential Questions",
            questions: [
                {
                    question: "What is the main role of the architect in a construction project?",
                    options: [
                        "Execute the construction",
                        "Choose the materials and control quality",
                        "Finance the project"
                    ],
                    correct: [1],
                    explanation: "The architect primarily selects materials and ensures quality control."
                },
                {
                    question: "What are the three types of binders mentioned in the document?",
                    options: [
                        "Cement, bitumen, plaster",
                        "Cement, steel, wood",
                        "Cement, glass, plastic"
                    ],
                    correct: [0],
                    explanation: "Cement, bitumen, and plaster are key types of binders used in construction."
                },
                {
                    question: "What is BIM (Building Information Modeling)?",
                    options: [
                        "A type of material",
                        "A method of managing project information using a 3D model",
                        "A construction project"
                    ],
                    correct: [1],
                    explanation: "BIM is a digital representation of the physical and functional characteristics of a facility."
                },
                {
                    question: "What phase follows architectural design in a project?",
                    options: [
                        "Execution",
                        "Planning and budgeting",
                        "Geological analysis"
                    ],
                    correct: [1],
                    explanation: "Planning and budgeting is a critical phase after design."
                },
                {
                    question: "What type of binder is soluble in water?",
                    options: [
                        "Aerial",
                        "Inorganic",
                        "Organic"
                    ],
                    correct: [1],
                    explanation: "Inorganic binders, such as hydraulic cement, are soluble in water."
                },
                {
                    question: "What is the main advantage of steel structures?",
                    options: [
                        "Low cost",
                        "Lightweight and strong",
                        "Ease of installation"
                    ],
                    correct: [1],
                    explanation: "Steel structures are known for their high strength-to-weight ratio."
                },
                {
                    question: "Which materials are classified as mineral origin?",
                    options: [
                        "Wood and straw",
                        "Gravel and sand",
                        "Plastics and metals"
                    ],
                    correct: [1],
                    explanation: "Gravel and sand are natural materials of mineral origin."
                },
                {
                    question: "What process is used to harden cement?",
                    options: [
                        "Drying",
                        "Chemical reaction",
                        "Freezing"
                    ],
                    correct: [1],
                    explanation: "Cement hardens through a chemical reaction called hydration."
                },
                {
                    question: "What type of project requires soil resistance analysis?",
                    options: [
                        "Electrical project",
                        "Hydraulic project",
                        "Structural project"
                    ],
                    correct: [2],
                    explanation: "Soil resistance analysis is crucial for structural projects."
                },
                {
                    question: "What is the main property of polymers?",
                    options: [
                        "Good electrical conductivity",
                        "Lightweight",
                        "Heat resistance"
                    ],
                    correct: [1],
                    explanation: "Polymers are typically lightweight materials."
                },
                {
                    question: "What is the role of a laboratory in a construction project?",
                    options: [
                        "Design plans",
                        "Test material quality",
                        "Execute construction"
                    ],
                    correct: [1],
                    explanation: "Laboratories test the quality of materials used in construction."
                },
                {
                    question: "What type of cement is more resistant to water?",
                    options: [
                        "Aerial cement",
                        "Hydraulic cement",
                        "Refractory cement"
                    ],
                    correct: [1],
                    explanation: "Hydraulic cement is designed to set and harden in wet conditions."
                },
                {
                    question: "What is essential in the planning phase of a project?",
                    options: [
                        "Designing facades",
                        "Estimating costs",
                        "Choosing colors"
                    ],
                    correct: [1],
                    explanation: "Cost estimation is a vital part of project planning."
                },
                {
                    question: "What is the role of the client in a construction project?",
                    options: [
                        "Supervise construction",
                        "Make final decisions",
                        "Provide materials"
                    ],
                    correct: [1],
                    explanation: "The client is responsible for making final decisions regarding the project."
                },
                {
                    question: "What physical property is measured by compressive strength?",
                    options: [
                        "The ability of a material to conduct electricity",
                        "The ability of a material to support loads",
                        "The ability of a material to resist heat"
                    ],
                    correct: [1],
                    explanation: "Compressive strength measures a material's ability to withstand axial loads."
                },
                {
                    question: "What type of material is wood?",
                    options: [
                        "Synthetic",
                        "Mineral",
                        "Organic"
                    ],
                    correct: [2],
                    explanation: "Wood is classified as an organic material."
                },
                {
                    question: "What is the main environmental impact of the construction industry?",
                    options: [
                        "Noise pollution",
                        "CO2 emissions",
                        "Water consumption"
                    ],
                    correct: [1],
                    explanation: "The construction industry significantly contributes to CO2 emissions."
                },
                {
                    question: "In which phase of the project are section plans used?",
                    options: [
                        "Architectural design",
                        "Execution",
                        "Material testing"
                    ],
                    correct: [0],
                    explanation: "Section plans are used during the architectural design phase."
                },
                {
                    question: "What is the effect of humidity on concrete?",
                    options: [
                        "Increases strength",
                        "Decreases durability",
                        "Has no effect"
                    ],
                    correct: [1],
                    explanation: "Humidity can negatively affect the durability of concrete."
                },
                {
                    question: "What is the main disadvantage of cement?",
                    options: [
                        "Low strength",
                        "High environmental impact",
                        "High cost"
                    ],
                    correct: [1],
                    explanation: "Cement production has a high environmental impact due to CO2 emissions."
                },
                {
                    question: "What characteristic of wood gives it a high strength-to-weight ratio?",
                    options: [
                        "Its cellular composition",
                        "Its color",
                        "Its ability to resist moisture"
                    ],
                    correct: [0],
                    explanation: "The cellular structure of wood contributes to its strength-to-weight ratio."
                },
                {
                    question: "What are the two main types of wood mentioned in the document?",
                    options: [
                        "Solid wood and composite wood",
                        "Hardwood and softwood",
                        "Treated wood and raw wood"
                    ],
                    correct: [1],
                    explanation: "Hardwood and softwood are the primary classifications of wood."
                },
                {
                    question: "What physical property of wood varies with the direction of measurement?",
                    options: [
                        "Density",
                        "Anisotropy",
                        "Moisture content"
                    ],
                    correct: [1],
                    explanation: "Wood exhibits anisotropic properties, meaning its characteristics vary by direction."
                },
                {
                    question: "What engineered wood product is made from small sections of wood glued together?",
                    options: [
                        "Particle board",
                        "Glued laminated timber (Glulam)",
                        "Plywood"
                    ],
                    correct: [1],
                    explanation: "Glued laminated timber (Glulam) is created by bonding layers of wood together."
                },
                {
                    question: "Which type of wood is generally more fire-resistant?",
                    options: [
                        "Softwood",
                        "Hardwood",
                        "Treated wood"
                    ],
                    correct: [1],
                    explanation: "Hardwoods typically have better fire resistance due to their density."
                },
                {
                    question: "What is the main advantage of engineered wood products over solid wood?",
                    options: [
                        "Lower cost",
                        "Better strength and durability",
                        "Lighter weight"
                    ],
                    correct: [1],
                    explanation: "Engineered wood products often outperform solid wood in strength and durability."
                },
                {
                    question: "What is CLT (Cross Laminated Timber)?",
                    options: [
                        "A type of raw wood",
                        "An engineered wood product made from layers glued at right angles",
                        "A type of wood treatment"
                    ],
                    correct: [1],
                    explanation: "CLT is a modern engineered wood product known for its structural properties."
                },
                {
                    question: "What factor affects the durability of wood?",
                    options: [
                        "Type of finish",
                        "Species of fungi and insects",
                        "Geographic origin"
                    ],
                    correct: [1],
                    explanation: "Durability is significantly affected by the presence of fungi and insects."
                },
                {
                    question: "What method is used to assess the mechanical strength of wood?",
                    options: [
                        "Visual grading",
                        "Tensile testing",
                        "Density measurement"
                    ],
                    correct: [0],
                    explanation: "Visual grading is a common method for assessing the quality of wood."
                },
                {
                    question: "Which Eurocode is specifically dedicated to the design of timber structures?",
                    options: [
                        "EN 1991",
                        "EN 1995",
                        "EN 1999"
                    ],
                    correct: [1],
                    explanation: "EN 1995 provides guidelines for the design of timber structures."
                },
                {
                    question: "How does wood behave in compression compared to tension?",
                    options: [
                        "More resistant in compression",
                        "More resistant in tension",
                        "Equally resistant in both cases"
                    ],
                    correct: [0],
                    explanation: "Wood is generally more resistant to compressive forces than tensile forces."
                },
                {
                    question: "What is the effect of moisture on wood properties?",
                    options: [
                        "Increases strength",
                        "Decreases flexibility",
                        "Tends to deform"
                    ],
                    correct: [2],
                    explanation: "Moisture can cause wood to deform and lose its structural integrity."
                },
                {
                    question: "Which engineered wood product is composed of layers of veneer?",
                    options: [
                        "Particle board",
                        "Plywood",
                        "Glued laminated timber"
                    ],
                    correct: [1],
                    explanation: "Plywood is made from layers of veneer bonded together."
                },
                {
                    question: "What is one of the main disadvantages of wood as a construction material?",
                    options: [
                        "High cost",
                        "Susceptibility to insects and fungi",
                        "Low strength"
                    ],
                    correct: [1],
                    explanation: "Wood is vulnerable to damage from insects and fungi."
                },
                {
                    question: "What characteristic of wood contributes to its thermal and acoustic insulation properties?",
                    options: [
                        "Its density",
                        "Its cellular structure",
                        "Its color"
                    ],
                    correct: [1],
                    explanation: "The cellular structure of wood is effective for thermal and acoustic insulation."
                },
                {
                    question: "Who patented Portland cement, and in which year?",
                    options: [
                        "Joseph Aspdin, 1824",
                        "Dupont and Demarle, 1846",
                        "Isaac Newton, 1776"
                    ],
                    correct: [0],
                    explanation: "Joseph Aspdin patented Portland cement in 1824."
                },
                {
                    question: "What is the primary raw material used in the manufacturing of Portland cement?",
                    options: [
                        "Clay",
                        "Limestone",
                        "Sand"
                    ],
                    correct: [1],
                    explanation: "Limestone is the main ingredient in Portland cement."
                },
                {
                    question: "What is the main function of gypsum in cement?",
                    options: [
                        "To increase density",
                        "To slow down the setting time",
                        "To enhance color"
                    ],
                    correct: [1],
                    explanation: "Gypsum slows down the setting time of cement."
                },
                {
                    question: "Which component is the most abundant in Portland cement clinker?",
                    options: [
                        "Dicalcium silicate (C2S)",
                        "Tricalcium silicate (C3S)",
                        "Tricalcium aluminate (C3A)"
                    ],
                    correct: [1],
                    explanation: "Tricalcium silicate (C3S) is the most abundant component in clinker."
                },
                {
                    question: "What is the typical temperature range for calcination during cement manufacturing?",
                    options: [
                        "600 - 800 °C",
                        "800 - 1000 °C",
                        "1400 - 1500 °C"
                    ],
                    correct: [2],
                    explanation: "Calcination occurs at temperatures around 1400 - 1500 °C."
                },
                {
                    question: "What type of cement has a clinker content less than 95% and is often used in aggressive environments?",
                    options: [
                        "Pozzolanic cement",
                        "Blast furnace cement",
                        "Composite cement"
                    ],
                    correct: [1],
                    explanation: "Blast furnace cement is designed for aggressive environments."
                },
                {
                    question: "What is the purpose of using mineral additives in cement?",
                    options: [
                        "To reduce production costs",
                        "To improve durability and stability",
                        "To change the color of the cement"
                    ],
                    correct: [1],
                    explanation: "Mineral additives enhance the properties of cement."
                },
                {
                    question: "How does the fineness of cement influence its properties?",
                    options: [
                        "It has no significant effect.",
                        "Finer cement increases hydration speed and strength.",
                        "Coarser cement is preferred for durability."
                    ],
                    correct: [1],
                    explanation: "Finer cement particles lead to faster hydration and increased strength."
                },
                {
                    question: "What is the chemical formula for tricalcium silicate?",
                    options: [
                        "C3A",
                        "C2S",
                        "C3S"
                    ],
                    correct: [2],
                    explanation: "Tricalcium silicate is represented by the formula C3S."
                },
                {
                    question: "Which class of cement is resistant to sulfates according to the European standard?",
                    options: [
                        "CEM I",
                        "CEM III",
                        "CEM V"
                    ],
                    correct: [2],
                    explanation: "CEM V is designed to resist sulfate attacks."
                },
                {
                    question: "What does the term 'setting time' refer to in the context of cement?",
                    options: [
                        "The time taken for cement to harden completely",
                        "The time from mixing to initial set",
                        "The time for cement to reach maximum strength"
                    ],
                    correct: [1],
                    explanation: "Setting time is the duration from mixing to the initial set of cement."
                },
                {
                    question: "What is the primary reaction product formed during the hydration of C3S?",
                    options: [
                        "Portlandite (CH)",
                        "Calcium silicate hydrate (CSH)",
                        "Ettringite"
                    ],
                    correct: [1],
                    explanation: "Calcium silicate hydrate (CSH) is the main product of C3S hydration."
                },
                {
                    question: "In the nomenclature of cement, what does the letter 'L' indicate?",
                    options: [
                        "Use of limestone",
                        "Low heat of hydration",
                        "High alumina content"
                    ],
                    correct: [0],
                    explanation: "The 'L' in cement nomenclature indicates the presence of limestone."
                },
                {
                    question: "Which of the following types of cement is characterized by the addition of pozzolanic materials?",
                    options: [
                        "Type I",
                        "Type IV",
                        "Type III"
                    ],
                    correct: [1],
                    explanation: "Type IV cement includes pozzolanic materials to enhance performance."
                },
                {
                    question: "What is the specific surface area of cement typically measured in?",
                    options: [
                        "cm²/g",
                        "m²/L",
                        "kg/m³"
                    ],
                    correct: [0],
                    explanation: "Specific surface area is measured in cm² per gram of cement."
                },
                {
                    question: "What is the main purpose of the rotary kiln in cement manufacturing?",
                    options: [
                        "To grind the raw materials",
                        "To heat and calcine the raw materials",
                        "To mix the constituents"
                    ],
                    correct: [1],
                    explanation: "The rotary kiln is used for heating and calcining raw materials."
                },
                {
                    question: "What type of cement is not commonly used in France but often used in Brazil?",
                    options: [
                        "Portland Cement",
                        "Pozzolanic Cement",
                        "Composite Cement"
                    ],
                    correct: [1],
                    explanation: "Pozzolanic cement is more commonly used in Brazil."
                },
                {
                    question: "What is the main objective of low hydration heat cement?",
                    options: [
                        "Cement that generates less heat during hydration",
                        "Cement that sets quickly",
                        "Cement that has a lower density"
                    ],
                    correct: [0],
                    explanation: "Low hydration heat cement minimizes the heat generated during the curing process."
                },
                {
                    question: "Which type of cement is used for structures exposed to high sulfate environments?",
                    options: [
                        "CEM II",
                        "CEM IV",
                        "CEM V"
                    ],
                    correct: [2],
                    explanation: "CEM V is specifically designed for high sulfate resistance."
                },
                {
                    question: "What is the maximum percentage of pozzolanic material allowed in CP I cement?",
                    options: [
                        "5%",
                        "10%",
                        "15%"
                    ],
                    correct: [0],
                    explanation: "CP I cement allows a maximum of 5% pozzolanic material."
                },
                {
                    question: "What does the 'C' in CEM I stand for in the cement nomenclature?",
                    options: [
                        "Composite",
                        "Calcium",
                        "Common"
                    ],
                    correct: [2],
                    explanation: "'C' indicates that it is a common type of cement."
                },
                {
                    question: "What is the main purpose of measuring the setting time of cement?",
                    options: [
                        "To determine the color of the cement",
                        "To assess the workability and performance of the mix",
                        "To measure the density of the cement"
                    ],
                    correct: [1],
                    explanation: "Setting time measurement helps evaluate how the cement will perform during application."
                },
                {
                    question: "Which mineral addition is commonly used to improve the properties of cement?",
                    options: [
                        "Quartz",
                        "Fly ash",
                        "Gypsum"
                    ],
                    correct: [1],
                    explanation: "Fly ash is often used as a mineral addition to enhance cement properties."
                },
                {
                    question: "What is the primary mineral component of Portland cement?",
                    options: [
                        "Calcium carbonate",
                        "Calcium silicate",
                        "Calcium sulfate"
                    ],
                    correct: [1],
                    explanation: "Calcium silicate is the main mineral component of Portland cement."
                },
                {
                    question: "What type of cement is often used for marine structures?",
                    options: [
                        "CEM II",
                        "CEM IV",
                        "CEM V"
                    ],
                    correct: [2],
                    explanation: "CEM V is suitable for use in marine environments due to its sulfate resistance."
                },
                {
                    question: "Which of the following is a characteristic of blast furnace cement?",
                    options: [
                        "High clinker content",
                        "Enhanced resistance to aggressive environments",
                        "Low cost"
                    ],
                    correct: [1],
                    explanation: "Blast furnace cement is designed to withstand aggressive environmental conditions."
                },
                {
                    question: "What is the specific surface area of cement typically around?",
                    options: [
                        "2000 - 3000 cm²/g",
                        "2800 - 5000 cm²/g",
                        "5000 - 7000 cm²/g"
                    ],
                    correct: [1],
                    explanation: "The specific surface area of cement usually falls in the range of 2800 - 5000 cm²/g."
                }
            ]
        }
    ],
    set2: [],
    set3: [],
    set4: [],
    set5: [],
    set6: []
};