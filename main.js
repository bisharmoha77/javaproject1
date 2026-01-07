// CSS Injection
const style = document.createElement('style');
style.textContent = `
  :root { --primary: #8b5cf6; --bg: #0f172a; --text: #e2e8f0; --card: rgba(30, 41, 59, 0.7); }
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }
  body { background: var(--bg); color: var(--text); min-height: 100vh; overflow-x: hidden; }
  header { position: fixed; top: 0; width: 100%; padding: 1.5rem 3rem; display: flex; justify-content: space-between; align-items: center; background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.1); z-index: 100; }
  .logo { font-size: 1.8rem; font-weight: 800; background: linear-gradient(to right, #c4b5fd, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; cursor: pointer; }
  nav ul { display: flex; gap: 2rem; list-style: none; }
  nav a { color: #94a3b8; text-decoration: none; font-weight: 600; font-size: 1.1rem; transition: 0.3s; cursor: pointer; }
  nav a:hover, nav a.active { color: #fff; text-shadow: 0 0 10px rgba(139, 92, 246, 0.5); }
  main { padding-top: 100px; min-height: 100vh; }
  section { display: none; padding: 2rem 10%; margin-top: 2rem; animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
  section.active { display: block; }
  @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  h1 { font-size: 4rem; margin-bottom: 1.5rem; line-height: 1.1; letter-spacing: -1px; }
  p { font-size: 1.25rem; color: #cbd5e1; max-width: 650px; line-height: 1.7; margin-bottom: 2rem; }
  .btn { display: inline-block; padding: 1rem 2.5rem; background: var(--primary); color: white; border-radius: 50px; text-decoration: none; font-weight: bold; transition: all 0.3s; box-shadow: 0 10px 25px -5px rgba(139, 92, 246, 0.5); cursor: pointer; }
  .btn:hover { transform: translateY(-4px) scale(1.02); box-shadow: 0 20px 30px -10px rgba(139, 92, 246, 0.6); }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
  .card { background: var(--card); padding: 2rem; border-radius: 1rem; border: 1px solid rgba(255,255,255,0.05); transition: 0.3s; }
  .card:hover { transform: translateY(-10px); background: rgba(50, 60, 80, 0.8); border-color: var(--primary); }
  form { display: grid; gap: 1.5rem; max-width: 500px; }
  input, textarea { width: 100%; background: rgba(0,0,0,0.2); border: 2px solid rgba(255,255,255,0.1); padding: 1rem; border-radius: 0.5rem; color: white; font-size: 1rem; }
  input:focus, textarea:focus { border-color: var(--primary); outline: none; }
`;
document.head.appendChild(style);

// Helper function to create elements
const el = (tag, parent, className, text) => {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
};

// Header Construction
const header = el('header', document.body, '');
const logo = el('div', header, 'logo', 'Ahmed Mohamed');
logo.onclick = () => route('home');

// Hamburger Icon
const burger = el('div', header, 'burger', '☰');
burger.style.cssText = "font-size: 1.8rem; cursor: pointer; color: white; display: block; z-index: 2001;";

// --- Sidebar Navigation (Hamburger) ---
const nav = el('nav', header, '');
nav.id = 'sidebar-nav';
const ul = el('ul', nav, '');
['Home', 'About', 'Assignments', 'Contact'].forEach(item => {
    const li = el('li', ul, '');
    const a = el('a', li, '', item);
    // Add unique ID for routing highlighting
    a.id = 'link-side-' + item.toLowerCase();
    a.onclick = () => {
        route(item.toLowerCase());
        toggleMenu(); // Sidebar closes on click
    };
});

// --- Top Navigation (Desktop Only) ---
const topNav = el('div', header, 'top-nav');
topNav.style.cssText = "display: flex; gap: 30px; margin-right: 60px;";

['Home', 'About', 'Assignments', 'Contact'].forEach(item => {
    const a = el('a', topNav, '', item);
    a.id = 'link-top-' + item.toLowerCase(); // Add unique ID
    a.style.cssText = "color: #cbd5e1; text-decoration: none; font-weight: 600; cursor: pointer; font-size: 1.1rem; transition: 0.3s;";
    a.onmouseover = () => a.style.color = "white";
    a.onmouseout = () => a.style.color = "#cbd5e1";
    a.onclick = () => route(item.toLowerCase());
});

