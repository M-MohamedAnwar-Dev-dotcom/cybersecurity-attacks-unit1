window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script8 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script9 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script10 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script11 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script12 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script13 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script14 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script15 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script16 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script17 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script18 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script19 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script20 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script21 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script22 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script23 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script24 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script25 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script26 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script27 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script28 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script29 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script30 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script31 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script32 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script33 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script34 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script35 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script36 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script37 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script38 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script39 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script40 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script41 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script42 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script43 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script44 = function()
{
  const correct = document.querySelector('');
const incorrect = document.querySelector('');
if (correct) correct.style.display = "none";
if (incorrect) incorrect.style.display = "none";
}

window.Script45 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script46 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script47 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script48 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script49 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script50 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script51 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script52 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script53 = function()
{
  const correct = document.querySelector('');
const incorrect = document.querySelector('');
if (correct) correct.style.display = "none";
if (incorrect) incorrect.style.display = "none";
}

window.Script54 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script55 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script56 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script57 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script58 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script59 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script60 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script61 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script62 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script63 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script64 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script65 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script66 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script67 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script68 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script69 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script70 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script71 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script72 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script73 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script74 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script75 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script76 = function()
{
  const player = GetPlayer();
const video = document.querySelector("[data-acc-text='v1'] video");
if (!video) {
  console.error("Video doesn't exist");
} else {
  const updateDurationText = () => {
    if (isNaN(video.duration)) return;
    player.SetVar("currentTime", formatTime(video.currentTime));
    player.SetVar("totalDuration", formatTime(video.duration));
  };
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secondsRemain = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, "0")}:${secondsRemain
      .toString()
      .padStart(2, "0")}`;
  };
  ["loadedmetadata", "timeupdate"].forEach((event) =>
    video.addEventListener(event, updateDurationText)
  );
}

}

window.Script77 = function()
{
  var player = GetPlayer();
var videos = document.querySelectorAll("video");

videos.forEach(function (video) {
  video.addEventListener("dblclick", function () {

    if (document.fullscreenElement !== video) {
      try {
        if (video.requestFullscreen) {
          video.requestFullscreen();
        } else if (video.mozRequestFullScreen) {
          video.mozRequestFullScreen();
        } else if (video.webkitRequestFullscreen) {
          video.webkitRequestFullscreen();
        } else if (video.msRequestFullscreen) {
          video.msRequestFullscreen();
        }
        player.SetVar("isVideoFullScreen", true);
      } catch (e) {
        console.log("Error entering fullscreen:", e);
      }

    } else {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
        player.SetVar("isVideoFullScreen", false);
      } catch (e) {
        console.log("Error exiting fullscreen:", e);
      }
    }
  });
});
}

window.Script78 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script79 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script80 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script81 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script82 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script83 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script84 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script85 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script86 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script87 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script88 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script89 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script90 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script91 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script92 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script93 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script94 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script95 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script96 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script97 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script98 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script99 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script100 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script101 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script102 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script103 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script104 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script105 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script106 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script107 = function()
{
  const player = GetPlayer();
const video = document.querySelector("[data-acc-text='v1'] video");
if (!video) {
  console.error("Video doesn't exist");
} else {
  const updateDurationText = () => {
    if (isNaN(video.duration)) return;
    player.SetVar("currentTime", formatTime(video.currentTime));
    player.SetVar("totalDuration", formatTime(video.duration));
  };
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secondsRemain = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, "0")}:${secondsRemain
      .toString()
      .padStart(2, "0")}`;
  };
  ["loadedmetadata", "timeupdate"].forEach((event) =>
    video.addEventListener(event, updateDurationText)
  );
}

}

window.Script108 = function()
{
  var player = GetPlayer();
var videos = document.querySelectorAll("video");

videos.forEach(function (video) {
  video.addEventListener("dblclick", function () {

    if (document.fullscreenElement !== video) {
      try {
        if (video.requestFullscreen) {
          video.requestFullscreen();
        } else if (video.mozRequestFullScreen) {
          video.mozRequestFullScreen();
        } else if (video.webkitRequestFullscreen) {
          video.webkitRequestFullscreen();
        } else if (video.msRequestFullscreen) {
          video.msRequestFullscreen();
        }
        player.SetVar("isVideoFullScreen", true);
      } catch (e) {
        console.log("Error entering fullscreen:", e);
      }

    } else {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
        player.SetVar("isVideoFullScreen", false);
      } catch (e) {
        console.log("Error exiting fullscreen:", e);
      }
    }
  });
});
}

