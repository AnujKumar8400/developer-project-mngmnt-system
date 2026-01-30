function createProject() {
    const developer_name = document.querySelector(".dev_name").value.trim();
    const project_name = document.querySelector(".project_name").value.trim();
    const project_description = document.querySelector(".project_desc").value.trim();
    const project_category = document.querySelector("#projectCategory").value;
    const project_status = document.querySelector("#projectStatus").value;


    if (!developer_name || !project_name) {
        alert("Developer Name and Project Name must be required")
        return;
    } else {

        let projects = JSON.parse(localStorage.getItem("projects")) || [];

        const project = {
            id: Date.now(),
            developerName: developer_name,
            projectName: project_name,
            projectDescription: project_description,
            projectCategory: project_category,
            projectStatus: project_status,
            date: new Date().toISOString()
        }

        // let d = project.date;
        // let new_date = d.toLocaleDateString("en-IN")
        // console.log(new_date);


        projects.push(project)
        localStorage.setItem("projects", JSON.stringify(projects));
        alert("project Created Successfully")

        document.querySelector(".dev_name").value = '';
        document.querySelector(".project_name").value = '';
        document.querySelector(".project_desc").value = '';
    }
    showproject();
}

// * now show the project  ---

function showproject() {
    let projects = JSON.parse(localStorage.getItem("projects")) || [];
    // console.log(projects[0].developerName + " hello");
    let allprojects = document.querySelector(".card1")
    let project = '';

    for (let proj of projects) {
        project += `
        <div class="card1">
                    <h3>${proj.projectName}</h3>
                    <p class="about">${proj.projectDescription}</p>
                    <div class="students">
                        <p><span>Students : </span> ${proj.developerName}</p>
                        <p><span>Status : </span> ${proj.projectStatus}</p>
                    </div>
                    <div class="category">
                        <p><span>Category: </span> ${proj.projectCategory}</p>
                        <p><span>Created : </span> ${new Date(proj.date).toLocaleDateString("en-IN")}</p>
                    </div>


                </div>
        `
    }
    allprojects.innerHTML = project;




}



function showmanageproject() {
    let projects = JSON.parse(localStorage.getItem("projects")) || [];
    let Allmanageproject = document.querySelector(".managecard1");

    let manageproject = '';

    for (let mngproject of projects) {
        manageproject += `
        <div class="managecard1">
                        <h3>${mngproject.projectName}</h3>
                        <p>${mngproject.projectDescription}</p>
                        <div class="students">
                            <p><span>Students : </span>  ${mngproject.developerName}</p>
                            <p><span>Status : </span> ${mngproject.projectStatus}</p>
                        </div>
                        <div class="category">
                            <p><span>Category: </span> ${mngproject.projectCategory}</p>
                            <p><span>Created : </span> ${new Date(mngproject.date).toLocaleDateString("en-IN")}</p>
                        </div>
                        <div class="btns">
                            <button class="delete-project" onclick="deleteProject(${mngproject.id})">Delete</button>
                            <button class="edit-project">Edit</button>
                        </div>

                    </div>
        `;
    }

    Allmanageproject.innerHTML = manageproject;



}


function deleteProject(id) {
    if (!confirm("Are you sure you want to delete this project")) return;
    let projects = JSON.parse(localStorage.getItem("projects")) || [];
    
    

    projects = projects.filter(project => Number(project.id) !== Number(id));

    localStorage.setItem("projects", JSON.stringify(projects));

    
   showmanageproject()
   showproject();
   console.log("hello from deletee function");
}



showproject();
showmanageproject()



document.querySelector(".edit-project").addEventListener('click', ()=> {
    console.log("hello from edit ");
    
    

})