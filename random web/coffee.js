const buttonCheck = document.getElementById("rollDie");
var sides = 20;
var sideRolled = 1;

function diceroll(num) {
  let result = Math.ceil(Math.random() * num); 
  return result;
}

buttonCheck.addEventListener("click", () => {
  sides = prompt("how many sides, put 2 for a coin flip");

  if (sides === null) {
    return;
  }

  if (!Number.isFinite(+sides)) {
    alert("INVALID ROLL");
    return;
  }else{

  sides = +sides;
  var result = diceroll(sides);

  if (sides == 2) { 
    if (result == 2) {
      sideRolled = "heads";
    } else {
      sideRolled = "tails";
    }
  } else if (sides === 1|| sides <= 0) { 
    alert("INVALID ROLL");
    return
  } else { 
    if (result === 1) {
      sideRolled = "nat 1";
    } else if (result == sides) {
     
      sideRolled = "nat " + sides;
    } else {
      sideRolled = result;
    }
  }
 sides==2?sides="coin you landed on":sides="D" + sides + " you rolled a";
   
  document.getElementById("response").textContent = sideRolled;
  document.getElementById("side").textContent = sides;
}
});