window.Script109 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script110 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script111 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script112 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script113 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script114 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script115 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script116 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script117 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script118 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script119 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script120 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script121 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script122 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script123 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script124 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script125 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script126 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script127 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script128 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script129 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script130 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script131 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script132 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script133 = function()
{
  var player = GetPlayer();

// أسماء تجريبية للعناصر القابلة للسحب والإفلات
var dragModelIds = [
  '6OAKVFie2lA',  // drag1
  '64hLxv8aSCc',  // drag2
  '5b7RMjQfUxQ',  // drag3
  '6TviEq8doiO',  // drag4
  //'6hwE4zaQ4bL',  // drag5
//  '60IRHKiYIaO',  // drag6
//  '5unDLHRojVI',  // drag7
//   '5gvUEWXZBMu',  // drag8
//   '6Kjrk3lhudc',  // drag9


];


// معرفات مناطق الإفلات
var dropModelIds = [
  '5xcWrvgYihV',  // drop1
  '6JzYcbHMIGi',  // drop2
  '6r11z9axNm8',  // drop3
 '5lao6nMgG5O',  // drop4
 '5amZOTlmqpi',  // drop5
 // '69jYa5W96Xj',  // drop6
 //  '6ExgiddKKEV',  // drop7
//   '6ixGXjk4Ii3',  // drop8
//   '5zTQ4tqsOdI',  // drop9

  


];

// دالة لجلب البُعد المكاني للعناصر
function getRect(id) {
  var el = document.querySelector("[data-model-id='" + id + "']");
  if (!el) {
    console.warn(`العنصر غير موجود في الـ DOM: ${id}`);
    return null;
  }
  return el.getBoundingClientRect();
}

// دالة التحقق من ملء كل أماكن الإفلات بإجابات
function checkDropsFilledAccurately() {
  console.log('بدء فحص checkDropsFilledAccurately');

  // جمع إحداثيات عناصر السحب
  var dragsRects = dragModelIds.map((id, index) => ({ id, rect: getRect(id) })).filter(item => item.rect);
  console.log(`عدد عناصر السحب الموجودة: ${dragsRects.length} من ${dragModelIds.length}`);
  dragsRects.forEach(item => {
    console.log(`عنصر السحب ${item.id}: left=${item.rect.left}, right=${item.rect.right}, top=${item.rect.top}, bottom=${item.rect.bottom}`);
  });

  if (dragsRects.length !== dragModelIds.length) {
    console.warn("بعض عناصر السحب غير موجودة في الـ DOM");
    player.SetVar("allDropsExactlyFilled", false);
    console.log(`allDropsExactlyFilled: false (بسبب نقص عناصر السحب)`);
    return;
  }

  var filledCount = 0;
  var usedDragIds = []; // تتبع العناصر المستخدمة

  dropModelIds.forEach(function(dropId) {
    var dropRect = getRect(dropId);
    if (!dropRect) {
      console.warn(`مكان الإفلات غير موجود: ${dropId}`);
      return;
    }
    console.log(`مكان الإفلات ${dropId}: left=${dropRect.left}, right=${dropRect.right}, top=${dropRect.top}, bottom=${dropRect.bottom}`);

    var hasDrag = dragsRects.some(function(dragItem) {
      var dragRect = dragItem.rect;
      var dragId = dragItem.id;

      if (usedDragIds.includes(dragId)) {
        console.log(`العنصر ${dragId} مستخدم بالفعل`);
        return false;
      }

      var cx = (dragRect.left + dragRect.right) / 2;
      var cy = (dragRect.top + dragRect.bottom) / 2;
      console.log(`عنصر السحب ${dragId}: مركز (x=${cx}, y=${cy})`);

      var isInside = (
        cx >= dropRect.left &&
        cx <= dropRect.right &&
        cy >= dropRect.top &&
        cy <= dropRect.bottom
      );

      console.log(`هل العنصر ${dragId} داخل ${dropId}؟ ${isInside}`);

      if (isInside) {
        usedDragIds.push(dragId);
        console.log(`العنصر ${dragId} تم إفلاته في ${dropId}`);
        return true;
      }
      return false;
    });

    if (hasDrag) {
      filledCount++;
      console.log(`مكان الإفلات ${dropId} مملوء`);
    } else {
      console.log(`مكان الإفلات ${dropId} غير مملوء`);
    }
  });

  console.log(`عدد أماكن الإفلات المملوءة: ${filledCount} من ${dragModelIds.length}`);
  console.log(`العناصر المستخدمة: ${usedDragIds.join(', ') || 'لا توجد عناصر مستخدمة'}`);

  var allFilled = (filledCount === dragModelIds.length);
  player.SetVar("allDropsExactlyFilled", allFilled);
  console.log(`allDropsExactlyFilled: ${allFilled}`);
}

// ربط الحدث بكل عنصر سحب
dragModelIds.forEach(function(dId) {
  var el = document.querySelector("[data-model-id='" + dId + "']");
  if (!el) {
    console.warn(`العنصر غير موجود: ${dId}`);
    return;
  }

  el.addEventListener("mouseup", function () {
    console.log(`حدث mouseup للعنصر: ${dId}`);
    setTimeout(checkDropsFilledAccurately, 100);
  });
});

// فحص أولي بعد وقت بسيط
setTimeout(checkDropsFilledAccurately, 200);




}

