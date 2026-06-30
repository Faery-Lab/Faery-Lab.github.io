//This file is responsible for building the Nav Bar and injecting it into the page.
//The configuration of icons and labels is different for each page, thus it must be capable of restructuring itself based on which page the user is on.

//Initializing the variables this way (as inline variables) allows for using CSS selectors, like :root[style*="--variable: mode;"] #Nav
window.onload = propose("--Nav_Hover", false);
window.onload = propose("--Shade_Button_Hover", false);
window.onload = propose("--Shade_Open", false);
window.onload = propose("--Shade_Locked", false);

//The Nav Bar and icon prefabs.
//Note that line feeds must be escaped with '\'
document.write('\
\
<table id="Nav" onmouseenter="mouseEnterShade()" onmouseleave="mouseLeaveShade()">\
    <tr id="Nav_Hotbar">\
        <!-- Current Page-->\
        <td class="Nav_Spacer_Small"></td>\
        <td id="Nav_Current_Page_Icon" class="Nav_Icon">\
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_Home" /></svg>\
        </td>\
        <td class="Nav_Spacer_Small"></td>\
        <td id="Nav_Current_Page_Label"><span>HOME</span></td>\
\
        <td id="Nav_Spacer_Core" class="Nav_Spacer_Small"></td>\
\
        <!-- Other Pages-->\
        <td id="Nav_Alternates_Icon_1" class="Nav_Icon" onclick="linkAlternate1()">\
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_Projects" /></svg>\
        </td>\
        <td class="Nav_Spacer_Small"></td>\
        <td id="Nav_Alternates_Icon_2" class="Nav_Icon" onclick="linkAlternate2()">\
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_About" /></svg>\
        </td>\
\
        <td class="Nav_Spacer_Medium"></td>\
\
        <!-- Shade Toggles-->\
        <td id="Nav_Shade_Button" class="Nav_Icon" onmouseenter="mouseEnterShadeButton()" onmouseleave="mouseLeaveShadeButton()" onclick="toggleShade()">\
            <svg id="Nav_Shade_Default" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_Shade_Button" /></svg>\
            <svg id="Nav_Shade_Down" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_Down" /></svg>\
            <svg id="Nav_Shade_Up" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_Up" /></svg>\
        </td>\
\
        <td class="Nav_Spacer_Small"></td>\
    </tr>\
    <tr id="Nav_Dropdown">\
        <td id="Nav_Alternates_Holder">\
            <ul>\
                <li id="Nav_Alternates_Item_1"  class="Nav_Alternates" onclick="linkAlternate1()">\
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_Projects" /></svg>\
                    <span>Projects</span>\
                </li>\
                <li id="Nav_Alternates_Item_2" class="Nav_Alternates" onclick="linkAlternate2()">\
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_About" /></svg>\
                    <span>About</span>\
                </li>\
                <li id="Nav_Alternates_Item_3" class="Nav_Alternates" onclick="displaySettings()">\
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><use href="#Nav_Icon_About" /></svg>\
                    <span>Settings</span>\
                </li>\
            </ul>\
        </td>\
    </tr>\
</table>\
\
<!-- Icon Prefabs-->\
<svg display="none" xmlns="http://www.w3.org/2000/svg">\
    <defs>\
\
        <g id="Nav_Icon_Home">\
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>\
            <polyline points="9 22 9 12 15 12 15 22"></polyline>\
        </g>\
\
        <g id="Nav_Icon_Projects">\
            <polyline points="16 18 22 12 16 6"></polyline>\
            <polyline points="8 6 2 12 8 18"></polyline>\
        </g>\
\
        <g id="Nav_Icon_About">\
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>\
            <circle cx="12" cy="7" r="4"></circle>\
        </g>\
\
        <g id="Nav_Icon_Settings">\
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>\
            <circle cx="12" cy="12" r="3"></circle>\
        </g>\
\
        <g id="Nav_Icon_Shade_Button">\
            <line x1="4" y1="12" x2="20" y2="12"></line>\
            <line x1="4" y1="6" x2="20" y2="6"></line>\
            <line x1="4" y1="18" x2="20" y2="18"></line>\
        </g>\
\
        <g id="Nav_Icon_Down">\
            <polyline points="6 9 12 15 18 9"></polyline>\
        </g>\
\
        <g id="Nav_Icon_Up">\
            <polyline points="18 15 12 9 6 15"></polyline>\
        </g>\
\
    </defs>\
</svg>\
');

