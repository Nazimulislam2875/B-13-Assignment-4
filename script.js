
const jobs = [

    { id: 1, company: "Mobile First Corp", role: "React Native Developer", location: "USA", type: "Full-time", salary: "$130,000 - $175,000", description: "Build cross-platform mobile applications using React Native.", status: "none" },

    { id: 2, company: "WebFlow Agency", role: "Web Designer & Developer", location: "Los Angeles CA", type: "Full-time", salary: "$80,000 - $120,000",description:"Create stunning web experience for high-profile clients. Must have portfolio and experience with modern web design trends", status: "none" },

    { id: 3, company: "DataViz Solutions", role: "Data Visualization Specialist", location: "Boston,MA", type: "Part-time", salary: "$125,000 - $165,000", description: "Transform complex data into compelling visualization. Required skills: D3.js, React and strong analytical thinking", status: "none" },

    { id: 4, company: "CloudFirst Inc", role: "Backend Developer", location: "Seattle, WA", type: "Full-time", salary: " $140,000 - $190,000", description: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.", status: "none" },

    { id: 5, company: "Innovation Labs", role: "UI/UX Engineer", location: "Austin, TX", type: "Full-time", salary: " $110,000 - $150,000", description: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.", status: "none" },

    { id: 76, company: "MegaCorp Solutions", role: "JavaScript Developer", location: "Remote", type: "Full-time", salary: "$120,000 - $160,000", description: "Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities", status: "none" },

    { id: 7, company: "StartupXYZ", role: "Full Stack Engineer", location: "Remote", type: "Full-time", salary: "$120,000 - $160,000", description: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.", status: "none" },

    { id: 8, company: "TechCorp Industries", role: "Senior Frontend Developer", location: "San Francisco, CA", type: "Full-time", salary: "$130,000 - $175,000", description: "We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.", status: "none" }

];

let activeTab = "all";

function updateCounts() {
    const total = jobs.length;
    const interview = jobs.filter(j => j.status === "interview").length;
    const rejected = jobs.filter(j => j.status === "rejected").length;
    document.getElementById("totalCount").innerText = total;
    document.getElementById("interviewCount").innerText = interview;
    document.getElementById("rejectedCount").innerText = rejected;
}


function switchTab(tab, btn) {

    activeTab = tab;

    document.querySelectorAll(".tab").forEach(b => {
        b.classList.remove("bg-blue-600", "text-white");
        b.classList.add("bg-gray-200", "text-gray-700");
    });

    btn.classList.remove("bg-gray-200", "text-gray-700");
    btn.classList.add("bg-blue-600", "text-white");

    renderJobs();

}


function renderJobs() {
    const container = document.getElementById("jobsContainer");
    const empty = document.getElementById("emptyState");

    container.innerHTML = " ";

    let filtered = [];

    if (activeTab === "all") {
        filtered = jobs;
    }
    else if (activeTab === "interview") {
        filtered = jobs.filter(j => j.status === "interview");
    }
    else if (activeTab === "rejected") {
        filtered = jobs.filter(j => j.status === "rejected");
    }


    document.getElementById("jobCountText").innerText = filtered.length + " jobs";

    if (filtered.length === 0) {

        empty.classList.remove("hidden");

    }
    else {
        empty.classList.add("hidden");
        filtered.forEach(job => {
            const card = document.createElement("div");
            card.className = "bg-white border rounded-xl p-6 relative";
            card.innerHTML = `
 
            <button onclick="deleteJob(${job.id})"
            class="absolute right-6 top-6 text-gray-400 hover:text-red-500"><i class="fa-solid fa-trash-can"></i></button>
            <h3 class="text-xl font-bold text-[#0f2d52]">${job.company}</h3>

            <p class="text-lg text-gray-600 mt-1">${job.role}</p>

            <p class="text-gray-500 mt-3">
            ${job.location} • ${job.type} • ${job.salary}
            </p>

            <span class="inline-block mt-4 px-3 py-1 text-sm rounded-md
            ${job.status === "interview"
                    ? "bg-green-100 text-green-600"
                    : job.status === "rejected"
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-200 text-gray-600"}">

           ${job.status === "none" ? "NOT APPLIED" : job.status.toUpperCase()}

      </span>
    <p class="mt-4 text-gray-600">${job.description}</p>

      <div class="mt-6 flex gap-4 flex-wrap">

      <button onclick="setStatus(${job.id},'interview')"
      class="px-4 py-2 rounded-md border border-green-500 text-green-600
      hover:bg-green-500 hover:text-white transition">

      INTERVIEW
      </button>
      <button onclick="setStatus(${job.id},'rejected')"
      class="px-4 py-2 rounded-md border border-red-500 text-red-500
      hover:bg-red-500 hover:text-white transition">

      REJECTED
      </button>

      </div>

`;

            container.appendChild(card);

        });
    }
    updateCounts();
}


function setStatus(id,status){

  const job = jobs.find(j=>j.id===id);

  job.status = job.status===status ? "none" : status;

  renderJobs();

}

function deleteJob(id){

  const index = jobs.findIndex(j=>j.id===id);

  jobs.splice(index,1);

  renderJobs();

}

renderJobs();