window.Script134 = function()
{
  var player = GetPlayer();

// أسماء تجريبية للعناصر القابلة للسحب والإفلات
var dragModelIds = [
  '6OAKVFie2lA',  // drag1
  '64hLxv8aSCc',  // drag2
  '5b7RMjQfUxQ',  // drag3
  '6TviEq8doiO',  // drag4
  //'6hwE4zaQ4bL',  // drag5
//  '60IRHKiYIaO',  // drag6
//  '5unDLHRojVI',  // drag7
//   '5gvUEWXZBMu',  // drag8
//   '6Kjrk3lhudc',  // drag9


];


// معرفات مناطق الإفلات
var dropModelIds = [
  '5xcWrvgYihV',  // drop1
  '6JzYcbHMIGi',  // drop2
  '6r11z9axNm8',  // drop3
 '5lao6nMgG5O',  // drop4
 '5amZOTlmqpi',  // drop5
 // '69jYa5W96Xj',  // drop6
 //  '6ExgiddKKEV',  // drop7
//   '6ixGXjk4Ii3',  // drop8
//   '5zTQ4tqsOdI',  // drop9

  


];

// دالة لجلب البُعد المكاني للعناصر
function getRect(id) {
  var el = document.querySelector("[data-model-id='" + id + "']");
  if (!el) {
    console.warn(`العنصر غير موجود في الـ DOM: ${id}`);
    return null;
  }
  return el.getBoundingClientRect();
}

// دالة التحقق من ملء كل أماكن الإفلات بإجابات
function checkDropsFilledAccurately() {
  console.log('بدء فحص checkDropsFilledAccurately');

  // جمع إحداثيات عناصر السحب
  var dragsRects = dragModelIds.map((id, index) => ({ id, rect: getRect(id) })).filter(item => item.rect);
  console.log(`عدد عناصر السحب الموجودة: ${dragsRects.length} من ${dragModelIds.length}`);
  dragsRects.forEach(item => {
    console.log(`عنصر السحب ${item.id}: left=${item.rect.left}, right=${item.rect.right}, top=${item.rect.top}, bottom=${item.rect.bottom}`);
  });

  if (dragsRects.length !== dragModelIds.length) {
    console.warn("بعض عناصر السحب غير موجودة في الـ DOM");
    player.SetVar("allDropsExactlyFilled", false);
    console.log(`allDropsExactlyFilled: false (بسبب نقص عناصر السحب)`);
    return;
  }

  var filledCount = 0;
  var usedDragIds = []; // تتبع العناصر المستخدمة

  dropModelIds.forEach(function(dropId) {
    var dropRect = getRect(dropId);
    if (!dropRect) {
      console.warn(`مكان الإفلات غير موجود: ${dropId}`);
      return;
    }
    console.log(`مكان الإفلات ${dropId}: left=${dropRect.left}, right=${dropRect.right}, top=${dropRect.top}, bottom=${dropRect.bottom}`);

    var hasDrag = dragsRects.some(function(dragItem) {
      var dragRect = dragItem.rect;
      var dragId = dragItem.id;

      if (usedDragIds.includes(dragId)) {
        console.log(`العنصر ${dragId} مستخدم بالفعل`);
        return false;
      }

      var cx = (dragRect.left + dragRect.right) / 2;
      var cy = (dragRect.top + dragRect.bottom) / 2;
      console.log(`عنصر السحب ${dragId}: مركز (x=${cx}, y=${cy})`);

      var isInside = (
        cx >= dropRect.left &&
        cx <= dropRect.right &&
        cy >= dropRect.top &&
        cy <= dropRect.bottom
      );

      console.log(`هل العنصر ${dragId} داخل ${dropId}؟ ${isInside}`);

      if (isInside) {
        usedDragIds.push(dragId);
        console.log(`العنصر ${dragId} تم إفلاته في ${dropId}`);
        return true;
      }
      return false;
    });

    if (hasDrag) {
      filledCount++;
      console.log(`مكان الإفلات ${dropId} مملوء`);
    } else {
      console.log(`مكان الإفلات ${dropId} غير مملوء`);
    }
  });

  console.log(`عدد أماكن الإفلات المملوءة: ${filledCount} من ${dragModelIds.length}`);
  console.log(`العناصر المستخدمة: ${usedDragIds.join(', ') || 'لا توجد عناصر مستخدمة'}`);

  var allFilled = (filledCount === dragModelIds.length);
  player.SetVar("allDropsExactlyFilled", allFilled);
  console.log(`allDropsExactlyFilled: ${allFilled}`);
}

// ربط الحدث بكل عنصر سحب
dragModelIds.forEach(function(dId) {
  var el = document.querySelector("[data-model-id='" + dId + "']");
  if (!el) {
    console.warn(`العنصر غير موجود: ${dId}`);
    return;
  }

  el.addEventListener("mouseup", function () {
    console.log(`حدث mouseup للعنصر: ${dId}`);
    setTimeout(checkDropsFilledAccurately, 100);
  });
});

// فحص أولي بعد وقت بسيط
setTimeout(checkDropsFilledAccurately, 200);




}

