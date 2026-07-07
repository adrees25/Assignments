function showDetails() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (name === "" || age === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    document.getElementById("showName").innerHTML = "Name: " + name;
    document.getElementById("showAge").innerHTML = "Age: " + age;
    document.getElementById("showCourse").innerHTML = "Course: " + course;

    document.getElementById("card").style.display = "block";

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}