// For now, show the 'More coming soon' toast if the user presses a link button.
function linkAlternate1() { showNotification(); }
function linkAlternate2() { showNotification(); }
function displaySettings() { showNotification(); }


//This is called when the user is hovering over the nav bar.
function mouseEnterShade() {
   propose("--Nav_Hover", true);
   propose("--Shade_Open", true);
}
//This is called when the user is no longer hovering over the nav bar, to prevent it from immediately re-opening if the shade button was pressed.
function mouseLeaveShade() {
   propose("--Nav_Hover", false);
   if (document.documentElement.style.getPropertyValue("--Shade_Locked") == "false") {
      propose("--Shade_Open", false);
   }
   //This prevents the shade from flicking open and closed as the user's mouse leaves the shade button after clicking to close.
   else if (document.documentElement.style.getPropertyValue("--Shade_Open") == "false") {
       propose("--Shade_Locked", false);
   }
}
//This is called when the user is hovering over the shade button.
function mouseEnterShadeButton() {
   propose("--Shade_Button_Hover", true);
   if (document.documentElement.style.getPropertyValue("--Shade_Locked") == "false") {
      propose("--Shade_Open", false);
   }
}
//This is called when the user presses the shade button.
function toggleShade() {
   if (document.documentElement.style.getPropertyValue("--Shade_Open") == "true") {
      propose("--Shade_Open", false);
      propose("--Shade_Locked", true);
   }
   else {
      propose("--Shade_Open", true);
      propose("--Shade_Locked", true);
   }
}
//This is called when the user is no longer hovering over the shade button.
function mouseLeaveShadeButton() {
   propose("--Shade_Button_Hover", false);
   if (document.documentElement.style.getPropertyValue("--Shade_Locked") == "false") {
      mouseEnterShade();
   }
}

//Nav Feature Highlight - A debugging tool for showcasing Nav Bar features. Can be enabled/disabled via LF_Style.CSS.
if (getComputedStyle(document.documentElement).getPropertyValue("--Nav_Feature_Highlight") == "true") {
   //Turn the background of the nav shade red if it is in auto-open mode
   var css = ":root[style*='--Nav_Hover: true;']:not([style*='--Shade_Button_Hover: true;'], [style*='--Shade_Open: false;'], [style*='--Shade_Locked: true;']) #Nav, :root[style*='--Shade_Locked: true;']:not([style*='--Shade_Open: false;']) #Nav { background-color: hsl(0, 25%, 70%) !important; }";
   //Turn the background of the nav bar purple when hovering over the shade button, with the shade not being locked.
   css += ":root[style*='--Shade_Button_Hover: true;']:not([style*='--Shade_Locked: true;']) #Nav { background-color: hsl(280, 25%, 70%) !important; }";
   //Turn the background of the nav shade green if it is locked open
   css += ":root[style*='--Shade_Locked: true;']:not([style*='--Shade_Open: false;']) #Nav { background-color: hsl(125, 25%, 70%) !important; }";
   //Turn the background of the nav shade blue when the shade is locked closed, waiting for the user to stop hovering over the nav bar before resuming auto-open.
   css += ":root[style*='--Shade_Locked: true;']:not([style*='--Shade_Open: true;']) #Nav { background-color: hsl(190, 25%, 70%) !important; }";
   var head = document.head || document.getElementsByTagName('head')[0], style = document.createElement('style');
   head.appendChild(style);
   style.appendChild(document.createTextNode(css));
}