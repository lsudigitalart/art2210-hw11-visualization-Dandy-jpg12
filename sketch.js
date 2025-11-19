let WIFI
let growth = 0;

function preload() {
  WIFI = loadTable('EBRP_Library_WiFi_Usage_Stats_20251119.csv', 'header');
}
function setup() {
  createCanvas(1050, 660);
  background(8, 100, 180);
     fill(20);
     textSize(30);
     text ('Wifi Usage of the EBRPL by Month', 20, 40);

     colors = [
        color("Red"),
        color("Green"),
        color("Orange"),
        color("Blue"),
        color("pink")
     ];
 }

 
 function draw() {

 //lines and Text
line(1050, 600, 0, 600)


push();
 fill(0),
 textSize(25);
 text ('October', 30, 630);
 pop();


push();
 fill(0),
 textSize(25);
 text ('September', 235, 630);
 pop();



push();
 fill(0),
 textSize(25);
 text ('August', 475, 630);
 pop();



push();
 fill(0),
 textSize(25);
 text ('July', 713, 630);
 pop();



push();
 fill(0),
 textSize(25);
 text ('June', 925, 630);
 pop();


 
push();
translate(70, 290)
rotate(-PI/4)
 fill(0),
 textSize(25);
 text ('25,696', 0, 0);
 pop();


push();
translate(300, 285)
rotate(-PI/4)
 fill(0),
 textSize(25);
 text ('26,321', 0, 0);
 pop();

push();
translate(510, 340)
rotate(-PI/4)
 fill(0),
 textSize(25);
 text ('21,604', 0, 0);
 pop();

push();
translate(735, 355)
rotate(-PI/4)
 fill(0),
 textSize(25);
 text ('20,576', 0, 0);
 pop();

 push();
translate(955, 360)
rotate(-PI/4)
 fill(0),
 textSize(25);
 text ('20,012', 0, 0);
 pop();







     if (growth < 1) {
        growth += 0.005;
    }
    //Acutal Graph
     let numDate = WIFI.getRowCount();
     let barWidth = 50;
     let spacing = 220;
     


     let maxUsage = 0
     for (let i = 0; i < 5; i++) {
        let usage =  Number(WIFI.getString(i, "WIFI USAGE TOTAL").replace(/,/g, ''));
        if (usage > maxUsage) {
            maxUsage = usage;
        }
    }


     for (let i = 0; i < 5; i++) {
        let month = WIFI.getString(i, "MONTH");
        let usage =  Number(WIFI.getString(i, "WIFI USAGE TOTAL").replace(/,/g, ''));
        let fullHeight = map(usage, 0, maxUsage, 0, 300);
        let barHeight = fullHeight * growth;

        
    let x = 50 + i * spacing
    let y = 600 - fullHeight

        fill(colors[i]);
        rect(x, y, barWidth, barHeight);
    

        
 }
     }