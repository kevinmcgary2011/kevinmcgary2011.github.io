$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "navy"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
     toggleGrid();


    // TODO 2 - Create Platforms
    createPlatform(500, 650, 200, 20,"Blue");      
createPlatform(850, 550, 200, 20, "red");
createPlatform(500, 500, 200, 20, "pink");
createPlatform(200, 420, 200, 20, "Blue");
createPlatform(600, 300, 100, 10, "red");
createPlatform(800, 200, 100, 20, "pink")
createPlatform(1100, 200, 100, 20, "Blue");
    // TODO 3 - Create Collectables
    createCollectable("steve", 300, 0.4, 0.4);
    createCollectable("diamond", 1100, 0.4, 0.4);
    createCollectable("steve", 900, 0.4, 0.4);
    
    // TODO 4 - Create Cannons
   createCannon("top", 200, 475);
createCannon("right", 494, 1200);
createCannon("right", 750, 1500);
createCannon("right", 310, 1400);
createCannon(" right", 200, 1300);  
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