window.Script135 = function()
{
  var player = GetPlayer();

// أسماء تجريبية للعناصر القابلة للسحب والإفلات
var dragModelIds = [
  '6OAKVFie2lA',  // drag1
  '64hLxv8aSCc',  // drag2
  '5b7RMjQfUxQ',  // drag3
  '6TviEq8doiO',  // drag4
  //'6hwE4zaQ4bL',  // drag5
//  '60IRHKiYIaO',  // drag6
//  '5unDLHRojVI',  // drag7
//   '5gvUEWXZBMu',  // drag8
//   '6Kjrk3lhudc',  // drag9


];


// معرفات مناطق الإفلات
var dropModelIds = [
  '5xcWrvgYihV',  // drop1
  '6JzYcbHMIGi',  // drop2
  '6r11z9axNm8',  // drop3
 '5lao6nMgG5O',  // drop4
 '5amZOTlmqpi',  // drop5
 // '69jYa5W96Xj',  // drop6
 //  '6ExgiddKKEV',  // drop7
//   '6ixGXjk4Ii3',  // drop8
//   '5zTQ4tqsOdI',  // drop9

  


];

// دالة لجلب البُعد المكاني للعناصر
function getRect(id) {
  var el = document.querySelector("[data-model-id='" + id + "']");
  if (!el) {
    console.warn(`العنصر غير موجود في الـ DOM: ${id}`);
    return null;
  }
  return el.getBoundingClientRect();
}

// دالة التحقق من ملء كل أماكن الإفلات بإجابات
function checkDropsFilledAccurately() {
  console.log('بدء فحص checkDropsFilledAccurately');

  // جمع إحداثيات عناصر السحب
  var dragsRects = dragModelIds.map((id, index) => ({ id, rect: getRect(id) })).filter(item => item.rect);
  console.log(`عدد عناصر السحب الموجودة: ${dragsRects.length} من ${dragModelIds.length}`);
  dragsRects.forEach(item => {
    console.log(`عنصر السحب ${item.id}: left=${item.rect.left}, right=${item.rect.right}, top=${item.rect.top}, bottom=${item.rect.bottom}`);
  });

  if (dragsRects.length !== dragModelIds.length) {
    console.warn("بعض عناصر السحب غير موجودة في الـ DOM");
    player.SetVar("allDropsExactlyFilled", false);
    console.log(`allDropsExactlyFilled: false (بسبب نقص عناصر السحب)`);
    return;
  }

  var filledCount = 0;
  var usedDragIds = []; // تتبع العناصر المستخدمة

  dropModelIds.forEach(function(dropId) {
    var dropRect = getRect(dropId);
    if (!dropRect) {
      console.warn(`مكان الإفلات غير موجود: ${dropId}`);
      return;
    }
    console.log(`مكان الإفلات ${dropId}: left=${dropRect.left}, right=${dropRect.right}, top=${dropRect.top}, bottom=${dropRect.bottom}`);

    var hasDrag = dragsRects.some(function(dragItem) {
      var dragRect = dragItem.rect;
      var dragId = dragItem.id;

      if (usedDragIds.includes(dragId)) {
        console.log(`العنصر ${dragId} مستخدم بالفعل`);
        return false;
      }

      var cx = (dragRect.left + dragRect.right) / 2;
      var cy = (dragRect.top + dragRect.bottom) / 2;
      console.log(`عنصر السحب ${dragId}: مركز (x=${cx}, y=${cy})`);

      var isInside = (
        cx >= dropRect.left &&
        cx <= dropRect.right &&
        cy >= dropRect.top &&
        cy <= dropRect.bottom
      );

      console.log(`هل العنصر ${dragId} داخل ${dropId}؟ ${isInside}`);

      if (isInside) {
        usedDragIds.push(dragId);
        console.log(`العنصر ${dragId} تم إفلاته في ${dropId}`);
        return true;
      }
      return false;
    });

    if (hasDrag) {
      filledCount++;
      console.log(`مكان الإفلات ${dropId} مملوء`);
    } else {
      console.log(`مكان الإفلات ${dropId} غير مملوء`);
    }
  });

  console.log(`عدد أماكن الإفلات المملوءة: ${filledCount} من ${dragModelIds.length}`);
  console.log(`العناصر المستخدمة: ${usedDragIds.join(', ') || 'لا توجد عناصر مستخدمة'}`);

  var allFilled = (filledCount === dragModelIds.length);
  player.SetVar("allDropsExactlyFilled", allFilled);
  console.log(`allDropsExactlyFilled: ${allFilled}`);
}

// ربط الحدث بكل عنصر سحب
dragModelIds.forEach(function(dId) {
  var el = document.querySelector("[data-model-id='" + dId + "']");
  if (!el) {
    console.warn(`العنصر غير موجود: ${dId}`);
    return;
  }

  el.addEventListener("mouseup", function () {
    console.log(`حدث mouseup للعنصر: ${dId}`);
    setTimeout(checkDropsFilledAccurately, 100);
  });
});

// فحص أولي بعد وقت بسيط
setTimeout(checkDropsFilledAccurately, 200);




}