// Sidebar CSS (Global)
const menuStyle = document.createElement('style');
menuStyle.textContent = `
    /* Sidebar Styles */
    #sidebar-nav { 
        position: fixed; 
        top: 0; 
        left: -250px; 
        width: 250px; 
        height: 100vh; 
        background: rgba(15, 23, 42, 0.95); 
        backdrop-filter: blur(15px);
        display: flex; 
        flex-direction: column; 
        padding-top: 80px; 
        transition: left 0.3s ease-in-out; 
        box-shadow: 5px 0 15px rgba(0,0,0,0.5);
        z-index: 1000;
    }
    #sidebar-nav.active { left: 0; }
    #sidebar-nav ul { flex-direction: column; gap: 30px; text-align: center; }
    #sidebar-nav a { font-size: 1.5rem; display: block; padding: 10px; }

    /* Top Nav Styles (Hide on Mobile) */
    .top-nav { display: flex; }
    @media (max-width: 768px) {
        .top-nav { display: none !important; }
    }
`;
document.head.appendChild(menuStyle);

// Toggle Function
let isMenuOpen = false;
const toggleMenu = () => {
    isMenuOpen = !isMenuOpen;
    nav.classList.toggle('active');
    burger.textContent = isMenuOpen ? '✕' : '☰';
};
burger.onclick = toggleMenu;

// Main Container
const main = el('main', document.body, '');

// Home Section
const home = el('section', main, ''); home.id = 'sec-home';
const homeContainer = el('div', home, 'home-container');

// Specific Home Styles
const homeStyle = document.createElement('style');
homeStyle.textContent = `
    .home-container { text-align: center; padding: 50px 20px; }
    .hero-title { font-size: 5rem; font-weight: 800; line-height: 1.1; margin-bottom: 20px; background: linear-gradient(to right, #fff, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero-name { color: var(--primary); display: block; font-size: 6rem; background: linear-gradient(to right, var(--primary), #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero-role { font-size: 2rem; color: #cbd5e1; font-weight: 300; letter-spacing: 3px; margin-bottom: 40px; text-transform: uppercase; }
    .hero-desc { max-width: 700px; margin: 0 auto 50px; font-size: 1.2rem; color: #94a3b8; line-height: 1.8; }
`;
document.head.appendChild(homeStyle);

el('h1', homeContainer, 'hero-title', 'Hello, I am').innerHTML += '<span class="hero-name">Ahmed Mohamed</span>';
el('h2', homeContainer, 'hero-role', 'Front-end Developer');
el('p', homeContainer, 'hero-desc', 'I craft stunning, responsive websites with modern technologies. Specialized in creating unique digital experiences that leave a lasting impression.');
const cta = el('a', homeContainer, 'btn', 'View My Work');
cta.onclick = () => route('assignments');

// About Section
const about = el('section', main, ''); about.id = 'sec-about';
el('h1', about, '', 'About Me');

const aboutContainer = el('div', about, 'about-container');
// Styles for specific about layout
const aboutStyle = document.createElement('style');
aboutStyle.textContent = `
    .about-container { display: flex; flex-wrap: wrap; gap: 40px; align-items: center; justify-content: center; }
    .profile-img { width: 300px; height: 300px; border-radius: 20px; object-fit: cover; border: 4px solid var(--primary); box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }
    .info-box { flex: 1; min-width: 300px; background: rgba(255,255,255,0.03); padding: 30px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); }
    .info-item { margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px; }
    .info-label { color: var(--primary); font-weight: bold; margin-bottom: 5px; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }
    .info-value { font-size: 1.2rem; color: #fff; }
`;
document.head.appendChild(aboutStyle);

// Image Side
const img = el('img', aboutContainer, 'profile-img');
img.src = 'profile_suit.png';
img.alt = 'Ahmed Mohamed Ahmed';

