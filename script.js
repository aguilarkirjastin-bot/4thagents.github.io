
let CAPACITY = 30;


let subjects = [

  [
    ["Friday", "Nov 13, 20, 27", "9:30 AM - 10:30 AM", "A2-406"],
    ["Friday", "Nov 13, 20, 27", "11:30 AM - 12:30 PM", "A2-403"],
    ["Friday", "Nov 13, 20, 27", "1:30 PM - 2:30 PM", "A2-405"],
    ["Friday", "Nov 13, 20, 27", "3:30 PM - 4:30 PM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "7:30 AM - 8:30 AM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "8:30 AM - 9:30 AM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "9:30 AM - 10:30 AM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "10:30 AM - 11:30 AM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "11:30 AM - 12:30 PM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "1:30 PM - 2:30 PM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "2:30 PM - 3:30 PM", "A2-405"],
    ["Saturday", "Nov 14, 21, 28", "3:30 PM - 4:30 PM", "A2-405"]
  ],
 
  [
    ["Friday", "Nov 13, 20, 27", "10:30 AM - 11:30 AM", "A2-306"],
    ["Friday", "Nov 13, 20, 27", "11:30 AM - 12:30 PM", "A2-308"],
    ["Friday", "Nov 13, 20, 27", "1:30 PM - 2:30 PM", "A2-406"],
    ["Friday", "Nov 13, 20, 27", "3:30 PM - 4:30 PM", "A2-306"],
    ["Saturday", "Nov 14, 21, 28", "7:30 AM - 8:30 AM", "A2-406"],
    ["Saturday", "Nov 14, 21, 28", "8:30 AM - 9:30 AM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "9:30 AM - 10:30 AM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "10:30 AM - 11:30 AM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "11:30 AM - 12:30 PM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "1:30 PM - 2:30 PM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "2:30 PM - 3:30 PM", "A2-305"],
    ["Saturday", "Nov 14, 21, 28", "3:30 PM - 4:30 PM", "A2-305"]
  ],

  [
    ["Friday", "Nov 13, 20, 27", "9:30 AM - 10:30 AM", "A2-308"],
    ["Friday", "Nov 13, 20, 27", "1:30 PM - 2:30 PM", "A2-308"],
    ["Friday", "Nov 13, 20, 27", "3:30 PM - 4:30 PM", "A2-308"],
    ["Saturday", "Nov 14, 21, 28", "8:30 AM - 9:30 AM", "A2-406"],
    ["Saturday", "Nov 14, 21, 28", "9:30 AM - 10:30 AM", "A2-406"],
    ["Saturday", "Nov 14, 21, 28", "1:30 PM - 2:30 PM", "A2-406"],
    ["Saturday", "Nov 14, 21, 28", "2:30 PM - 3:30 PM", "A2-406"],
    ["Saturday", "Nov 14, 21, 28", "3:30 PM - 4:30 PM", "A2-406"]
  ]
];

let subjectNames = ["Web Development", "C Language", "Java"];

let announcements = [
  "Dec 1, 2026 - Registration is open. Reserve one slot per subject.",
  "Nov 30, 2026 - Bring your student ID to every session.",
  "Nov 28, 2026 - Room changes will be posted here first."
];


let registrations = [];
let saved = localStorage.getItem("registrations");
if (saved) {
  registrations = JSON.parse(saved);
}


let currentSubject = 0;



function countTaken(subject, slot) {
  let count = 0;
  for (var i = 0; i < registrations.length; i++) {
    if (registrations[i].subject == subject && registrations[i].slot == slot) {
      count++;
    }
  }
  return count;
}


function showTable() {
  var rows = "";
  var slots = subjects[currentSubject];

  for (var i = 0; i < slots.length; i++) {
    let left = CAPACITY - countTaken(currentSubject, i);
    let seatText = "Full";
    let seatClass = "full";
    if (left > 0) {
      seatText = left + " open";
      seatClass = "open";
    }

    rows = rows + "<tr>";
    rows = rows + "<td>" + slots[i][0] + "</td>";
    rows = rows + "<td>" + slots[i][1] + "</td>";
    rows = rows + "<td>" + slots[i][2] + "</td>";
    rows = rows + "<td>" + slots[i][3] + "</td>";
    rows = rows + "<td class='" + seatClass + "'>" + seatText + "</td>";
    rows = rows + "</tr>";
  }

  document.getElementById("schedule-body").innerHTML = rows;
}


function chooseSubject(number) {
  currentSubject = number;

  for (var i = 0; i < 3; i++) {
    if (i == number) {
      document.getElementById("tab" + i).className = "tab active";
    } else {
      document.getElementById("tab" + i).className = "tab";
    }
  }

  showTable();
}

function fillSlots() {
  let subject = document.getElementById("subject").value;
  let slots = subjects[subject];
  let options = "";

  for (let i = 0; i < slots.length; i++) {
    let left = CAPACITY - countTaken(subject, i);
    let text = slots[i][0] + " " + slots[i][2] + " (" + slots[i][3] + ")";

    if (left > 0) {
      options = options + "<option value='" + i + "'>" + text + " - " + left + " left</option>";
    } else {
      options = options + "<option value='" + i + "' disabled>" + text + " - Full</option>";
    }
  }

  document.getElementById("slot").innerHTML = options;
}

function showNews() {
  let html = "";
  for (let i = 0; i < announcements.length; i++) {
    html = html + "<div class='news'>" + announcements[i] + "</div>";
  }
  document.getElementById("news-list").innerHTML = html;
}

document.getElementById("subject").onchange = fillSlots;


document.getElementById("reg-form").onsubmit = function (event) {
  event.preventDefault();

  let message = document.getElementById("message");
  let name = document.getElementById("name").value;
  let sid = document.getElementById("sid").value;
  let subject = document.getElementById("subject").value;
  let slot = document.getElementById("slot").value;

  for (let i = 0; i < registrations.length; i++) {
    if (registrations[i].sid == sid && registrations[i].subject == subject) {
      message.className = "bad";
      message.innerHTML = "This student ID already has a slot for " + subjectNames[subject] + ".";
      return;
    }
  }

  
  if (countTaken(subject, slot) >= CAPACITY) {
    message.className = "bad";
    message.innerHTML = "That slot is full. Please pick another one.";
    return;
  }

 
  registrations.push({ name: name, sid: sid, subject: subject, slot: slot });
  localStorage.setItem("registrations", JSON.stringify(registrations));

  let chosen = subjects[subject][slot];
  message.className = "good";
  message.innerHTML = "Confirmed, " + name + "! " + subjectNames[subject] + ", " +
    chosen[0] + " " + chosen[2] + ", room " + chosen[3] + ".";

  document.getElementById("reg-form").reset();
  fillSlots();
  showTable();
};


showTable();
fillSlots();
showNews();