window.Script136 = function()
{
  var player = GetPlayer();

// أسماء تجريبية للعناصر القابلة للسحب والإفلات
var dragModelIds = [
  '6OAKVFie2lA',  // drag1
  '64hLxv8aSCc',  // drag2
  '5b7RMjQfUxQ',  // drag3
  '6TviEq8doiO',  // drag4
  //'6hwE4zaQ4bL',  // drag5
//  '60IRHKiYIaO',  // drag6
//  '5unDLHRojVI',  // drag7
//   '5gvUEWXZBMu',  // drag8
//   '6Kjrk3lhudc',  // drag9


];


// معرفات مناطق الإفلات
var dropModelIds = [
  '5xcWrvgYihV',  // drop1
  '6JzYcbHMIGi',  // drop2
  '6r11z9axNm8',  // drop3
 '5lao6nMgG5O',  // drop4
 '5amZOTlmqpi',  // drop5
 // '69jYa5W96Xj',  // drop6
 //  '6ExgiddKKEV',  // drop7
//   '6ixGXjk4Ii3',  // drop8
//   '5zTQ4tqsOdI',  // drop9

  


];

// دالة لجلب البُعد المكاني للعناصر
function getRect(id) {
  var el = document.querySelector("[data-model-id='" + id + "']");
  if (!el) {
    console.warn(`العنصر غير موجود في الـ DOM: ${id}`);
    return null;
  }
  return el.getBoundingClientRect();
}

// دالة التحقق من ملء كل أماكن الإفلات بإجابات
function checkDropsFilledAccurately() {
  console.log('بدء فحص checkDropsFilledAccurately');

  // جمع إحداثيات عناصر السحب
  var dragsRects = dragModelIds.map((id, index) => ({ id, rect: getRect(id) })).filter(item => item.rect);
  console.log(`عدد عناصر السحب الموجودة: ${dragsRects.length} من ${dragModelIds.length}`);
  dragsRects.forEach(item => {
    console.log(`عنصر السحب ${item.id}: left=${item.rect.left}, right=${item.rect.right}, top=${item.rect.top}, bottom=${item.rect.bottom}`);
  });

  if (dragsRects.length !== dragModelIds.length) {
    console.warn("بعض عناصر السحب غير موجودة في الـ DOM");
    player.SetVar("allDropsExactlyFilled", false);
    console.log(`allDropsExactlyFilled: false (بسبب نقص عناصر السحب)`);
    return;
  }

  var filledCount = 0;
  var usedDragIds = []; // تتبع العناصر المستخدمة

  dropModelIds.forEach(function(dropId) {
    var dropRect = getRect(dropId);
    if (!dropRect) {
      console.warn(`مكان الإفلات غير موجود: ${dropId}`);
      return;
    }
    console.log(`مكان الإفلات ${dropId}: left=${dropRect.left}, right=${dropRect.right}, top=${dropRect.top}, bottom=${dropRect.bottom}`);

    var hasDrag = dragsRects.some(function(dragItem) {
      var dragRect = dragItem.rect;
      var dragId = dragItem.id;

      if (usedDragIds.includes(dragId)) {
        console.log(`العنصر ${dragId} مستخدم بالفعل`);
        return false;
      }

      var cx = (dragRect.left + dragRect.right) / 2;
      var cy = (dragRect.top + dragRect.bottom) / 2;
      console.log(`عنصر السحب ${dragId}: مركز (x=${cx}, y=${cy})`);

      var isInside = (
        cx >= dropRect.left &&
        cx <= dropRect.right &&
        cy >= dropRect.top &&
        cy <= dropRect.bottom
      );

      console.log(`هل العنصر ${dragId} داخل ${dropId}؟ ${isInside}`);

      if (isInside) {
        usedDragIds.push(dragId);
        console.log(`العنصر ${dragId} تم إفلاته في ${dropId}`);
        return true;
      }
      return false;
    });

    if (hasDrag) {
      filledCount++;
      console.log(`مكان الإفلات ${dropId} مملوء`);
    } else {
      console.log(`مكان الإفلات ${dropId} غير مملوء`);
    }
  });

  console.log(`عدد أماكن الإفلات المملوءة: ${filledCount} من ${dragModelIds.length}`);
  console.log(`العناصر المستخدمة: ${usedDragIds.join(', ') || 'لا توجد عناصر مستخدمة'}`);

  var allFilled = (filledCount === dragModelIds.length);
  player.SetVar("allDropsExactlyFilled", allFilled);
  console.log(`allDropsExactlyFilled: ${allFilled}`);
}

// ربط الحدث بكل عنصر سحب
dragModelIds.forEach(function(dId) {
  var el = document.querySelector("[data-model-id='" + dId + "']");
  if (!el) {
    console.warn(`العنصر غير موجود: ${dId}`);
    return;
  }

  el.addEventListener("mouseup", function () {
    console.log(`حدث mouseup للعنصر: ${dId}`);
    setTimeout(checkDropsFilledAccurately, 100);
  });
});

// فحص أولي بعد وقت بسيط
setTimeout(checkDropsFilledAccurately, 200);




}