// Info Side
const infoBox = el('div', aboutContainer, 'info-box');

const addInfo = (label, value) => {
    const item = el('div', infoBox, 'info-item');
    el('div', item, 'info-label', label);
    el('div', item, 'info-value', value);
};

// Personal Information Data
addInfo('Name', 'Ahmed Mohamed Ahmed');
addInfo('Phone', '614497883');
addInfo('University', 'Jamhuuriya university technology and science');
addInfo('Address', 'Mogadishu, Somalia');
addInfo('Email', 'axmedmohamed464@gmail.com');

const addLink = (label, url) => {
    const item = el('div', infoBox, 'info-item');
    el('div', item, 'info-label', label);
    const val = el('div', item, 'info-value', '');
    const a = el('a', val, '', url);
    a.href = url;
    a.target = '_blank';
    a.style.color = '#fff';
    a.style.textDecoration = 'underline';
};

addLink('Final Project', 'http://www.chromeexperiments.com/');
addLink('My GitHub', 'https://github.com/bisharmoha77');

// Assignments Section
const assign = el('section', main, ''); assign.id = 'sec-assignments';
el('h1', assign, '', 'Interactive Assignments');

// Container for buttons
const btnContainer = el('div', assign, 'btn-container');
btnContainer.style.cssText = "display: flex; gap: 20px; justify-content: center; margin-bottom: 30px;";

// Code Display Area
const codeArea = el('div', assign, 'code-area');
codeArea.style.cssText = "background: #1e1e1e; padding: 20px; border-radius: 10px; font-family: 'Consolas', monospace; color: #d4d4d4; white-space: pre-wrap; overflow-x: auto; border: 1px solid #333; min-height: 200px; margin-bottom: 20px; box-shadow: inset 0 0 20px rgba(0,0,0,0.5);";

// Output Display Area
const outputArea = el('div', assign, 'output-area');
outputArea.style.cssText = "background: #000; color: #0f0; padding: 15px; border-radius: 8px; font-family: 'Consolas', monospace; display: none; border-left: 4px solid #0f0;";

