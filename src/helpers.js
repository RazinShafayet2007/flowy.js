function id(selector) {
  const el = document.querySelector(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);

  const events = [
    "click",
    "dblclick",
    "mouseover",
    "mouseout",
    "mousedown",
    "mouseup",
    "mouseenter",
    "mouseleave",
    "contextmenu",
    "keydown",
    "keyup",
    "focus",
    "blur"
  ];

  const api = {};

  events.forEach(eventName => {
    api[eventName] = function(...fns) {
      el.addEventListener(eventName, e => {
        fns.forEach(fn => fn(el, e));
      });
      return api;
    };
  });

  return api;
}

function classSelector(className) {
  const selector = className.startsWith('.') ? className : '.' + className;
  const els = document.querySelectorAll(selector);

  if (!els.length) throw new Error(`Elements not found for class: ${className}`);

  const events = [
    "click",
    "dblclick",
    "mouseover",
    "mouseout",
    "mousedown",
    "mouseup",
    "mouseenter",
    "mouseleave",
    "contextmenu",
    "keydown",
    "keyup",
    "focus",
    "blur"
  ];

  const api = {};

  events.forEach(eventName => {
    api[eventName] = function(...fns) {
      els.forEach(el => {
        el.addEventListener(eventName, e => {
          fns.forEach(fn => fn(el, e));
        });
      });
      return api;
    };
  });

  return api;
}

function bg(value) {
  const fn = el => el.style.backgroundColor = value;
  fn.property = "backgroundColor";
  fn.value = value;
  return fn;
}

function color(value) {
  const fn = el => el.style.color = value;
  fn.property = "color";
  fn.value = value;
  return fn;
}

function clearStyle(property) {
  return el => {
    el.style[property] = "";
  };
}

function text(value) {
  return el => el.textContent = value;
}

function log(message) {
  return function(el) {
    if (message !== undefined) {
      console.log(message);
    } else {
      console.log(el);
    }
  }
}

function toggle(...styleFns) {
  return function(el) {
    styleFns.forEach(fn => {
      const property = fn.property;
      const value = fn.value;
      if (!property || value === undefined) {
        throw new Error("toggle() expects style functions with .property and .value");
      }
      const current = el.style[property];
      el.style[property] = (current === value) ? "" : value;
    });
  };
}

export { id, classSelector, bg, color, text, log, toggle, clearStyle };
