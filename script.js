
let students = []

function renderTable(){
let table = document.getElementById("studentTable")
table.innerHTML = ""

students.forEach((s,index)=>{
table.innerHTML += `
<tr>
<td><input type="checkbox" class="selectBox" data-index="${index}"></td>
<td>${s.name}</td>
<td>${s.roll}</td>
<td>${s.marks}</td>
<td>
<button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
<button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
</td>
</tr>
`
})
}

function addStudent(){

let name=document.getElementById("name").value
let roll=document.getElementById("roll").value
let marks=document.getElementById("marks").value

if(name==""||roll==""||marks==""){
alert("Please fill all fields")
return
}

students.push({name,roll,marks})

renderTable()
clearForm()
}

function editStudent(index){

let s=students[index]

document.getElementById("name").value=s.name
document.getElementById("roll").value=s.roll
document.getElementById("marks").value=s.marks

document.getElementById("editIndex").value=index
}

function updateStudent(){

let index=document.getElementById("editIndex").value

if(index==="") return

students[index]={
name:document.getElementById("name").value,
roll:document.getElementById("roll").value,
marks:document.getElementById("marks").value
}

renderTable()
clearForm()
}

function deleteStudent(index){
students.splice(index,1)
renderTable()
}

function deleteSelected(){

let boxes=document.querySelectorAll(".selectBox")

let newStudents=[]

boxes.forEach((box,i)=>{
if(!box.checked){
newStudents.push(students[i])
}
})

students=newStudents
renderTable()
}

function deleteAll(){

if(confirm("Delete all students?")){
students=[]
renderTable()
}

}

function selectAll(){

let boxes=document.querySelectorAll(".selectBox")

boxes.forEach(b=>{
b.checked=true
})

}

function clearForm(){

document.getElementById("name").value=""
document.getElementById("roll").value=""
document.getElementById("marks").value=""
document.getElementById("editIndex").value=""

}