// Assignment Data
const assignments = {
    ch7: {
        title: "Chapter 7: JS Objects",
        code: `/* ================================
   PART 1 – OBJECT BASICS
================================ */

// 1. Creating Object (Basic)
document.write("<h3>1. Creating Object</h3>");

let person = {
    name: "Ali",
    age: 25,
    city: "Mogadishu"
};

document.write(person.name + "<br>");
document.write(person.age + "<br>");
document.write(person.city + "<br><br>");


// 2. Object Literal Notation
document.write("<h3>2. Object Literal</h3>");

let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
};

document.write(car.brand + "<br>");
document.write(car.model + "<br>");
document.write(car.year + "<br><br>");


// 3. Constructor Function
document.write("<h3>3. Constructor Function</h3>");

function Phone(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
}

let p1 = new Phone("Samsung", "A20", 200);
let p2 = new Phone("Apple", "iPhone 12", 800);

document.write(p1.brand + "<br>");
document.write(p2.brand + "<br><br>");


// 4. Class Object
document.write("<h3>4. Class Object</h3>");

class Animal {
    constructor(type, color) {
        this.type = type;
        this.color = color;
    }
}

let a1 = new Animal("Cat", "White");
let a2 = new Animal("Dog", "Black");

document.write(a1.type + "<br>");
document.write(a2.type + "<br><br>");


// 5. Access Object
document.write("<h3>5. Access Object</h3>");

let studentA = {
    name: "Amina",
    age: 22
};

document.write(studentA.name + "<br>");
document.write(studentA["age"] + "<br><br>");


// 6. Assignment (Loop)
document.write("<h3>6. Assignment</h3>");

function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

for (let i = 1; i <= 10; i++) {
    let s = new Student("Student " + i, 20 + i, "Major " + i);
    document.write(s.name + " - " + s.age + " - " + s.major + "<br>");
}

document.write("<hr>");

/* ================================
   PART 2 – OBJECT OPERATIONS
================================ */

// 7. Modify Object
document.write("<h3>7. Modify Object</h3>");

let student1 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};

student1.Age = 25;

document.write(student1.Name + "<br>");
document.write(student1.Age + "<br>");
document.write(student1.Major + "<br><br>");


// 8. Add New Properties
document.write("<h3>8. Add Properties</h3>");

let student2 = {
    Name: "Ali",
    Age: 21
};

student2.City = "Mogadishu";
student2.Phone = "0612861238";

document.write(student2.City + "<br>");
document.write(student2.Phone + "<br><br>");


// 9. Object Method
document.write("<h3>9. Object Method</h3>");

let student3 = {
    Name: "Ali",
    greeting: function () {
        return "Hello " + this.Name;
    }
};

document.write(student3.greeting() + "<br><br>");


// 10. JSON.stringify
document.write("<h3>10. JSON.stringify</h3>");

let student4 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};

let json4 = JSON.stringify(student4);
document.write(json4 + "<br><br>");


// 11. JSON.parse
document.write("<h3>11. JSON.parse</h3>");

let jsonText = '{"Name":"Ali","Age":21,"Major":"Computer Application"}';
let student5 = JSON.parse(jsonText);

document.write(student5.Name + "<br>");
document.write(student5.Age + "<br>");
document.write(student5.Major + "<br><br>");


// 12. For Loop
document.write("<h3>12. For Loop</h3>");

let student6 = {
    Name: "Ali"
};

for (let i = 1; i <= 3; i++) {
    document.write(student6.Name + " " + i + "<br>");
}

document.write("<br>");


// 13. Object.entries
document.write("<h3>13. Object.entries</h3>");

let student7 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};

for (let [key, value] of Object.entries(student7)) {
    document.write(key + ": " + value + "<br>");
}

document.write("<br>");


// 14. Object.values
document.write("<h3>14. Object.values</h3>");

let student8 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};

document.write(Object.values(student8) + "<br><br>");


// 15. Object.keys
document.write("<h3>15. Object.keys</h3>");

let student9 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};

document.write(Object.keys(student9) + "<br><br>");


// 16. JSON stringify + parse
document.write("<h3>16. JSON stringify + parse</h3>");

let student10 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};

let json10 = JSON.stringify(student10);
let obj10 = JSON.parse(json10);

document.write(obj10.Name + "<br>");
document.write(obj10.Age + "<br>");
document.write(obj10.Major + "<br><br>");


// 17. JSON Format Example
document.write("<h3>17. JSON Format</h3>");

document.write(\`
{
  "name": "Ali",
  "age": 20,
  "major": "Computer Science"
}
<br><br>
\`);


// 18. for...in Loop
document.write("<h3>18. for...in Loop</h3>");

let person2 = {
    Name: "Ali",
    Age: 21,
    Major: "Computer Application"
};
for(let k in person2) {
    document.write(k + ": " + person2[k] + "<br>");
}`,
        output: "Rendered HTML Output:\n\n1. Creating Object\nAli\n25\nMogadishu\n\n2. Object Literal\nToyota\nCorolla\n2020\n\n3. Constructor Function\nSamsung\nApple\n\n4. Class Object\nCat\nDog\n\n5. Access Object\nAmina\n22\n\n6. Assignment\nStudent 1 - 21 - Major 1\n...\nStudent 10 - 30 - Major 10\n\n7. Modify Object\nAli\n25\nComputer Application\n\n..."
    },
    ch8: {
        title: "Chapter 8: DOM Manipulation",
        code: `/* =========================================
   DOM MANIPULATION EXAMPLES (20 Total)
   ========================================= */

// 1. getElementById
const title = document.getElementById("title");
title.style.color = "blue";
title.textContent = "Changed using getElementById";

const content = document.getElementById("content");
content.style.fontSize = "18px";


// 2. getElementsByTagName
const headings = document.getElementsByTagName("h3");
headings[0].style.color = "red";
headings[1].style.color = "green";
headings[2].style.color = "orange";


// 3. getElementsByClassName
const texts = document.getElementsByClassName("text");
texts[0].style.fontWeight = "bold";
texts[1].style.color = "blue";
texts[2].style.fontStyle = "italic";


// 4. querySelector
const box = document.querySelector(".box");
box.style.backgroundColor = "yellow";
box.style.padding = "10px";
box.textContent = "Selected using querySelector";


// 5. querySelectorAll
const items = document.querySelectorAll(".item");
items.forEach(item => {
    item.style.color = "purple";
});


/* -- ADDED 15 EXAMPLES BELOW -- */

// 6. createElement
const newDiv = document.createElement("div");
newDiv.textContent = "I was created dynamically!";
document.body.appendChild(newDiv);


// 7. removeChild
const parent = document.getElementById("list");
const child = document.getElementById("item-to-remove");
if(child) parent.removeChild(child);


// 8. classList.add
const btn = document.getElementById("myBtn");
btn.classList.add("active-style");


// 9. classList.remove
btn.classList.remove("old-style");


// 10. classList.toggle
btn.classList.toggle("dark-mode");


// 11. setAttribute
const img = document.getElementById("myImg");
img.setAttribute("src", "new-image.jpg");


// 12. getAttribute
const link = document.getElementById("myLink");
console.log(link.getAttribute("href"));


// 13. innerHTML
const container = document.getElementById("container");
container.innerHTML = "<p>New inner HTML content</p>";


// 14. parentNode
const span = document.getElementById("myspan");
console.log(span.parentNode);


// 15. children
const list = document.getElementById("myList");
console.log(list.children.length);


// 16. nextElementSibling
const item1 = document.getElementById("i1");
const item2 = item1.nextElementSibling;


// 17. previousElementSibling
const item3 = item2.previousElementSibling;


// 18. style.cssText
const box2 = document.getElementById("box2");
box2.style.cssText = "color: red; background: black; padding: 20px;";


// 19. append (Text)
const p = document.getElementById("desc");
p.append(" - Added extra text");


// 20. replaceChild
const newHead = document.createElement("h1");
newHead.textContent = "New Heading";
const oldHead = document.getElementById("oldHead");
if(oldHead && oldHead.parentNode) {
    oldHead.parentNode.replaceChild(newHead, oldHead);
}`,
        output: "> DOM Manipulation Simulation:\n1. Title changed to blue\n2. H3 headings colored\n3. Text classes styled\n4. Box background yellow\n...\n20. Replaced 'oldHead' with new H1 element."
    },
    ch9: {
        title: "Chapter 9: Inheritance & Events",
        code: `class Animal {
    void makeSound() {
        System.out.println("Some sound...");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow! Meow!");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal myCat = new Cat();
        myCat.makeSound(); // Polymorphism
    }
}

/* =========================================
   JAVASCRIPT EVENTS EXAMPLES (Chapter 10)
   ========================================= */

/* 1. Click Event */
document.getElementById("btn1").addEventListener("click", function () {
    alert("Clicked");
});

/* 2. Double Click */
document.getElementById("btn2").addEventListener("dblclick", function () {
    alert("Double Clicked");
});

/* 3. Mouse Over */
document.getElementById("box").addEventListener("mouseover", function () {
    this.style.background = "blue";
});

/* 4. Key Down */
document.getElementById("key").addEventListener("keydown", function () {
    console.log("Key pressed");
});

/* 5. Focus Event */
document.getElementById("focus").addEventListener("focus", function () {
    this.style.background = "yellow";
});

/* 6. Blur Event */
document.getElementById("blur").addEventListener("blur", function () {
    this.style.background = "white";
});

/* 7. Form Submit */
document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Form submitted");
});

/* 8. Change Event */
document.getElementById("select").addEventListener("change", function () {
    alert("Value changed");
});

/* 9. Resize Event */
window.addEventListener("resize", function () {
    console.log("Window resized");
});

/* 10. Event Delegation */
document.getElementById("list").addEventListener("click", function(e){
    alert(e.target.textContent);
});

/* 11. Mouse Enter (Extra) */
document.getElementById("hover-area").addEventListener("mouseenter", function() {
    console.log("Mouse entered area");
});

/* 12. Copy Event (Extra) */
document.addEventListener("copy", function() {
    alert("Text copied!");
});`,
        output: "> Executing Main.main()...\nMeow! Meow!\n\n> Event Listeners Ready..."
    }
};

