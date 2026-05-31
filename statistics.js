const tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

const total =
tasks.length;

const done =
tasks.filter(
t=>t.done
).length;

const pending =
total-done;

let efficiency = 0;

if(total>0){

efficiency =
Math.round(
(done/total)*100
);

}

document.getElementById(
"totalTasks"
).innerHTML = total;

document.getElementById(
"doneTasks"
).innerHTML = done;

document.getElementById(
"pendingTasks"
).innerHTML = pending;

document.getElementById(
"efficiency"
).innerHTML =
efficiency+"%";

let text = "";

if(efficiency>=80){

text =
"Ajoyib! Sizning unumdorligingiz juda yuqori.";

}
else if(efficiency>=50){

text =
"Yaxshi natija. Yana biroz faolroq bo'ling.";

}
else{

text =
"Bugungi rejalarni bajarishga harakat qiling.";

}

document.getElementById(
"analysis"
).innerHTML = text;