window.Script137 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script138 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script139 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script140 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script141 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script142 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script143 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script144 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script145 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script146 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script147 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script148 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script149 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script150 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script151 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script152 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script153 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script154 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script155 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script156 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script157 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script158 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script159 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script160 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script161 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script162 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script163 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script164 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script165 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script166 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script167 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script168 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script169 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script170 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script171 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script172 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script173 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script174 = function()
{
  const correct = document.querySelector('');
const incorrect = document.querySelector('');
if (correct) correct.style.display = "none";
if (incorrect) incorrect.style.display = "none";
}

window.Script175 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script176 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script177 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script178 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script179 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script180 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script181 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script182 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script183 = function()
{
  (function waitForElement() {
  var el = document.querySelector('[data-acc-text="Incorrect"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();



(function waitForElement() {
  var el = document.querySelector('[data-acc-text="Correct"]');
  if (el) {
    el.style.display = "none";
  } else {
    setTimeout(waitForElement, 100);
  }
})();

}

window.Script184 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script185 = function()
{
  const player = GetPlayer();
const element = document.documentElement;
function toggleFullscreen() {
  if (!document.fullscreenElement && 
      !document.webkitFullscreenElement && 
      !document.msFullscreenElement) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    player.SetVar("isFullscreen", true);
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    player.SetVar("isFullscreen", false);
  }
}
toggleFullscreen();
}

window.Script186 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

window.Script187 = function()
{
  if( window.cssPatchWebObject !== "done") {
  style = document.createElement('style');
  style.textContent = `
    .webobject {
      width:  100% !important;
      height: 100% !important;
      transform: none !important;
     };`

  document.body.appendChild(style);
  window.cssPatchWebObject = "done";
}
}

};