let currentAssign = null;

// Create Buttons
['Ch7', 'Ch8', 'Ch9'].forEach(ch => {
    const btn = el('button', btnContainer, 'btn', ch);
    btn.style.margin = "0";
    btn.onclick = () => {
        const key = ch.toLowerCase();
        currentAssign = assignments[key];
        codeArea.textContent = currentAssign.code;
        outputArea.style.display = 'none';

        // Add Run Button below Code if not exists
        let runBtn = document.getElementById('run-btn');
        if (!runBtn) {
            runBtn = el('button', assign, 'btn', 'Run Code');
            runBtn.id = 'run-btn';
            runBtn.style.background = '#10b981'; // Green for Run
            runBtn.style.display = 'block';
            runBtn.style.margin = '0 auto';
            assign.insertBefore(runBtn, outputArea);

            runBtn.onclick = () => {
                outputArea.style.display = 'block';
                outputArea.textContent = "Compiling...";
                setTimeout(() => {
                    outputArea.textContent = currentAssign.output;
                }, 800);
            };
        }
    };
});

// Default view
el('p', codeArea, '', 'Select a chapter to view the Java code.');

// Contact Section
const contact = el('section', main, ''); contact.id = 'sec-contact';
el('h1', contact, '', 'Contact Me');
const form = el('form', contact, '');
el('input', form, '').placeholder = 'Your Name';
el('input', form, '').placeholder = 'Email Address';
const area = el('textarea', form, ''); area.placeholder = 'Message'; area.rows = 5;
const sub = el('div', form, 'btn', 'Send Message');

