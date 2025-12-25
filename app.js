const blogs = [
  {id:1,title:"Future of Artificial Intelligence",category:"Technology",desc:"How AI is transforming industries worldwide.",content:"Artificial Intelligence is rapidly evolving...",date:"01 Jan 2025"},
  {id:2,title:"Cybersecurity in the Modern World",category:"Technology",desc:"Why online security matters.",content:"Cyber threats are increasing...",date:"03 Jan 2025"},
  {id:3,title:"Complete Guide to HTML",category:"Web Development",desc:"Learn the foundation of web development.",content:"HTML structures the web...",date:"05 Jan 2025"},
  {id:4,title:"CSS Tricks for Responsive Design",category:"Web Development",desc:"Design websites for all screen sizes.",content:"Responsive design ensures...",date:"07 Jan 2025"},
  {id:5,title:"Effective Study Techniques",category:"Education",desc:"Improve focus and learning.",content:"Smart study techniques...",date:"09 Jan 2025"},
  {id:6,title:"Online vs Classroom Learning",category:"Education",desc:"Which method is better?",content:"Both methods have advantages...",date:"10 Jan 2025"},
  {id:7,title:"Crack Web Internships",category:"Career",desc:"Tips to land internships.",content:"Build projects and fundamentals...",date:"12 Jan 2025"},
  {id:8,title:"Resume Tips for Freshers",category:"Career",desc:"Create impressive resumes.",content:"Highlight skills and projects...",date:"14 Jan 2025"},
  {id:9,title:"Top Movies of 2025",category:"Entertainment",desc:"Must-watch movies.",content:"Action, drama, and thrillers...",date:"15 Jan 2025"},
  {id:10,title:"OTT Platform Growth",category:"Entertainment",desc:"Streaming services evolution.",content:"Netflix and Prime dominate...",date:"17 Jan 2025"},
  {id:11,title:"Benefits of Sports",category:"Sports",desc:"Why sports are essential.",content:"Sports improve fitness...",date:"18 Jan 2025"},
  {id:12,title:"Major Sports Events",category:"Sports",desc:"Events to watch this year.",content:"World Cups and Olympics...",date:"20 Jan 2025"},
  {id:13,title:"Evolution of Online Gaming",category:"Online Gaming",desc:"Gaming industry growth.",content:"Cloud and multiplayer gaming...",date:"21 Jan 2025"},
  {id:14,title:"Top Multiplayer Games",category:"Online Gaming",desc:"Popular games in 2025.",content:"Millions play worldwide...",date:"22 Jan 2025"},
  {id:15,title:"Healthy Lifestyle",category:"Health & Fitness",desc:"Balance study and health.",content:"Mental and physical health...",date:"23 Jan 2025"},
  {id:16,title:"Daily Exercise Benefits",category:"Health & Fitness",desc:"Why exercise daily.",content:"Improves strength and mood...",date:"24 Jan 2025"},
  {id:17,title:"Top Indian Destinations",category:"Travel",desc:"Explore India.",content:"Mountains, beaches...",date:"25 Jan 2025"},
  {id:18,title:"Budget Travel Tips",category:"Travel",desc:"Travel smart.",content:"Plan and save money...",date:"26 Jan 2025"},
  {id:19,title:"Startup Culture in India",category:"Business",desc:"India's startup ecosystem.",content:"Innovation and funding...",date:"27 Jan 2025"},
  {id:20,title:"Digital Marketing Basics",category:"Business",desc:"Grow businesses online.",content:"SEO and social media...",date:"28 Jan 2025"}
];

const blogList = document.getElementById("blogList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// RENDER BLOGS
function renderBlogs(filteredBlogs){
  blogList.innerHTML="";
  filteredBlogs.forEach(blog=>{
    const card=document.createElement("div");
    card.className="blog-card";
    card.innerHTML=`
      <h3>${blog.title}</h3>
      <small>Category: ${blog.category}</small>
      <p>${blog.desc}</p>
      <button onclick="openPost(${blog.id})">Read More</button>
    `;
    blogList.appendChild(card);
  });
}

// FILTER LOGIC
function applyFilters(){
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;

  const filtered = blogs.filter(blog=>{
    const matchesSearch = blog.title.toLowerCase().includes(searchValue) ||
                          blog.desc.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === "All" || blog.category === categoryValue;
    return matchesSearch && matchesCategory;
  });

  renderBlogs(filtered);
}

// EVENT LISTENERS
if(searchInput) searchInput.addEventListener("keyup", applyFilters);
if(categoryFilter) categoryFilter.addEventListener("change", applyFilters);

// INITIAL LOAD
if(blogList) renderBlogs(blogs);

// OPEN POST
function openPost(id){
  localStorage.setItem("postId", id);
  window.location.href="post.html";
}

// POST PAGE LOAD
const postTitle=document.getElementById("postTitle");
if(postTitle){
  const id=localStorage.getItem("postId");
  const blog=blogs.find(b=>b.id==id);
  postTitle.innerText=blog.title;
  document.getElementById("postDate").innerText=blog.date;
  document.getElementById("postContent").innerText=blog.content;
}

const themeToggle = document.getElementById("themeToggle");

if(themeToggle){
  themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
      document.body.classList.contains("dark") ? "dark" : "light");
  };

  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
  }
}
