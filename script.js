
const jobs = [

  {id:1, company:"Mobile First Corp", role:"React Native Developer", location:"Remote", type:"Full-time", salary:"$130,000 - $175,000", description:"Build cross-platform mobile applications using React Native.", status:"none"},

  {id:2, company:"Create stunning web experience for high-profile clients. Must have portfolio and experience with modern web design trends", status:"none"},

  {id:3, company:"DataViz Solutions", role:"Data Visualization Specialist", location:"Boston,MA", type:"Part-time", salary:"$125,000 - $165,000", description:"Transform complex data into compelling visualization. Required skills: D3.js, React and strong analytical thinking", status:"none"},

  {id:4, company:"CloudFirst Inc", role:"Backend Developer", location:"Seattle, WA", type:"Full-time", salary:" $140,000 - $190,000", description:"Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.", status:"none"},

  {id:5, company:"Innovation Labs", role:"UI/UX Engineer", location:"Austin, TX", type:"Full-time", salary:" $110,000 - $150,000", description:"Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.", status:"none"},

  {id:6, company:"Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.", status:"none"},

  {id:7, company:"StartupXYZ", role:"Full Stack Engineer", location:"Remote", type:"Full-time", salary:"$120,000 - $160,000", description:"Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.", status:"none"},

  {id:8, company:"TechCorp Industries", role:"Senior Frontend Developer", location:"San Francisco, CA", type:"Full-time", salary:"$130,000 - $175,000", description:"We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.", status:"none"}

];

let activeTab = "all";

function updateCounts(){
    const total = jobs.length;
    const interview = jobs.filter(j => j.status === "interview").length; 
    const rejected = jobs.filter(j => j.status === "rejected").length;
    document.getElementById("totalCount").innerText = total;
    document.getElementById("interviewCount").innerText = interview;
    document.getElementById("rejectedCount").innerText = rejected;
}