// Notification System
const notification = el('div', document.body, 'notification', '');
notification.style.cssText = `
    position: fixed; 
    top: -100px; 
    left: 50%; 
    transform: translateX(-50%); 
    background: rgba(16, 185, 129, 0.9); 
    color: white; 
    padding: 15px 30px; 
    border-radius: 50px; 
    font-weight: bold; 
    z-index: 2000; 
    transition: top 0.5s ease;
    backdrop-filter: blur(5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
`;

const showNotify = (msg, isError = false) => {
    notification.textContent = msg;
    notification.style.background = isError ? 'rgba(239, 68, 68, 0.9)' : 'rgba(16, 185, 129, 0.9)';
    notification.style.top = '20px';
    setTimeout(() => {
        notification.style.top = '-100px';
    }, 3000);
};

// Attempts Logic
let attempts = 3;

sub.onclick = () => {
    if (attempts > 0) {
        attempts--;

        if (attempts > 0) {
            showNotify(`Message sent! You have ${attempts} attempts left.`);
        } else {
            // Just finished last attempt
            showNotify('Message sent! Warning: 0 attempts left.', true);
            setTimeout(() => {
                sub.style.opacity = '0.5';
                sub.style.pointerEvents = 'none';
                sub.textContent = 'Locked';
                showNotify('Failed. No attempts left. Form Locked.', true);
            }, 2000);
        }
    } else {
        showNotify('Failed. No attempts left.', true);
    }
};

// Routing Component
const route = (pageId) => {
    ['home', 'about', 'assignments', 'contact'].forEach(pid => {
        const sec = document.getElementById('sec-' + pid);
        if (sec) {
            if (pid === pageId) sec.classList.add('active');
            else sec.classList.remove('active');
        }

        // Highlight Side Nav Link
        const sideLink = document.getElementById('link-side-' + pid);
        if (sideLink) {
            if (pid === pageId) sideLink.classList.add('active');
            else sideLink.classList.remove('active');
        }

        // Highlight Top Nav Link
        const topLink = document.getElementById('link-top-' + pid);
        if (topLink) {
            if (pid === pageId) {
                topLink.style.color = "white"; // Manual style due to inline styles
                topLink.style.borderBottom = "2px solid white";
            } else {
                topLink.style.color = "#cbd5e1";
                topLink.style.borderBottom = "none";
            }
        }
    });
};

// Init
route('home');
