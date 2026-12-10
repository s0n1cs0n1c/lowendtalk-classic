// ==UserScript==
// @name         LowEndTalk Classic UI
// @namespace    https://lowendtalk.com/
// @version      1.3.17
// @description  Brings back the old "lowendnew" LowEndTalk theme (pre-Dec 2026) by swapping the new theme's CSS for the archived original. Phones get the old mobile theme.
// @match        https://lowendtalk.com/*
// @match        https://www.lowendtalk.com/*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==
function letClassicReport(err) {
    try { console.error('[LowEndTalk Classic]', err); } catch (e) {  }
    const show = () => { if (document.documentElement) document.documentElement.classList.add('let-classic-ready'); };
    if (document.readyState !== 'loading') show(); else document.addEventListener('DOMContentLoaded', show);
}
try { (function () {
    'use strict';
    if (document.documentElement && document.documentElement.hasAttribute('data-let-classic')) return;
    if (document.documentElement) document.documentElement.setAttribute('data-let-classic', '');
    else new MutationObserver((m, o) => { if (document.documentElement) { document.documentElement.setAttribute('data-let-classic', ''); o.disconnect(); } }).observe(document, { childList: true });
    const BASE_CSS = `@charset "UTF-8";.clearfix::after{content: '';display: table;clear: both}
html, body, div, span, applet, object, iframe, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, abbr, acronym, address, big, cite, code, del, dfn, em, font, img, ins, kbd, q, s, samp, small, strike, sub, sup, tt, var, dl, dt, dd, ol, ul, li, fieldset, form, label, legend, table, caption, tbody, tfoot, thead, tr, th, td{margin: 0;padding: 0;border: 0;outline: 0;font-weight: inherit;font-style: inherit;font-size: 100%;font-family: inherit;vertical-align: baseline}
body{line-height: 1;color: #000;background: #fff}
ol, ul{list-style: none}
table{border-collapse: separate;border-spacing: 0}
blockquote:before, blockquote:after, q:before, q:after{content: ""}
blockquote, q{quotes: "" ""}
.textarea-autosize{-webkit-transition: height 0.1s ease;transition: height 0.1s ease;resize: none !important}
[disabled]{opacity: 0.50;pointer-events: none}
.Row{margin: auto;width: 1020px}
.ContentColumn{margin: 0 0 0 230px}
body.NoPanel #Panel, body.Entry #Panel, body.Conversations.add #Panel, body.Vanilla.Post #Panel{display: none}
body.NoPanel #Content, body.Conversations.add #Content, body.Vanilla.Post #Content{width: auto;margin: 0}
body.NoPanel #Content{margin: auto}
body.NarrowForm #Content{max-width: 700px}
body.Entry #Content{float: none;margin: 0 auto;max-width: 600px}
body{color: #000;font-family: 'lucida grande', 'Lucida Sans Unicode', tahoma, sans-serif;font-size: 75%;font-size: small;line-height: 1.5em;background: #fff;margin: 0;padding: 0}
#Body{zoom: 1}
#Body:after{visibility: hidden;display: block;content: "";clear: both;height: 0}
.Invisible{opacity: 0}
.ClearFix:after{visibility: hidden;display: block;font-size: 0;content: " ";clear: both;height: 0}
.ClearFix{display: inline-table}
* html .ClearFix{height: 1%}
.ClearFix{display: block}
.nowrap{white-space: nowrap}
.Center{text-align: center}
.Right{text-align: right}
h1, h2, h3, h4, h5, h6{font-family: "Helvetica Neue", Helvetica, arial, sans-serif;font-weight: bold;margin: 5px 0}
p{margin: 5px 0}
.P{margin: 5px 0}
h1{font-size: 140%}
h2{font-size: 120%}
h3{font-size: 110%}
h4{font-size: 110%;color: #484;font-weight: bold;margin: 0;padding: 0 0 1px}
h5{font-size: 100%}
a{text-decoration: none;color: #1e79a7}
a:hover, a.TextColor:hover, a:hover .TextColor{color: #ff0084}
a.TextColor, a .TextColor{color: #000}
img.Thumbnail{max-height: 300px;max-width: 100px;float: left;margin: 0 16px 0 0}
input.DateBox, input.InputBox, input.SmallInput, textarea{font-family: 'lucida grande', 'Lucida Sans Unicode', tahoma, sans-serif;color: #333;font-size: 15px;padding: 3px;margin: 0;width: 250px;background: #fff;border: 1px solid #999;border: 1px solid rgba(0, 0, 0, 0.4)}
.PasswordStrength{width: 250px}
.ui-datepicker{width: 17em;padding: 2px 20px 2px 10px;display: none;background: #e6e6e6;background: rgba(255, 255, 255, 0.9);border: 1px solid #999;border: 1px solid rgba(0, 0, 0, 0.4)}
.ui-datepicker .ui-datepicker-header{position: relative;padding: .2em 0}
.ui-datepicker .ui-datepicker-prev, .ui-datepicker .ui-datepicker-next{position: absolute;top: 2px;width: 1.8em;height: 1.8em}
.ui-datepicker .ui-datepicker-prev-hover, .ui-datepicker .ui-datepicker-next-hover{top: 1px}
.ui-datepicker .ui-datepicker-prev{left: 2px}
.ui-datepicker .ui-datepicker-next{right: 2px}
.ui-datepicker .ui-datepicker-prev-hover{left: 1px}
.ui-datepicker .ui-datepicker-next-hover{right: 1px}
.ui-datepicker .ui-datepicker-prev span, .ui-datepicker .ui-datepicker-next span{display: block;position: absolute;left: 50%;margin-left: -8px;top: 50%;margin-top: -8px}
.ui-datepicker .ui-datepicker-title{margin: 0 2.3em;line-height: 1.8em;text-align: center}
.ui-datepicker .ui-datepicker-title select{font-size: 1em;margin: 1px 0}
.ui-datepicker select.ui-datepicker-month-year{width: 100%}
.ui-datepicker select.ui-datepicker-month, .ui-datepicker select.ui-datepicker-year{width: 49%}
.ui-datepicker table{width: 100%;font-size: .9em;border-collapse: collapse;margin: 0 0 .4em}
.ui-datepicker th{padding: .7em .3em;text-align: center;font-weight: bold;border: 0}
.ui-datepicker td{border: 0;padding: 1px}
.ui-datepicker td span, .ui-datepicker td a{display: block;padding: .2em;text-align: right;text-decoration: none}
.ui-datepicker .ui-datepicker-buttonpane{background-image: none;margin: .7em 0 0 0;padding: 0 .2em;border-left: 0;border-right: 0;border-bottom: 0}
.ui-datepicker .ui-datepicker-buttonpane button{float: right;margin: .5em .2em .4em;cursor: pointer;padding: .2em .6em .3em .6em;width: auto;overflow: visible}
.ui-datepicker .ui-datepicker-buttonpane button.ui-datepicker-current{float: left}
.ui-datepicker.ui-datepicker-multi{width: auto}
.ui-datepicker-multi .ui-datepicker-group{float: left}
.ui-datepicker-multi .ui-datepicker-group table{width: 95%;margin: 0 auto .4em}
.ui-datepicker-multi-2 .ui-datepicker-group{width: 50%}
.ui-datepicker-multi-3 .ui-datepicker-group{width: 33.3%}
.ui-datepicker-multi-4 .ui-datepicker-group{width: 25%}
.ui-datepicker-multi .ui-datepicker-group-last .ui-datepicker-header, .ui-datepicker-multi .ui-datepicker-group-middle .ui-datepicker-header{border-left-width: 0}
.ui-datepicker-multi .ui-datepicker-buttonpane{clear: left}
.ui-datepicker-row-break{clear: both;width: 100%;font-size: 0}
.ui-datepicker-rtl{direction: rtl}
.ui-datepicker-rtl .ui-datepicker-prev{right: 2px;left: auto}
.ui-datepicker-rtl .ui-datepicker-next{left: 2px;right: auto}
.ui-datepicker-rtl .ui-datepicker-prev:hover{right: 1px;left: auto}
.ui-datepicker-rtl .ui-datepicker-next:hover{left: 1px;right: auto}
.ui-datepicker-rtl .ui-datepicker-buttonpane{clear: right}
.ui-datepicker-rtl .ui-datepicker-buttonpane button{float: left}
.ui-datepicker-rtl .ui-datepicker-buttonpane button.ui-datepicker-current, .ui-datepicker-rtl .ui-datepicker-group{float: right}
.ui-datepicker-rtl .ui-datepicker-group-last .ui-datepicker-header, .ui-datepicker-rtl .ui-datepicker-group-middle .ui-datepicker-header{border-right-width: 0;border-left-width: 1px}
textarea.TextBox{width: 500px;height: 100px;min-height: 100px}
.TextBoxWrapper{width: auto;padding-right: 8px}
.TextBoxWrapper textarea, .TextBoxWrapper input:not([type=radio]):not([type=checkbox]){width: 100%}
.TextBoxWrapper .PasswordStrength{width: 100%}
#Popup textarea.TextBox{width: 100%}
input.SmallInput, input.InputBox{padding: 6px 3px}
input.SmallInput:focus, input.InputBox:focus, textarea:focus{background: #ffe}
input.BigInput{width: 100%}
textarea{line-height: 128%}
select{font-family: arial;font-size: 14px;color: #222;margin: 0;padding: 3px}
a.Button, .Button{cursor: pointer;font-size: 11px;padding: 4px;background: #f8f8f8;background:-webkit-gradient(linear, center bottom, center top, from(#cccccc), to(#ffffff));background:-moz-linear-gradient(top, #ffffff, #cccccc);-pie-background:linear-gradient(top, #ffffff, #cccccc);background:linear-gradient(top, #ffffff, #cccccc);color: #02475A;text-shadow: 0 1px 0 #fff;border: 1px solid #999;border-radius: 3px;-moz-border-radius: 3px;-webkit-border-radius: 3px;box-shadow: 0px 0px 2px #999;-moz-box-shadow: 0px 0px 2px #999;-webkit-box-shadow: 0px 0px 2px #999;white-space: nowrap}
input.Button{font-size: 14px;font-weight: bold}
.Button:hover{color: #111}
.Button:focus{background: #eee}
.Buttons{margin-top: 10px}
.Button.Disabled{opacity: .5}
div.FileUpload .CurrentImage{display: block;margin: 5px 0;max-width: 100%}
.NavLabel{font-weight: bold;margin-right: 4px}
.NavBar > .Button{border-radius: 0;border-right-width: 0}
.NavBar > .Button:first-child{border-radius: 2px 0 0 2px}
.NavBar > .Button:last-child{border-radius: 0 2px 2px 0;border-right-width: 1px}
.Button.Active, .ButtonGroup.Open .Button.Handle, .Button:focus, .Button:active{border-color: #aaa;color: #333;background: #f7f7f7}
.Button.FileInput > input{position: absolute;top: 0;right: 0;margin: 0;border: solid transparent;border-width: 0 0 100px 200px;opacity: 0;filter: alpha(opacity=0);-webkit-transform: translate(-300px, 0) scale(4);-ms-transform: translate(-300px, 0) scale(4);transform: translate(-300px, 0) scale(4);direction: ltr;cursor: pointer}
.Button.FileInput{position: relative;overflow: hidden}
.BigButton{display: block;text-align: center;margin: 3px 0px 10px auto;font-size: 15px;font-weight: bold;padding: 8px 10px}
.Buttons{margin-top: 10px}
.Buttons-Confirm{text-align: center}
.Buttons-Confirm .Button{min-width: 65px}
.NavButton{color: #333;display: inline-block;cursor: pointer;font-size: 13px;line-height: 16px;font-weight: bold;padding: 5px 8px;border: 1px solid #999;border-radius: 2px;white-space: nowrap;background-color: #fdfdfd}
.ButtonGroup.Open .NavButton.Handle{color: #333;background: #eee}
.ButtonGroup.Multi > .NavButton:first-child, .ButtonGroup.Multi > .Button:first-child{border-top-right-radius: 0;border-bottom-right-radius: 0}
.ButtonGroup.Multi > .NavButton.Handle, .ButtonGroup.Multi > .Button.Handle{border-top-left-radius: 0;border-bottom-left-radius: 0;border-left: 0}
.NavButton.Handle .Sprite, .Button.Handle .Sprite{display: inline-block;border-style: solid;border-width: 4px;border-color: #000 transparent transparent transparent;position: relative;top: 2px;margin: 0;height: initial;width: initial;vertical-align: middle}
.ButtonGroup.Big .NavButton.Handle .Sprite, .ButtonGroup.Big .Button.Handle .Sprite{top: 0}
.ButtonGroup{position: relative;display: inline-block}
.ButtonGroup .Dropdown{display: none;font-size: 12px;position: absolute;top: 100%;left: 0;margin-top: 1px;z-index: 100}
.ButtonGroup.DropRight .Dropdown{right: 0;left: auto}
#Panel .ButtonGroup .Dropdown{right: 0}
.ProfileOptions .ButtonGroup .Dropdown{left: auto;right: 0}
.ButtonGroup.Open .Dropdown{display: block}
.ButtonGroup.Big .NavButton, .ButtonGroup.Big .Button{font-size: 15px;padding: 8px;text-align: center}
.ButtonGroup.Big{display: block;white-space: nowrap}
#Panel .ButtonGroup.Big > .NavButton:first-child, #Panel .ButtonGroup.Big > .Button:first-child{width: 78%}
.ActivateSlider{display: inline-block;background: #bbb;box-shadow: 0 10px 30px #333 inset;box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5) inset;border: solid 1px #ccc;width: 125px;border-radius: 4px;padding: 1px;position: relative}
.ActivateSlider-Active{text-align: right}
.Gloss{font-size: 80%;font-weight: normal;color: #666}
.Loading{height: 100px;padding: 0 20px;background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat}
.Progress{padding: 10px 40px 10px 0;background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat}
.TinyProgress{padding: 10px 40px 10px 0;background: url("https://i.vgy.me/SIPcZX.gif") center center no-repeat}
.InProgress{opacity: .5;cursor: progress;pointer-events: none}
.Conversations .Deleted{text-decoration: line-through}
.Deleted{background: #f5f5f5;border: 1px solid #ddd;margin: 10px 0 0;padding: 6px 10px;border-radius: 3px}
span.Warning, div.Warning{background: #fee;border: 2px solid #fbb;color: #d00;padding: 6px 8px;margin: 10px 0;border-radius: 2px}
.Count{background-color: #444;background-color: rgba(0, 0, 0, 0.6);border-radius: 3px;color: #fff;font-size: 80%;font-weight: normal;padding: 1px .8ex}
.Alert{font-size: 80%;background: #d00;color: #fff;padding: 1px 3px;border-radius: .5ex}
.Alert a{color: #fff}
.Alert a:hover{text-decoration: underline}
.Info{font-size: 13px;background: #fafafa;border: 2px solid #eee;border: 2px solid rgba(0, 0, 0, 0.1);color: #888;border-radius: 2px;padding: 6px 8px;margin: 10px 0}
.Info strong{font-weight: bold}
.BreadcrumbWrap{clear: both;line-height: 2.4;font-size: 12px}
#PagerLess{border-radius-topright: 2px;border-radius-topleft: 2px;margin-bottom: 1px;text-align: left}
.MorePager{text-align: right}
.MorePager a.Loading{border: 0 !important;padding: 0 20px !important;background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat !important}
.Pager{font-weight: bold;float: right}
.Pager a, .Pager span{display: inline-block;margin: 0 3px}
.Pager span{color: #777}
.Pager .Highlight{color: #000}
.MoreWrap{float: right}
.PagerNub{overflow: hidden;display: inline-block;width: 1px;margin-right: -1px}
a.Small:hover{text-decoration: none}
a.Small img{text-indent: -100px;background: #ddd;display: inline-block;height: 24px;width: 24px;overflow: hidden}
.DismissMessage a.Dismiss{font-family: arial;position: absolute;font-size: 16px;font-weight: bold;line-height: 1;color: #777;top: -1px;right: -1px;padding: 1px 3px;text-decoration: none}
.DismissMessage a.Dismiss:hover{border: none;background: #333;color: #fff}
.DismissMessage strong, .DismissMessage b{font-weight: bold}
.DismissMessage{font-size: 13px;text-align: left;position: relative;color: #000;border: none;border-radius: 1px;margin: 10px 0;padding: 10px}
.DismissMessage.Info{background: #f3f4f8;border: 1px solid #ddd}
.DismissMessage.Warning{background: #ffebe9;border: 1px solid #ffccc9}
.DismissMessage.Box{background: #fff8ce;border: 1px solid #c5bea4;box-shadow: none;margin: 0 0 10px}
.CasualMessage{background: #cfecff;border: 1px solid #abdafb;color: #1e79a7}
.InfoMessage{background: #f6f6f6;border: 1px solid #ddd}
.AlertMessage{background: #fff8ce;border: 1px solid #deddaf}
.WarningMessage{background: #ffebe9;border: 1px solid #ffccc9}
#Head{background: #38abe3;color: #fff}
body > #Frame > .Head{padding: 16px 3px 3px}
#Head a{color: #fff;font-weight: bold}
.SiteTitle{font-family: "helvetica neue", helvetica, arial, sans-serif;font-weight: bold;font-size: 24px;margin-right: 6px}
.SiteMenu{display: inline;white-space: nowrap}
.SiteMenu li{display: inline}
.SiteMenu a{font-size: 11px;padding: 6px}
.SiteMenu a:hover{text-decoration: underline}
.SiteSearch{position: relative}
.SiteSearch .InputBox{padding: 5px 25px 5px 5px;font-size: 11px}
.SiteSearch .Button{background: url("https://i.vgy.me/NqIq2T.png") 0 -196px no-repeat transparent;height: 16px;width: 16px;overflow: hidden;line-height: 999px;color: transparent;font-size: 0;border: none;position: absolute;top: 4px;right: 4px;padding: 0}
#Head .SiteSearch{float: right}
#Head .SiteSearch .InputBox{border: none;width: 175px}
.ControlOptions, .Options{float: right}
.CategoryLink{padding: 2px 4px;font-size: 11px;background: #cfecff;border-radius: 1px}
.PageTitle .Options{height: 10px}
.OptionsMenu{font-size: 10px;font-weight: normal;line-height: 100%}
.OptionsTitle{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;background: url("https://i.vgy.me/CuPo3V.png") no-repeat 0 -101px;padding: 0;width: 21px;height: 18px;display: inline-block;vertical-align: top;line-height: 999px;overflow: hidden;font-size: 0;cursor: pointer}
.Item .OptionsTitle{visibility: hidden}
.Item:hover .OptionsTitle, .Item.Open .OptionsTitle{visibility: visible}
.Flyout:before, .Flyout:after{border-bottom: 7px solid #444;border-left: 7px solid transparent;border-right: 7px solid transparent;content: "";left: 9px;position: absolute;top: -7px}
.Flyout:after{border-bottom: 7px solid #fff;top: -6px}
.OptionsMenu .Flyout:before, .OptionsMenu .Flyout:after{left: inherit;right: 14px}
.MenuItems{line-height: 100%;font-size: 11px;border: 1px solid #999;border-radius: 2px;background: #fff;padding: 5px 0;box-shadow: 0 5px 10px #eee;box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2)}
.MenuItems a, .MenuItems a:link, .MenuItems a:visited, .MenuItems a:active{display: block;text-decoration: none;white-space: nowrap;color: #333 !important;padding: 3px 15px;line-height: 18px}
.MenuItems a:hover{color: #fff !important;text-decoration: none;background-color: #004d9f !important}
.MenuItems a:hover .Gloss{color: #fff !important}
.MenuItems li > strong{font-size: 12px;padding: 3px 10px;line-height: 18px}
.MenuItems hr{border: 0;border-bottom: 1px solid #ddd}
.MenuItems.Up:before, .MenuItems.Up:after{border-top: 7px solid #444;border-left: 7px solid transparent;border-right: 7px solid transparent;content: "";left: 71px;position: absolute;bottom: -7px}
.MenuItems.Up:after{border-top: 7px solid #fff;bottom: -6px}
.ToggleFlyout{position: relative}
.ToggleFlyout.Open{z-index: 110}
.ToggleFlyout .Flyout{position: absolute;top: 100%;display: none}
.OptionsMenu .Flyout{top: 18px;right: -9px}
.Flyout .Author .PhotoWrap{margin: 0}
.FlyoutMenu{width: 300px;background: #fff;color: #000;border-radius: 2px;box-shadow: 0 5px 10px #eee;box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2);border: solid 1px #999}
.FlyoutMenu a{color: #00419b}
.FlyoutButton{cursor: pointer}
.FlyoutLeft .Flyout{right: inherit}
.DropHandle{display: inline-block;height: 0;width: 0;border-style: solid;border-width: 4px;border-color: #000 transparent transparent transparent;position: relative;bottom: -2px}
.SelectFlyout{display: inline-block;cursor: pointer}
.SelectFlyout .Flyout:before, .SelectFlyout .Flyout:after{display: none}
.MeBox .Flyout{right: inherit;left: -4px;top: 150%}
.MeBox.FlyoutRight .Flyout{left: inherit;right: -4px}
.MeBox.FlyoutRight .Flyout:before, .MeBox.FlyoutRight .Flyout:after{left: auto;right: 9px}
a.Bookmark, a.Bookmarked, a.Bookmarking{display: inline-block;background: url("https://i.vgy.me/CuPo3V.png") 0 -2px no-repeat;height: 18px;width: 18px;vertical-align: top;overflow: hidden;text-indent: -1000px;font-size: 1px}
a.Bookmark:hover{background-position: 0 -22px}
a.Bookmarked{background-position: 0 -42px}
a.Bookmarked:hover{background-position: 0 -82px}
a.Bookmarking, a.Bookmarking:hover{background-position: 0 -62px}
.AdminCheck{vertical-align: top;line-height: 1}
td.CheckBoxColumn{text-align: center}
.HomepageTitle .AdminCheck{padding-left: 8px}
.ControlOptions .AdminCheck{display: block;padding: 6px 8px 0}
.Opts .ControlOptions .AdminCheck{padding: 0}
.SplashMessage #Body h1{font-size: 64px;line-height: 1.4}
.SplashMessage #Message{font-size: 18px;margin-bottom: 3em}
.SplashMessage .SplashInfo{max-width: 640px;margin: auto}
#Panel{width: 200px;float: left}
.Box{border-radius: 1px;-webkit-border-radius: 1px;background: #cfc;color: #888;padding: 6px 10px;margin: 0 0 10px;box-shadow: 0px 0px 2px #999;-webkit-box-shadow: 0px 0px 2px #999}
.Box dl{overflow: hidden}
.Box dl dt{font-size: 12px;float: left;width: 80px;color: #555;overflow: hidden;white-space: nowrap}
.Box dl dd{font-size: 12px;margin-left: 80px}
.MeBox-SignIn{display: none}
.Profile .MeBox{display: none}
.UserBox, .MeBox{margin: 10px 0}
.UserBox .PhotoWrap, .MeBox .PhotoWrap{float: left;margin-right: 5px}
.UserBox .WhoIs, .MeBox .WhoIs{min-height: 40px;line-height: 1.3}
.UserBox .Username, .MeBox .Username{font-weight: bold;vertical-align: top;font-size: 14px}
.UserBox .Email{white-space: nowrap;overflow: hidden}
.MeMenu{line-height: 24px}
.MeButton{padding: 3px 5px;border: solid 1px transparent;position: relative;line-height: 1;display: inline-block}
.MeButton:hover{background: #eee;background: rgba(0, 0, 0, 0.07)}
.MeButton:hover{background: #eee;background: rgba(0, 0, 0, 0.07)}
.MeButton .Alert{position: absolute;top: -2px;right: -1px;font-size: 9px;line-height: 1;padding: 2px}
.MeMenu em{display: none}
.MeBox.Inline, .MeBox.Inline .WhoIs, .MeBox.Inline .MeMenu{display: inline-block;line-height: 24px;margin: 0;vertical-align: top;min-height: 24px}
.MeBox.Inline > .PhotoWrap{float: none}
.MeBox.Inline > .PhotoWrap .ProfilePhoto{height: 24px;width: 24px}
.MeBox.Inline .Username{margin-right: 4px}
.MeBox-SignIn.Inline *{display: inline}
.MeBox.Inline .SignInIcons img{vertical-align: top}
.PanelActivity{border-top: 1px solid #abdafb;border-bottom: 0}
.PanelActivity li{background: #e3f4ff;border-bottom: 1px solid #abdafb;padding: 2px 4px;color: #555;font-size: 11px;line-height: 1.6}
.PanelActivity li a{font-size: 13px}
.PanelActivity li a.Name{margin-right: 2px}
.PanelActivity span{padding: 0 4px}
.PanelActivity p{padding: 0 4px;display: inline;font-size: 90%}
.PanelActivity li em{padding-left: 5px;color: #777;font-size: 80%}
.PanelActivity li .Story{font-size: 85%}
#Panel .PanelInfo li{background: #fff;border-bottom: 1px solid #a3e6ff;padding: 1px 5px 1px 5px}
#Panel .PanelInfo a{color: #484}
#Panel .PanelInfo ul{border-top: 1px solid #aea;border-bottom: 0}
#Panel .FilterMenu li, .PanelInfo li{background: #fff;border-bottom: 1px solid #a3e6ff;padding: 1px 5px 1px 5px}
#Panel .FilterMenu li:first-child, .PanelInfo li:first-child{border-top: 1px solid #ddd;border-top: 1px solid rgba(0, 0, 0, 0.1)}
.PanelColumn .Item{padding: 2px}
.PanelColumn .Item .Title{font-size: 13px;font-weight: normal}
.PanelColumn .Options{display: none}
#Panel .FilterMenu .Aside, .PanelInfo .Aside, .Item .Aside{float: right}
.PanelInfo .Heading{font-weight: bold}
.PanelInfo li strong{font-weight: normal;text-align: left}
.PanelInfo li .LastMessage{float: right}
.PanelInfo .Meta{font-size: 11px}
.PanelInfo .Meta span a{margin-left: 8px}
.PanelInfo .Meta strong{display: inline;border-radius: 2px;background: #ff0;color: #000;font-size: 9px;font-weight: bold;padding: 3px;line-height: 1}
.PanelInfo .Parent{text-align: left;font-weight: bold;background: none;color: #333;padding: 2px 0}
#Panel .FilterMenu .Active, .PanelInfo .Active{background: #fff;border-bottom: 1px solid #a3e6ff}
.PanelInfo .Active strong{font-weight: bold}
.PanelActivity .ShowAll, .PanelInfo .ShowAll{font-weight: bold;border: 0;text-align: right;background: none}
#Content .BoxFilter{margin: 0 0 6px}
#Panel .BoxFilter{border-radius: 1px;-webkit-border-radius: 1px;background: #cfc;color: #888;padding: 6px 10px;margin: 0 0 10px;box-shadow: 0px 0px 2px #999;-webkit-box-shadow: 0px 0px 2px #999}
#Content .FilterMenu{margin: 10px 0}
#Content .FilterMenu li, #Content .FilterMenu li.Active{display: inline-block;white-space: nowrap;margin: 0 6px}
#Content .FilterMenu li a{padding: 4px 0}
#Content .FilterMenu li.Active a{border-bottom: 2px solid #ddd;border-bottom: 2px solid rgba(0, 0, 0, 0.1)}
#Content .BoxFilter a{margin: 0 10px 0 0;padding: 4px 0;display: block}
#Content .BoxFilter .Active a{color: #000;border-bottom: 2px solid #ddd;border-bottom: 2px solid rgba(0, 0, 0, 0.1)}
#Content .BoxFilter{display: none}
#UserOptions{margin-bottom: 10px}
.CategoryFilterOptions .CurrentFilter{font-weight: bold}
.PanelCategories .Depth2{padding-left: 8px}
.PanelCategories .Depth3{padding-left: 12px}
.PanelCategories .Depth4{padding-left: 16px}
.PanelCategories .Depth5{padding-left: 20px}
.PanelCategories .Depth6{padding-left: 24px}
.PanelCategories .Depth7{padding-left: 28px}
.PanelCategories .Depth8{padding-left: 32px}
.PanelCategories .Depth9{padding-left: 36px}
.PanelCategories .Depth10{padding-left: 40px}
.PanelCategories .Depth11{padding-left: 44px}
.PanelCategories .Depth12{padding-left: 48px}
.CategoryList .Depth2{padding-left: 25px !important}
.CategoryList .Depth3{padding-left: 50px !important}
.CategoryList .Depth4{padding-left: 75px !important}
.CategoryList .Depth5{padding-left: 100px !important}
.CategoryList .Depth6{padding-left: 125px !important}
.CategoryList .Depth7{padding-left: 150px !important}
.CategoryList .Depth8{padding-left: 175px !important}
.CategoryList .Depth9{padding-left: 200px !important}
.CategoryList .Depth10{padding-left: 225px !important}
.CategoryList .Depth11{padding-left: 250px !important}
.CategoryList .Depth12{padding-left: 275px !important}
.Box.RecentUsers{float: left}
.Icons a{display: block;margin: 0 2px 2px 0;float: left}
.Icons img{display: block;height: 44px;width: 44px;overflow: hidden;background: #c4cde0;color: #c4cde0;text-indent: 50px}
#Content .BoxNewDiscussion{display: none}
.PageControls{margin: 5px 0;min-height: 24px}
.SearchForm{margin: 20px auto}
.SearchForm .InputBox{width: 100%;box-sizing: border-box;font-size: 14px;padding: 6px 25px 6px 8px;border-radius: .35ex;border: solid 1px #bbb}
.SearchForm .SiteSearch{max-width: 600px;margin: 0}
.SearchForm .SiteSearch .Button{top: 8px;right: 6px}
.Empty{margin: 10px 0}
.DataList .Item, .NarrowList .Item{margin: 0;padding: 8px;border: 0 solid #ddd;border: 0 solid rgba(0, 0, 0, 0.1);border-bottom-width: 1px;position: relative}
.DataList .Item .Item{border: none}
.Item-Icon{float: left;margin: 0 10px 10px 0}
.Item h2, .Item h3, .Item h4, .Item h5{margin: 0}
#latest{float: left;margin: -10px}
.DataList .Title{font-size: 14px;display: block;font-weight: bold;margin: 0}
.ItemDiscussion .Meta, .DataList .Meta{font-size: 11px;color: #70727c}
.MItem{margin-left: 4px;margin-right: 4px;white-space: nowrap}
.MItem:first-child{margin-left: 0}
.MItem:last-child{margin-right: 0}
.CommentInfo{line-height: 1.5}
.Item .AuthorInfo{font-size: 11px}
.DataList .Excerpt{font-size: 12px;line-height: 1.4;margin: 5px 0}
.DataList .Excerpt p{display: inline;padding: 0}
.HasNew{border-radius: 2px;background: #ff0;color: #000;font-size: 9px;font-weight: bold;padding: 3px;line-height: 1;white-space: nowrap}
.JustNew{display: none}
.Item.Read{background: #f3f3f3;-ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=90)";filter: alpha(opacity=90);opacity: .9}
.Item.Read:hover{-ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=100)";filter: alpha(opacity=100);opacity: 1}
.Item.Read .Title, .Item.Read .BlockTitle{font-weight: normal}
.Item.Checked{background: #ffc}
.Item.Open{z-index: 200;-ms-filter: "progid:DXImageTransform.Microsoft.Alpha(enabled=false)" !important;filter: alpha(enabled=false) !important;opacity: 1 !important}
.DataList a.Delete{border-radius: 0;color: #333;display: block;height: 14px;margin: 0;padding: 2px 4px;width: auto;font-family: arial;font-size: 16px;font-weight: bold;line-height: 1;visibility: hidden}
.DataList a.Delete:hover{text-decoration: none;border: none;background: #333;color: #fff;visibility: visible}
.Item:hover a.Delete{visibility: visible}
.DataList .Unfollow{background: #eee}
.DataList .Unfollow a{color: #888}
.Item .Inset{border-top: 1px solid #bec8cc;padding: 5px 0}
.Item .Author a{font-size: 15px;font-weight: bold}
.Condensed .Title, .Condensed a.Title{display: inline;padding: 0}
.Condensed .Excerpt{display: inline}
.PopList .Item{padding: 4px;position: relative;overflow: hidden;border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1)}
.PopList .Item[rel]{cursor: pointer}
.PopList .ItemContent{margin: 0 0 0 48px;line-height: 1.4}
.PopList .Meta{color: #777;font-size: 80%}
.PopList .Center{padding: 0}
.PopList .Center a{display: block;padding: 4px 0}
.PopList .Item:hover{background: #eee;background: rgba(0, 0, 0, 0.03)}
.PopList .Item.Title:hover{background: inherit}
.PopList .Item.Title{font-size: 12px;padding: 2px 4px}
.PopList .Item.Title a{float: right;font-size: 11px}
.PopList .Empty{border: none}
.MeAction .AuthorAction{display: inline;margin: 0 6px;font-size: 15px;font-weight: bold}
.MeAction .Item-Header{margin-bottom: 8px}
.MeAction .Message{display: none}
.Hero{background: #f7f7f7;background: rgba(0, 0, 0, 0.03);padding: 20px;margin: 10px 0 20px;border-radius: 6px}
.Hero h3{font-size: 24px;font-weight: normal}
.ChildCategoryList{overflow: hidden;margin-bottom: 8px}
.ChildCategoryList .Item{float: left;width: 50%;padding: 0}
.ChildCategoryList .Item:nth-child(odd){clear: left}
.ChildCategoryList .ItemContent{padding: 8px 0 0}
.Activities li.HasPhoto .Title{padding: 0}
.Activities a.Title, .Activities .Title, .Activities .Title a{font-size: 14px}
.Activities li.Condensed .Excerpt{color: #000;font-size: 13px}
.Activities ul.DataList{margin-left: 50px}
.Activities .ItemContent{margin: 0 0 0 53px}
.Activities .ActivityComments .ItemContent{margin: 0 0 0 42px}
.Activities .DataList li{background: #f3f3f3;background: rgba(0, 0, 0, 0.05);margin-bottom: 2px;padding: 6px}
.Activities .DataList a.Title, .Activities .DataList .Title, .Activities .DataList .Title a, .Activities .DataList .Excerpt p{font-size: 13px;line-height: 1}
.Activities .DataList .Photo img{height: 32px;width: 32px}
.Activities a.CommentLink, .Activities a.CommentLink:hover{font-size: 12px;cursor: text;background: #fff;color: #bbb !important;padding: 5px;text-decoration: none;border: 1px solid #aaa;display: block;line-height: 100%;font-weight: normal}
.Author .PhotoWrap{margin: 0 10px 4px 0;float: left}
.Popup .Preview{padding: 8px;margin: 0}
body.Post .Popup a.Close{color: #1e79a7}
.Message{line-height: 1.5;font-size: 100%;word-wrap: break-word;margin-top: 5px}
.Message h1, .Message h2, .Message h3, .Message p, .Message .P{margin: 10px 0}
blockquote{margin: 1em 0 1em 40px}
.emoji{margin-top: -2px;margin-bottom: -3px}
blockquote.Quote, blockquote.UserQuote{padding: 1ex 16px;margin: 1em 0;background: #f3f3f3;background: rgba(0, 0, 0, 0.05);border-left: 4px solid #eee;border-left: 4px solid rgba(0, 0, 0, 0.1);min-width: 200px;overflow-y: initial}
.Message small{font-size: 11px;color: #777}
.EmbeddedContent{overflow: hidden}
.Message img.LeftAlign, img.LeftAlign{float: left;margin: 0 10px 5px 0;max-width: 300px}
.Message dt{font-weight: bold;margin: 10px 0 4px}
.Message dd{margin-left: 30px}
.Message dd > p{margin-top: 4px}
.Message li{margin: 5px 0}
.ClearFix{clear: both}
code, pre{border-radius: 2px;background: #ff9;padding: 4px 8px;font-family: monospace;overflow: auto;border: 1px solid #eec}
code{white-space: pre-wrap}
pre{display: block;margin: 1em 0;white-space: pre}
pre code{border: none;padding: 0;white-space: pre}
mark{padding: 0 2px;color: inherit;background: #ff6}
.Message strong, .Message b{font-weight: bold}
.Message em, .Message i{font-style: oblique}
.Message ul, .Message ol{margin: 1em 0 1em 3em}
.Message ol li{list-style: decimal !important}
.Message ul li{list-style: disc !important}
.Message img{max-width: 100%}
.Message td, .Message th{padding: .5em}
.ChildCategories{border-top: 1px dotted #ddd;display: block}
.DataList .Meta .RSS{margin-right: 6px}
.Meta .RSS img{vertical-align: text-bottom}
.CategoryHeading .ItemContent{font-weight: bold;font-size: 14px}
.RssButton{display: inline-block;background: url("https://lowendtalk.com/applications/dashboard/design/images/rss.gif") no-repeat center center;height: 16px;width: 16px;vertical-align: bottom;color: transparent;overflow: hidden;text-indent: -100px}
.DataTable .RssButton{float: right}
a.ChangePicture{position: absolute;background: #333;background: rgba(0, 0, 0, 0.7);color: #fff;font-size: 11px;padding: 10px 0;width: 100%;display: none;text-align: center}
.PhotoWrap:hover a.ChangePicture{display: block}
a.ChangePicture:hover{color: #fff;text-decoration: underline}
.ProfileOptions{float: right;position: relative}
div.Popup .SmallPopup h1{display: none}
body.Profile.EditMode #Content form{padding: 10px 20px 20px;background: #f3f3f3;background: rgba(0, 0, 0, 0.05)}
form.Activity{display: block;margin: 0 0 10px;text-align: right}
form.Activity textarea{width: 100%;margin-bottom: 2px;height: 60px;min-height: 60px}
.ActivityComments textarea{height: 60px;min-height: 60px}
table.PreferenceGroup, #Form_Invitation table{width: 100%;border-collapse: collapse;margin: 10px 0}
table.PreferenceGroup th, table.PreferenceGroup td, #Form_Invitation th, #Form_Invitation td{padding: 2px 6px;border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1)}
table.PreferenceGroup th, #Form_Invitation table th{font-weight: bold;text-align: left}
.Preferences h3{margin: 0;padding: 10px 0 4px !important}
.ContentColumn .About h2{display: none}
dl.About dt, dl.About dd{padding: 0;margin: 0;float: none;font-size: 11px;line-height: 14px;display: inline}
dl.About dt{color: #666;background: url("https://i.vgy.me/sRJTcT.png") 2px -139px no-repeat transparent;padding-left: 14px}
dl.About dt.Name{background-position: 0 -26px}
dl.About dt.Email{background-position: 0 -53px}
dl.About dt.Joined, dl.About dt.LastActive{background-position: 0 3px}
dl.About dt.Roles{background-position: 1px -81px}
dl.About dt.Posts{background-position: 0 -113px}
dl.About dd{padding: 0 8px 0 0}
.Invitations.DataTable{margin: 15px 0}
.Invitations.DataTable th{text-align: left}
.Invitations.DataTable th{padding: 4px;border-bottom: 1px solid #eee;border-bottom: 1px solid rgba(0, 0, 0, 0.1);vertical-align: top}
.Invitations th.InviteMeta{width: 20%}
.InviteForm{margin: 5px 0}
.InviteForm label{display: block}
.Popup .CurrentPicture{display: none}
.CurrentPicture table, form.Thumbnail table{width: 100%}
.CurrentPicture table td, form.Thumbnail table td{width: 50%;font-weight: normal;vertical-align: top;padding-right: 10px}
.CurrentPicture table thead td, form.Thumbnail table thead td{font-weight: bold}
form.Thumbnail .Warning{margin-bottom: 20px}
.Preview{background: #fff;color: #000;padding: 4px;min-height: 100px}
.EditCommentForm .Buttons, .CommentForm .Buttons{position: relative;text-align: right;margin: 0;padding: 6px 0}
.CommentForm .WriteButton, .CommentForm .PreviewButton, .CommentForm .DraftButton{margin: 0 6px}
.Form-Header .Username{display: none}
.Form-Header .Author .PhotoWrap{margin: 10px 0 0 10px}
.EditCommentForm .FormWrapper{padding: 10px}
.CommentForm .FormWrapper{padding: 10px 10px 10px 60px}
.EditCommentForm textarea.TextBox, .CommentForm textarea.TextBox{min-height: 50px;height: 50px}
.EditCommentForm{margin: 10px 0}
.Popup .Info{margin-top: 10px}
.Overlay{position: absolute;top: 0;left: 0;width: 100%;height: 100%;z-index: 998;background-color: rgba(0, 0, 0, 0.2)}
.MSIE .Overlay{background: gray;filter: alpha(opacity=0);position: static}
div.Popup{position: absolute;width: 100%;top: 0;left: 0;text-align: center}
div.Popup .Border{margin: 0 auto;text-align: left;position: relative;max-width: 600px;display: inline-block}
div.Popup .Body{background: #fff;padding: 10px}
div.Popup .Loading{text-align: center}
div.Popup h1{margin-top: 0}
a.Close{position: absolute;top: 16px;right: 20px;line-height: 1;color: #000;cursor: pointer;font-family: arial;font-size: 22px;font-weight: bold;padding: 0}
div.Popup .Footer{border: none;background: none;padding: 0;margin: 0;text-align: right}
div.Popup h3{font-size: 120%;font-weight: bold;padding: 20px 0 10px}
div.Popup p{padding: 6px 10px 10px}
div.Popup .Legal p{padding: 6px 0 10px}
div.Popup small{font-size: 11px}
div.Popup form p{padding: 0}
body.Profile.EditMode ul li label, div.Popup form ul li label{display: block;font-size: 14px;font-weight: bold;margin: 10px 0 0}
body.Entry form ul li.Gender label.RadioLabel, body.Profile.EditMode ul li.Gender label.RadioLabel, div.Popup form ul li.Gender label.RadioLabel{display: inline;padding-right: 20px}
li.Gender{margin-bottom: 10px}
body.Profile.EditMode ul li label.RadioLabel, body.Profile.EditMode ul li label.CheckBoxLabel, div.Popup form ul li label.RadioLabel, div.Popup form ul li label.CheckBoxLabel{font-weight: normal}
body.Profile.EditMode .Warning{margin: 10px 0}
div.Popup form ul li label.RadioLabel{font-size: 12px}
.AjaxError{white-space: pre;overflow: auto;padding: 10px}
.Legal h3{padding: 0;margin: 20px 0 0;font-size: 120%;font-weight: bold}
.Legal ol{list-style-position: outside;list-style-type: decimal;margin: 0 30px 10px}
.Legal ul{list-style-position: outside;list-style-type: disc;margin: 0 30px 10px}
.Legal li{padding: 5px 0}
.Legal strong{font-weight: bold}
#Foot{background-color: #444;border-radius: 0 0 19px 19px;clear: both;text-align: center;margin: 2px 0;padding: 4px 9px;font-size: 13px;color: #ddd;line-height: 1}
#Foot a{color: #ccc}
#Foot a:hover{color: #aaa}
#Foot div{width: 980px;padding: 6px 0;margin: 20px auto 0;text-align: left}
.PoweredByVanilla{display: inline-block;height: 33px;width: 70px;background: url("https://lowendtalk.com/applications/dashboard/design/images/vanilla-forums-dark-bg-70x33.png") center center no-repeat;background: url("https://lowendtalk.com/applications/dashboard/design/images/vanilla-forums-light-bg-70x33.png") center center no-repeat;line-height: 999px;color: transparent;overflow: hidden;font-size: 0}
.Tag{background: #777;border-radius: 2px;color: #fff;padding: 1px 4px;line-height: 14px}
.Tag a{color: #fff}
.Tag.Closed{background: #555}
.Tag.Category{background: #f0f0f0;font-weight: normal}
.Tag.Category a{color: #000}
.Tag.Tag-Banned{background-color: #c70028}
.Discussion .PageTitle h1{font-size: 140%}
.ItemDiscussion{margin-bottom: 12px;padding: 8px}
.ItemDiscussion .Message{margin-bottom: 5px;font-size: 110%}
.DiscussionHeader{margin: 5px 0 10px}
.BeforeCommentHeading{float: right}
.DataTable{width: 100%;table-layout: fixed}
.DataTable td{padding: 4px;border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1);vertical-align: top}
.DataTable thead td, .DataTable thead th{font-weight: bold;vertical-align: bottom}
.CheckBoxColumn{width: 24px}
.DataTable .BlockColumn{width: 25%}
tbody .BlockColumn{padding: 8px 4px}
.DataTable .BlockColumn-User{width: 15%}
td.BigCount{width: 90px;text-align: center;font-weight: bold}
.DiscussionsTable td.BigCount{width: 70px}
tbody td.BigCount{font-size: 16px;padding: 8px 4px}
.DataTable .Meta, .DataTable .MItem{font-size: 11px}
.DataTable .Title{font-size: 13px;font-weight: bold}
td.Opts{white-space: nowrap;text-align: right;width: 1px}
.MiniPager{display: inline-block;margin-left: 3px;font-size: 11px;color: #333}
.MiniPager a, .MiniPager span{margin: 0 1px}
tr.CategoryHeading td{font-weight: bold;background: #f7f7f7;background: rgba(0, 0, 0, 0.03)}
.CategoryTable .ChildCategories{font-size: 11px}
.DiscussionSorter{float: right;margin-right: 24px;font-size: 11px}
.DiscussionSorter:hover{cursor: pointer;background: #f3f3f3}
.DiscussionSorter .MenuItems{padding: 0;width: 130px;border-top: none;border-radius: 0}
.DiscussionSorter .Selected{padding: 0 0 0 15px;display: inline-block;width: 115px;border: 1px solid transparent;border-bottom: none}
.DiscussionSorter .Open .Selected{border: 1px solid #999;border-bottom: none}
.DiscussionSorter .SpMenu{background-position: -32px -20px;height: 8px;width: 12px;margin-top: 8px}
.DiscussionSorter .Flyout:before, .DiscussionSorter .Flyout:after{border: none}
.DiscussionSorter .ToggleFlyout .Flyout{top: 18px}
.Block{line-height: 1}
.BlockTitle{display: block;font-weight: bold;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;padding-bottom: 3px;font-size: 12px}
.Block .PhotoWrap{float: left;margin: 0 5px 0 0}
.Block .MItem{font-size: 10px;margin: 0}
.SpNewConversation, .SpAskQuestion, .SpNewPoll, .SpNewDiscussion{display: inline-block;height: 16px;width: 16px;background: url("https://i.vgy.me/NqIq2T.png") 0 -68px no-repeat;margin: 0 5px 2px 0;vertical-align: middle}
.SpNewConversation{background-position: -64px -68px}
.SpAskQuestion{background-position: -48px -68px}
.SpNewPoll{background-position: -32px -68px}
.SpRSS{background: url("https://i.vgy.me/NqIq2T.png") no-repeat -27px -46px transparent;display: inline-block;height: 14px;vertical-align: middle;width: 14px}
.DiscussionForm label{font-size: 14px;font-weight: bold;color: #666}
.FormWrapper{background: #f7f7f7;background: rgba(0, 0, 0, 0.03);margin: 0;padding: 13px 20px}
.FormWrapper-Condensed{padding: 5px}
label.B{font-weight: bold}
.DiscussionForm textarea{width: 100%;height: 100px;min-height: 100px;margin: 0 0 6px}
.DiscussionForm .Category, .DiscussionForm input.InputBox{width: 100%;margin-bottom: 10px}
.DiscussionForm .Category label{padding: 0 8px 0 0}
.DiscussionForm .PostOptions li{display: inline;padding: 0 8px 0 0}
.DiscussionForm .PostOptions label{display: inline;font-weight: normal;font-size: 95%}
.FormWrapper.StructuredForm{padding-top: 5px}
.StructuredForm label{font-weight: bold;font-size: 14px;display: block}
.StructuredForm .P{margin: 15px 0}
.StructuredForm label.RadioLabel, .StructuredForm label.CheckBoxLabel, .StructuredForm label.Unstyled{font-size: 100%;font-weight: normal}
.StructuredForm input.hasDatepicker, .StructuredForm input.hasDatepicker:focus{background-image: url("https://lowendtalk.com/applications/dashboard/design/images/calendar.png");background-repeat: no-repeat;background-position: center right;padding-right: 24px}
.List.Inline{display: inline}
.List.Inline *{line-height: 16px}
textarea.MultiComplete{width: 100%;height: 20px;text-align: left}
#Panel input.InputBox, .AddPeople textarea.MultiComplete{width: 100%;margin-bottom: 2px}
.AddPeople form div{text-align: right}
.ac_results{padding: 0;border: 1px solid #d7d8da;border-top: 0;background-color: #fff;overflow: hidden;z-index: 99999}
.ac_results ul{width: 100%;list-style-position: outside;list-style: none;padding: 0;margin: 0}
.ac_results li{margin: 0;padding: 5px;cursor: default;display: block;font-size: 12px;line-height: 16px;overflow: hidden;border-bottom: 1px solid #d7d8da;text-align: left}
.ac_lastitem{border-bottom: 0 !important}
.ac_results strong{font-weight: bold;background: #c7e2ff}
.ac_over strong{font-weight: bold;background: #216ebf}
.ac_over{background: #004d9f;color: #fff}
.AddPeople h4{border-bottom: 0}
#ConversationForm label{display: block;text-align: left;color: #666;font-size: 14px;font-weight: bold}
#ConversationForm .TextBox{width: 100%;height: 100px;min-height: 100px;margin: 8px 0 6px}
body.Conversations a.Cancel{margin-left: 20px}
.UploadProgress{margin: 10px 0;background: url("https://lowendtalk.com/applications/dashboard/design/images/upload-progress-back.gif") repeat;width: 200px;z-index: 0;color: #fff;text-shadow: 0 1px 1px #333;border: 1px solid #0c3c7e;border-radius: 2px}
.UploadProgress div{padding: 2px 0}
.UploadProgress div strong{font-weight: bold}
.UploadProgress .Foreground, .UploadProgress .Background{position: absolute}
.UploadProgress .Background{width: 0;background: url("https://lowendtalk.com/applications/dashboard/design/images/upload-bg.gif") repeat;z-index: 1}
.UploadProgress .Foreground{text-indent: 6px;overflow: visible;white-space: nowrap;z-index: 2}
.Border{border-radius: 8px;background: #ddd;background: rgba(82, 82, 82, 0.7);padding: 10px}
ul.Tabs{border-bottom: 1px solid #aaa;text-align: left;padding-left: 4px}
ul.Tabs li{display: inline-block}
ul.Tabs li a{display: inline-block;margin-left: 4px;border: 1px solid #aaa;border-width: 1px 1px 0 1px;border-radius: 3px 3px 0 0;background: #eee;color: #888;position: relative;top: 1px;padding: 2px 8px 1px}
ul.Tabs li a:hover{background: #f5f5f5;color: #444}
ul.Tabs li a.Active{padding: 2px 8px;background: #fff;color: #000}
ul.Tabs li a.EntryTabFor_password{padding-left: 22px;background-image: url("https://lowendtalk.com/applications/dashboard/design/images/icon.png");background-position: 3px 4px;background-repeat: no-repeat}
body.Entry form ul li label{font-size: 14px;font-weight: bold;padding: 6px 0 0;display: block}
body.Entry form ul li label.CheckBoxLabel, body.Entry form ul li label.RadioLabel{font-size: 12px;font-weight: normal;width: auto}
span.Incorrect{display: block;color: #f00}
.SingleEntryMethod{margin: 0 auto}
.MultipleEntryMethods{margin: 0 auto;overflow: hidden}
.MultipleEntryMethods .MainForm{float: left;width: 300px}
.MultipleEntryMethods .Methods{padding: 0 15px 5px;line-height: 1;margin-left: 300px}
body#dashboard_entry_password #Content input.Password, body#dashboard_entry_signin #Content input.Password, body#dashboard_entry_index #Content input.Password, .SignInPopup input.Password{width: 180px}
.PasswordStrength{position: relative;margin-top: 2px;padding-right: 8px;margin-bottom: 4px;height: 10px}
.PasswordStrength .Background{height: 4px;background-color: #e8e8e8;width: 100%;position: absolute;left: 0}
.PasswordStrength .Strength{height: 4px;background-color: #c81818;width: 0;position: absolute;left: 0}
.PasswordStrength .Separator{height: 4px;width: 2px;background-color: #fff;position: absolute;left: 0}
.PasswordStrength .StrengthText{padding-top: 2px;text-align: right;font-size: 12px;margin-right: -8px}
.PasswordStrength.Score-0 .Strength{width: 0}
.PasswordStrength.Score-0 .StrengthText{color: #888}
.PasswordStrength.Score-1 .Strength{background-color: #c81818;width: 20%}
.PasswordStrength.Score-1 .StrengthText{color: #c81818}
.PasswordStrength.Score-2 .Strength{background-color: #ff891d;width: 40%}
.PasswordStrength.Score-2 .StrengthText{color: #ff891d}
.PasswordStrength.Score-3 .Strength{background-color: #ffac1d;width: 60%}
.PasswordStrength.Score-3 .StrengthText{color: #ffac1d}
.PasswordStrength.Score-4 .Strength{background-color: #a6C060;width: 80%}
.PasswordStrength.Score-4 .StrengthText{color: #a6C060}
.PasswordStrength.Score-5 .Strength{background-color: #27b30f;width: 100%}
.PasswordStrength.Score-5 .StrengthText{color: #27b30f}
a.ForgotPassword{margin-left: 10px}
li.Buttons div a.ForgotPassword{margin: 0}
body#dashboard_entry_password ul li label.CheckBoxLabel, body#dashboard_entry_signin ul li label.CheckBoxLabel, body#dashboard_entry_index ul li label.CheckBoxLabel, .SignInPopup ul li label.CheckBoxLabel{display: inline;font-size: 12px;font-weight: normal;margin: 10px 0 0 10px}
.SignInPopup li.Buttons, body.Entry li.Buttons{text-align: left;padding: 0 0 10px}
.Methods .Method{margin: 5px 0}
.MainForm .InputBox{max-width: 250px}
body#dashboard_entry_handshake #Content{width: 720px}
body#dashboard_entry_handshake #Content form{padding: 20px 30px 26px}
body#dashboard_entry_handshake ul.NewAccount{float: left;width: 315px;margin-right: 44px;border-right: 1px solid #a5d0e7}
body#dashboard_entry_handshake ul.LinkAccount{margin-left: 315px}
ul.NewAccount h2, ul.LinkAccount h2{padding-left: 36px !important;background: url("https://lowendtalk.com/applications/dashboard/design/images/dashboard-sprites.png") 0 -542px no-repeat}
ul.LinkAccount h2{padding-left: 84px !important;background-position: 45px -296px}
body#dashboard_entry_handshake .Info{border: 1px solid #a5d0e7;background: #d3f0ff;color: #02475a}
body#dashboard_entry_handshake #Content h2{border: none;color: #02475a;font-size: 140%;font-weight: bold;padding: 6px 0;margin: 0;text-align: left}
body#dashboard_entry_leave p{margin: 0;padding: 20px 10px}
body#dashboard_entry_leave p.Leaving{background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") left center no-repeat;margin: 0 0 0 14px;padding: 20px 0 20px 50px}
.Connect form ul li#ConnectPassword label, .SignInPopup form ul li#ConnectPassword label{padding: 10px 0 0}
.FinePrint{font-size: 11px;color: #777}
.Errors{text-align: left;position: inherit;top: auto;left: auto;z-index: auto;margin: 0 0 10px !important}
* html .Errors{position: inherit;width: auto;top: auto;left: auto;overflow: auto}
.Errors ul{border: 1px solid #a00 !important;background: #d50a0a !important;padding: 6px 10px;display: block;border-radius: 2px}
.Errors a{color: #fff;text-decoration: underline}
.Errors ul li{color: #fff !important;background: #d50a0a !important;text-align: left}
div.Popup .Errors ul{display: block;border-radius: 2px;border: 1px solid #a00 !important}
div.Popup .Errors{text-align: left;position: inherit;top: auto;left: auto;z-index: auto;margin: 10px 0 !important}
.Errors pre{margin: 10px 0 5px;padding: 4px 8px;display: block;border-radius: 2px;white-space: pre;overflow: auto}
.Errors pre, .Errors pre *{background: #ffa !important;font-size: 12px !important;font-weight: normal !important;font-family: monospace !important;text-shadow: none !important;color: #333 !important;line-height: 1.4 !important}
.Errors pre *{margin: 0 !important;padding: 0 !important}
.InformMessages{text-align: left;position: fixed;top: auto;bottom: 0;left: 0;z-index: 200;margin: 0;padding: 0;list-style: none;font-size: 12px;display: block;width: auto}
* html .InformMessages{position: absolute;top: auto;margin-left: 10px;overflow: visible}
.InformWrapper{display: block;margin: 10px}
.InformMessages .InformMessage{color: #fff !important;text-shadow: 0 1px 1px #000;text-align: left !important;border-radius: 2px;background: #000 !important;background: rgba(0, 0, 0, 0.7) !important;border: none !important;width: auto;max-width: 400px;padding: 9px 14px 8px;display: -moz-inline-stack;display: inline-block;zoom: 1;position: relative;line-height: 1.6}
.InformMessages .InformMessage:hover{background: #333;background: rgba(0, 0, 0, 0.8) !important}
.InformMessages .InformMessage a{color: #aff}
.InformMessages .InformMessage a:hover{color: #cff;text-decoration: underline}
.InformMessages .InformMessage strong{font-weight: bold}
.InformMessages .InformMessage a.Close{border: none;background: transparent;border-top-right-radius: 2px;color: #ddd;font-size: 14px;text-align: center;display: none;height: 12px;width: 12px;line-height: 1;text-decoration: none;position: absolute;top: 0;right: 0}
.InformMessages .InformMessage a.Close span{display: inline}
.InformMessages .InformMessage a.Close:hover{background: #000;color: #fff}
.InformMessages .InformMessage:hover a.Close{display: block}
@media only screen and (device-width: 768px), only screen and (max-device-width: 480px){.InformMessages .InformMessage a.Close{color: #fff;display: block}
.Item .OptionsTitle{visibility: visible}}
@media (max-width: 500px){.InformMessages{width: 100%}
.InformWrapper{margin: 5px}
.InformMessages .InformMessage{display: block;max-width: inherit}}
.InformMessages .Actions a{margin-right: 4px}
.InformMessages .Actions a:last-child{margin-right: 0}
.InformMessages .Actions a.CancelAction{color: #aaa}
.InformMessages .InformWrapper.HasIcon .InformMessage{padding-left: 42px !important;min-height: 20px}
.InformMessages .InformWrapper.HasSprite .InformMessage{padding-left: 40px !important}
.InformMessages .InformMessage a.Icon{display: block;position: absolute;top: 5px;left: 5px;height: 28px;width: 28px}
.InformMessages .InformMessage a.Icon img{height: 28px;width: 28px}
span.InformSprite{background: url("https://lowendtalk.com/applications/dashboard/design/images/inform-sprites.png") -9px -9px no-repeat;display: block;position: absolute;top: 4px;left: 5px;height: 30px;width: 30px}
span.InformSprite.Refresh{background-position: -9px -9px}
span.InformSprite.Recycle{background-position: -57px -9px}
span.InformSprite.Infinity{background-position: -105px -9px}
span.InformSprite.Squiggle{background-position: -153px -9px}
span.InformSprite.Random{background-position: -200px -9px}
span.InformSprite.Magnify{background-position: -250px -9px}
span.InformSprite.Location{background-position: -298px -9px}
span.InformSprite.Bubble{background-position: -346px -9px}
span.InformSprite.ElipsisBubble{background-position: -394px -9px}
span.InformSprite.Plus{background-position: -442px -9px}
span.InformSprite.Time{background-position: -9px -57px}
span.InformSprite.Eye{background-position: -57px -57px}
span.InformSprite.Target{background-position: -105px -57px}
span.InformSprite.Redflag{background-position: -153px -57px}
span.InformSprite.Flags{background-position: -200px -57px}
span.InformSprite.Graph{background-position: -250px -57px}
span.InformSprite.Chart{background-position: -298px -57px}
span.InformSprite.Envelope{background-position: -346px -57px}
span.InformSprite.Gear{background-position: -394px -57px}
span.InformSprite.Gears{background-position: -442px -57px}
span.InformSprite.Skull{background-position: -9px -106px}
span.InformSprite.SkullBones{background-position: -57px -106px}
span.InformSprite.Bird{background-position: -105px -106px}
span.InformSprite.Present{background-position: -153px -106px}
span.InformSprite.Thundercloud{background-position: -200px -106px}
span.InformSprite.Bandaid{background-position: -250px -106px}
span.InformSprite.Saturn{background-position: -298px -106px}
span.InformSprite.Star{background-position: -346px -106px}
span.InformSprite.Heart{background-position: -394px -106px}
span.InformSprite.Key{background-position: -442px -106px}
span.InformSprite.Ipod{background-position: -9px -152px}
span.InformSprite.Iphone{background-position: -57px -152px}
span.InformSprite.Cabinet{background-position: -105px -152px}
span.InformSprite.Coffee{background-position: -153px -152px}
span.InformSprite.Briefcase{background-position: -200px -152px}
span.InformSprite.Toolcase{background-position: -250px -152px}
span.InformSprite.Suitcase{background-position: -298px -152px}
span.InformSprite.Airplane{background-position: -346px -152px}
span.InformSprite.Spraypaint{background-position: -394px -152px}
span.InformSprite.MailInbox{background-position: -442px -154px}
span.InformSprite.WallPicture{background-position: -9px -200px}
span.InformSprite.Photos{background-position: -57px -200px}
span.InformSprite.FilmRoll{background-position: -105px -200px}
span.InformSprite.Drawer{background-position: -153px -200px}
span.InformSprite.FilmStrip{background-position: -200px -200px}
span.InformSprite.FilmStrip2{background-position: -250px -200px}
span.InformSprite.Gas{background-position: -298px -200px}
span.InformSprite.Cutlery{background-position: -346px -200px}
span.InformSprite.Battery{background-position: -394px -200px}
span.InformSprite.Beaker{background-position: -442px -200px}
span.InformSprite.Outlet{background-position: -9px -250px}
span.InformSprite.Pinetree{background-position: -57px -250px}
span.InformSprite.House{background-position: -105px -250px}
span.InformSprite.Padlock{background-position: -153px -250px}
span.InformSprite.Network{background-position: -200px -250px}
span.InformSprite.Cloud{background-position: -250px -250px}
span.InformSprite.Download{background-position: -298px -250px}
span.InformSprite.BookmarkRibbon{background-position: -346px -250px}
span.InformSprite.Flag{background-position: -394px -250px}
span.InformSprite.Signpost{background-position: -442px -250px}
span.InformSprite.Brightness{background-position: -9px -298px}
span.InformSprite.Contrast{background-position: -57px -298px}
span.InformSprite.Runner{background-position: -105px -298px}
span.InformSprite.Zap{background-position: -153px -298px}
span.InformSprite.MusicNote{background-position: -200px -298px}
span.InformSprite.Microphone{background-position: -250px -298px}
span.InformSprite.Tshirt{background-position: -298px -298px}
span.InformSprite.Paperclip{background-position: -346px -298px}
span.InformSprite.Monitor{background-position: -394px -298px}
span.InformSprite.Tv{background-position: -442px -297px}
span.InformSprite.Compass{background-position: -9px -346px}
span.InformSprite.Pin{background-position: -57px -346px}
span.InformSprite.Radar{background-position: -105px -346px}
span.InformSprite.Location{background-position: -153px -346px}
span.InformSprite.Telephone{background-position: -200px -346px}
span.InformSprite.Baby{background-position: -250px -346px}
span.InformSprite.Ekg{background-position: -298px -346px}
span.InformSprite.Stopwatch{background-position: -346px -346px}
span.InformSprite.MedicalBag{background-position: -394px -346px}
span.InformSprite.ShoppingCart{background-position: -442px -346px}
span.InformSprite.Dashboard{background-position: -9px -393px}
span.InformSprite.Dogpaw{background-position: -57px -393px}
span.InformSprite.Calendar{background-position: -105px -393px}
span.InformSprite.Lightbulb{background-position: -153px -393px}
span.InformSprite.Trophy{background-position: -200px -393px}
span.InformSprite.Camera{background-position: -250px -393px}
span.InformSprite.Wineglass{background-position: -298px -393px}
span.InformSprite.Beerglass{background-position: -346px -391px}
span.InformSprite.Dumbbells{background-position: -394px -393px}
span.InformSprite.Buoy{background-position: -442px -393px}
span.InformSprite.Beaker2{background-position: -9px -440px}
span.InformSprite.Testtube{background-position: -57px -440px}
span.InformSprite.Thermometer{background-position: -105px -440px}
span.InformSprite.Pill{background-position: -153px -440px}
span.InformSprite.Equalizer{background-position: -200px -440px}
span.InformSprite.Book{background-position: -250px -440px}
span.InformSprite.Puzzle{background-position: -298px -440px}
span.InformSprite.Palette{background-position: -346px -440px}
span.InformSprite.Umbrella{background-position: -394px -440px}
span.InformSprite.CoffeeCup{background-position: -442px -440px}
span.InformSprite.Gameplan{background-position: -9px -490px}
span.InformSprite.Walk{background-position: -57px -490px}
span.InformSprite.Map{background-position: -105px -490px}
span.InformSprite.IndexCards{background-position: -153px -490px}
span.InformSprite.Piano{background-position: -200px -490px}
span.InformSprite.Sliders{background-position: -250px -490px}
span.InformSprite.Widescreen{background-position: -298px -490px}
span.InformSprite.Badge{background-position: -346px -490px}
span.InformSprite.Chicken{background-position: -394px -490px}
span.InformSprite.Bug{background-position: -442px -490px}
span.InformSprite.SingleUser{background-position: -9px -539px}
span.InformSprite.Group{background-position: -57px -537px}
span.InformSprite.Navigation{background-position: -105px -537px}
span.InformSprite.Balloon{background-position: -153px -537px}
span.InformSprite.Bowandarrow{background-position: -200px -537px}
span.InformSprite.Controller{background-position: -250px -537px}
span.InformSprite.Check{background-position: -298px -537px}
span.InformSprite.Hanger{background-position: -346px -537px}
span.InformSprite.Piggybank{background-position: -394px -537px}
span.InformSprite.Headphones{background-position: -442px -537px}
span.InformSprite.Landscape{background-position: -9px -586px}
span.InformSprite.Stats{background-position: -57px -586px}
span.InformSprite.Idcard{background-position: -105px -586px}
span.InformSprite.Bullhorn{background-position: -153px -586px}
span.InformSprite.Food{background-position: -200px -586px}
span.InformSprite.Moon{background-position: -250px -586px}
span.InformSprite.Sock{background-position: -298px -586px}
span.InformSprite.Bone{background-position: -346px -586px}
span.InformSprite.Golf{background-position: -394px -586px}
span.InformSprite.Dice{background-position: -442px -586px}
.Sprite16{background: url("https://i.vgy.me/NqIq2T.png") 0 0 no-repeat;display: inline-block;height: 16px;width: 16px;vertical-align: top}
.SpDashboard, .SpOptions, .SpCog{background-position: 0 -148px}
.SpSettings{background-position: -16px -212px}
.SpNotifications, .SpGlobe{background-position: -32px -212px}
.SpSignOut, .SpExit{background-position: -48px -212px}
.SpMarker{background-position: -64px -212px}
.SpDocuments{background-position: -80px -212px}
.SpInbox, .SpEnvelope{background-position: 0 -228px}
.SpInmail{background-position: -16px -228px}
.SpRoundBubble{background-position: -32px -228px}
.SpSquareBubble{background-position: -48px -228px}
.SpRoundBubbles{background-position: -64px -228px}
.SpSquareBubbles{background-position: -80px -228px}
.SpTag{background-position: 0 -244px}
.SpWrite{background-position: -16px -244px}
.SpLock{background-position: -32px -244px}
.SpRoundAlert{background-position: -48px -244px}
.SpTriangleAlert{background-position: -64px -244px}
.SpBookmarks, .SpStar{background-position: -80px -244px}
.SpSearch{background-position: 0 -260px}
.SpTrash{background-position: -16px -260px}
.SpUser{background-position: -32px -260px}
.SpRefresh{background-position: -48px -260px}
.SpPencil{background-position: -64px -260px}
.SpPlus{background-position: -80px -260px}
.SpDashboard, .SpCog{background-position: 0 -276px}
.SpSettings{background-position: -16px -276px}
.SpNotifications, .SpGlobe{background-position: -32px -276px}
.SpSignOut, .SpExit{background-position: -48px -276px}
.SpMarker{background-position: -64px -276px}
.SpDocuments{background-position: -80px -276px}
.SpInbox, .SpEnvelope{background-position: 0 -292px}
.SpInmail{background-position: -16px -292px}
.SpRoundBubble{background-position: -32px -292px}
.SpSquareBubble{background-position: -48px -292px}
.SpRoundBubbles{background-position: -64px -292px}
.SpSquareBubbles{background-position: -80px -292px}
.SpTag{background-position: 0 -308px}
.SpWrite{background-position: -16px -308px}
.SpLock{background-position: -32px -308px}
.SpRoundAlert{background-position: -48px -308px}
.SpTriangleAlert{background-position: -64px -308px}
.SpBookmarks, .SpStar{background-position: -80px -308px}
.SpSearch{background-position: 0 -324px}
.SpTrash{background-position: -16px -324px}
.SpUser{background-position: -32px -324px}
.SpRefresh{background-position: -48px -324px}
.SpPencil{background-position: -64px -324px}
.SpPlus{background-position: -80px -324px}
.SpDashboard, .SpCog{background-position: 0 -84px}
.SpSettings{background-position: -16px -84px}
.SpNotifications, .SpGlobe{background-position: -32px -84px}
.SpSignOut, .SpExit{background-position: -48px -84px}
.SpMarker{background-position: -64px -84px}
.SpDocuments{background-position: -80px -84px}
.SpInbox, .SpEnvelope{background-position: 0 -100px}
.SpInmail{background-position: -16px -100px}
.SpRoundBubble{background-position: -32px -100px}
.SpSquareBubble{background-position: -48px -100px}
.SpRoundBubbles{background-position: -64px -100px}
.SpSquareBubbles{background-position: -80px -100px}
.SpTag{background-position: 0 -116px}
.SpWrite{background-position: -16px -116px}
.SpLock{background-position: -32px -116px}
.SpRoundAlert{background-position: -48px -116px}
.SpTriangleAlert{background-position: -64px -116px}
.SpBookmarks, .SpStar{background-position: -80px -116px}
.SpSearch{background-position: 0 -132px}
.SpTrash{background-position: -16px -132px}
.SpUser{background-position: -32px -132px}
.SpRefresh{background-position: -48px -132px}
.SpPencil{background-position: -64px -132px}
.SpPlus{background-position: -80px -132px}
.SpDashboard, .SpCog{background-position: 0 -148px}
.SpSettings{background-position: -16px -148px}
.SpNotifications, .SpGlobe{background-position: -32px -148px}
.SpSignOut, .SpExit{background-position: -48px -148px}
.SpMarker{background-position: -64px -148px}
.SpDocuments{background-position: -80px -148px}
.SpInbox, .SpEnvelope{background-position: 0 -164px}
.SpInmail{background-position: -16px -164px}
.SpRoundBubble{background-position: -32px -164px}
.SpSquareBubble{background-position: -48px -164px}
.SpRoundBubbles{background-position: -64px -164px}
.SpSquareBubbles{background-position: -80px -164px}
.SpTag{background-position: 0 -180px}
.SpWrite{background-position: -16px -180px}
.SpLock{background-position: -32px -180px}
.SpRoundAlert{background-position: -48px -180px}
.SpTriangleAlert{background-position: -64px -180px}
.SpBookmarks, .SpStar{background-position: -80px -180px}
.SpSearch{background-position: 0 -196px}
.SpTrash{background-position: -16px -196px}
.SpUser{background-position: -32px -196px}
.SpRefresh{background-position: -48px -196px}
.SpPencil{background-position: -64px -196px}
.SpPlus{background-position: -80px -196px}
body.embed #Content{float: none;margin: 0;width: auto}
body.embed .InformMessages{display: none}
.EmbedCommentForm{padding: 0;border-top: 1px solid #fff}
.EmbedCommentForm .TextBox{width: 100%;height: 50px;min-height: 50px;padding: 3px;border-radius: 0;font-size: 12px}
.Embed .Buttons{font-size: 11px;text-align: right}
.EmbedCommentForm .Author{display: inline-block;font-size: 11px;color: #777;padding: 0 8px 0 0}
.Embed .CommentForm input.Button{font-size: 12px}
.Embed .Foot{background: none;border: none;text-align: right}
.Embed .MorePager a{background: none;border: none;padding: 0}
.Embed .MorePager a.Loading, .Embed .MorePager a.Loading:hover{text-decoration: none !important}
.Embed .Administration{display: none}
.Embed .MorePager{padding: 2px 8px 4px}
.RegardingEvent{padding: 10px;position: relative;padding-left: 38px;color: #fff !important;text-shadow: 0 1px 1px #000;text-align: left !important;border-radius: 4px;background: #000 !important;background: rgba(0, 0, 0, 0.7) !important}
.RegardingEvent span.InformSprite{top: 5px;left: 5px}
.RegardingEvent a.ReportedUser, .RegardingEvent a.ReportingUser{color: #cfecff}
.RegardingEvent .ReportedReason{padding: 5px;font-style: italic}
.RegardingEvent .RegardingTime{font-size: 9px;text-transform: uppercase;color: #b1b1b1}
.RegardingActions{position: relative;overflow: hidden;height: 100%;padding: 0 10px;margin-bottom: 10px}
.RegardingActions .ActionButton{padding: 0 5px 2px 5px;display: inline-block;margin-right: 4px;color: #fff !important;text-shadow: 0 1px 1px #000;text-align: left !important;border-bottom-right-radius: 4px;border-bottom-left-radius: 4px;background: #000 !important;background: rgba(0, 0, 0, 0.7) !important}
.RegardingActions .ActionButton a{color: #cfecff;font-size: 10px;text-transform: uppercase}
.PhotoWrap{position: relative;display: inline-block;line-height: 1}
.ProfilePhoto{height: 40px;width: 40px;vertical-align: bottom}
.ProfilePhotoSmall{height: 24px;width: 24px;vertical-align: bottom}
.ProfilePhotoMedium{height: 40px;width: 40px}
.ProfilePhotoLarge{width: 200px}
.PhotoGrid{line-height: 32px;margin: 2px -2px}
.PhotoGrid img{margin: 2px;vertical-align: text-bottom;height: 32px;width: 32px}
.PhotoGridSmall{line-height: 24px;margin: 1px -1px}
.PhotoGridSmall img{margin: 1px;vertical-align: text-bottom;height: 24px;width: 24px}
.CategoryPhoto{max-height: 64px}
.PhotoGrid .UserPicture{display: inline-block}
.PhotoGrid .UserPicture *{vertical-align: bottom}
.PhotoGrid .Username{display: inline-block;line-height: 32px}
.PhotoGridSmall .Username{line-height: 24px}
.Reactions{position: relative;font-size: 11px;line-height: 18px;margin-left: : -10px}
.Reactions > a.React{margin: 0 10px;padding: 0}
.Reactions > a.React > .ReactSprite{margin-right: 2px}
.SpEditProfile{background-image: url("https://i.vgy.me/oTNrzQ.png");background-position: -245px -29px}
.Handle > .SpEditProfile, .NavButton > .SpEditProfile{display: inline-block;width: 14px;height: 14px;line-height: 14px;vertical-align: top}
.ReactSprite{display: inline-block;width: 16px;height: 16px;margin-right: .3em;line-height: 18px;vertical-align: top;background-image: url("https://i.vgy.me/oTNrzQ.png");background-position: 16px 16px;background-repeat: no-repeat}
.ReactEverything{background-position: -197px -53px}
.ReactAwesome{background-position: -269px -6px}
.ReactFeature{background-position: -280px -60px}
.ReactFlag{background-position: -54px -52px}
.ReactInsightful{background-position: -149px -6px}
.ReactOffTopic{background-position: -173px -6px}
.ReactAbuse{background-position: -6px -52px}
.ReactSpam{background-position: -125px -6px}
.ReactTroll{background-position: -101px -6px}
.ReactPromote{background-position: -50px -29px}
.ReactDisagree{background-position: -28px -5px}
.ReactAgree{background-position: -4px -5px}
.ReactDislike{background-position: -28px -28px}
.ReactLike{background-position: -4px -31px}
.ReactDown{background-position: -220px -29px}
.ReactUp{background-position: -195px -30px}
.ReactWTF{background-position: -76px -5px}
.ReactLOL{background-position: -52px -5px}
.ReactQuote{background-position: -316px -6px}
.ReactInfraction{background-position: -100px -53px}
.ReactAccept{background-position: -6px -102px}
.ReactReject{background-position: -342px -6px}
.ReactFacebook{background-position: -29px -124px}
.ReactTwitter{background-position: -53px -124px}
.ReactGooglePlus{background-position: -77px -124px}
.ReactMessage{background-position: -101px -102px}
.ReactWarn{background-position: -222px -6px}
.MenuItems a:hover .ReactSprite, .MenuItems a:hover .Sprite{background-image: url("https://images.v-cdn.net/sprites-14-fff.png")}
.UserReactionWrap .ReactSprite{background-image: url("https://images.v-cdn.net/sprites-14-000-bordered.png")}
.ActionBlock{margin: 15px 0 5px;font-style: italic}
.Video.YouTube .VideoPlayer{display: none}
.Video.YouTube .VideoPreview{cursor: pointer;position: relative;max-width: 100%;display: inline-block;height: auto}
.Video.YouTube .VideoPreview:after{background: url("https://images.v-cdn.net/youtube-overlay-button.png") 0 -44px no-repeat transparent;position: absolute;display: block;content: '';top: 50%;left: 50%;margin-left: -30px;margin-top: -22px;height: 44px;width: 60px}
.Video.YouTube .VideoPreview:hover:after{background-position: 0 0}
.Video.YouTube .VideoPreview img{max-width: 100%;height: auto !important}
.Section-Discussion .Message iframe, .Section-BestOf iframe{max-width: 100%}
.Section-BestOf iframe{height: auto}
.Media{margin: 5px 0 10px}
.Media, .Media .Media-Body{overflow: hidden;zoom: 1}
.Media .Img{float: left;margin-right: 10px}
.Media .Img img{display: block}
.Media .ImgExt{float: right;margin-left: 10px}
.Item h2 + .Media, .Item h3 + .Media{margin-top: 0}
.Hidden{display: none}
ul.DataList div.Meta span.Category{float: right;padding: 0 4px;margin-right: 5px;border: 1px solid #aea;border-radius: 2px;background: #b0f0b0;color: #484}
ul.DataList div.Meta span.Category:hover{background: #f0fff0}
.sr-only{position: absolute;width: 1px;height: 1px;margin: -1px;padding: 0;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
ul.token-input-list{box-sizing: border-box;border: 1px solid #aaa;color: #333;font-size: 15px;margin: 0 !important;padding: 3px;overflow: hidden;height: auto !important;height: 1%;width: 100%;cursor: text;min-height: 1px;z-index: 999;background-color: #fff;list-style-type: none}
ul.token-input-list-focus, ul.token-input-list-focus input{background: #ffe}
ul.token-input-list li input{border: 0;width: 100px;padding: 3px 3px;margin: 2px 0}
li.token-input-token{overflow: hidden;height: auto !important;height: 1%;margin-right: 3px;padding: 1px 5px;line-height: 20px;cursor: default;border: 1px solid #999;border-radius: 2px;float: left;font-size: 13px}
li.token-input-token.not-allowed{background-color: #ffc2c2;color: #c91313;border: 1px solid #ff3232}
li.token-input-token.not-allowed span{color: #c91313}
li.token-input-token p{display: inline;padding: 0;margin: 0;line-height: 1.4;vertical-align: middle}
li.token-input-token span{margin-left: 5px;font-weight: bold;cursor: pointer;font-family: arial;font-size: 13px;vertical-align: middle}
li.token-input-selected-token{background-color: #eee}
li.token-input-selected-token.not-allowed{background-color: #f00;color: #fff;border: 1px solid #ff3232}
li.token-input-selected-token.not-allowed span{color: #fff}
li.token-input-input-token{float: left}
div.token-input-dropdown{position: absolute;background-color: #fff;overflow: hidden;border: 1px solid #aaa;border-top-width: 0;cursor: default;z-index: 1001;padding: 0 3px}
div.token-input-dropdown p{margin: 0;padding: 5px}
div.token-input-dropdown ul{margin: 0 -3px !important;padding: 0}
div.token-input-dropdown ul li{background-color: #fff;padding: 3px 6px}
div.token-input-dropdown ul li.token-input-dropdown-item{background-color: #fff}
div.token-input-dropdown ul li.token-input-dropdown-item2{background-color: #fff}
div.token-input-dropdown ul li em{font-weight: bold;font-style: none}
div.token-input-dropdown ul li.token-input-selected-dropdown-item{background-color: #eee}
.atwho-view{font: normal 14px/1.5em 'lucida grande', 'Lucida Sans Unicode', tahoma, sans-serif;position: absolute;top: 0;left: 0;display: none;margin-top: 18px;background: #fff;min-width: 120px;z-index: 100010;border-radius: 2px;overflow: hidden;box-shadow: 0 5px 10px #eee;box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2)}
.atwho-view .cur{background: #1e79a7;color: #fff}
.atwho-view .cur small{color: #fff}
.atwho-view strong{color: #1e79a7}
.atwho-view .cur strong{color: #fff;font-weight: bold}
.atwho-view ul{list-style: none;padding: 0;margin: auto}
.atwho-view ul li{display: block;border-bottom: 1px solid #eee;border-bottom: 1px solid rgba(0, 0, 0, 0.05);cursor: pointer;padding: 0 5px;line-height: 34px}
.atwho-view ul li:last-child{border: 0}
.atwho-view small{font-size: smaller;color: #777;font-weight: 400}
.at-suggest-emoji .emoji-wrap{display: inline-block;width: 34px;overflow: hidden;line-height: 34px;text-align: center;vertical-align: top}
.at-suggest-emoji .emoji-wrap > *{display: inline-block;line-height: 34px}
.at-suggest-emoji .emoji-name{display: inline-block;line-height: 34px;vertical-align: top}
.AlignLeft{margin: 0 10px 10px 0;text-align: left}
.AlignCenter, .bbcode_center{margin: 0 auto;display: block;text-align: center}
.AlignRight{margin: 0 0 10px 10px;text-align: right}
.bbcode_left{text-align: left}
.bbcode_right{text-align: right}
.SocialIcon{display: inline-block;overflow: hidden;font-weight: bold;line-height: 24px;color: #fff !important;text-decoration: none;vertical-align: middle}
.SocialIcon.HasText{min-width: 210px;line-height: 32px}
.SocialIcon .Icon{width: 24px;height: 24px}
.SocialIcon.HasText .Icon{width: 32px;height: 32px}
.SocialIcon .Text{padding: 0 15px 0 10px;border-left: 1px solid #eee;border-left: 1px solid rgba(0, 0, 0, 0.1)}
.SocialIcon{-webkit-transition: background-color 100ms;transition: background-color 100ms}
.SocialIcon .Icon, .SocialIcon .Text{display: block;float: left;vertical-align: top}
.SocialIcon .Icon{background-image: url("https://i.vgy.me/YpRXqf.png");background-repeat: no-repeat;background-size: 24px 192px}
.SocialIcon.HasText .Icon{background-size: 32px 256px;background-image: url("https://i.vgy.me/1U7aSJ.png")}
@media (min-device-pixel-ratio: 2){.SocialIcon .Icon{background-image: url("https://lowendtalk.com/applications/dashboard/design/images/socialcons-small@2x.png")}
.SocialIcon.HasText .Icon{background-image: url("https://lowendtalk.com/applications/dashboard/design/images/socialcons@2x.png")}}
.SocialIcon-Facebook .Icon{background-position: 0 -24px}
.SocialIcon-Facebook.HasText .Icon{background-position: 0 -32px}
.SocialIcon-Facebook, .SocialIcon-Facebook.HasText .Icon{background-color: #36609e}
.SocialIcon-Facebook:hover{background-color: #294978}
.SocialIcon-Twitter .Icon{background-position: 0 -144px}
.SocialIcon-Twitter.HasText .Icon{background-position: 0 -192px}
.SocialIcon-Twitter, .SocialIcon-Twitter.HasText .Icon{background-color: #2aa8df}
.SocialIcon-Twitter:hover{background-color: #1c8aba}
.SocialIcon-Google .Icon{background-position: 0 -72px}
.SocialIcon-Google.HasText .Icon{background-position: 0 -96px}
.SocialIcon-Google, .SocialIcon-Google.HasText .Icon{background-color: #da5442}
.SocialIcon-Google:hover{background-color: #c33926}
.SocialIcon-OpenID .Icon{background-position: 0 -120px}
.SocialIcon-OpenID.HasText .Icon{background-position: 0 -160px}
.SocialIcon-OpenID, .SocialIcon-OpenID.HasText .Icon{background-color: #f7921c}
.SocialIcon-OpenID:hover{background-color: #d87808}
.SocialIcon-LinkedIn .Icon{background-position: 0 -96px}
.SocialIcon-LinkedIn.HasText .Icon{background-position: 0 -128px}
.SocialIcon-LinkedIn, .SocialIcon-LinkedIn.HasText .Icon{background-color: #066c9a}
.SocialIcon-LinkedIn:hover{background-color: #044a69}
.SocialIcon-Disqus .Icon{background-position: 0 0}
.SocialIcon-Disqus, .SocialIcon-Disqus.HasText .Icon{background-color: #2e9fff}
.SocialIcon-Disqus:hover{background-color: #0087fa}
.SocialIcon-GitHub .Icon{background-position: 0 -48px}
.SocialIcon-GitHub.HasText .Icon{background-position: 0 -64px}
.SocialIcon-GitHub, .SocialIcon-GitHub.HasText .Icon{background-color: #6b9ecf}
.SocialIcon-GitHub:hover{background-color: #4485c3}
.MeBox-SignIn.Inline .SocialIcon{display: inline-block}
.pull-right{float: right !important}
.pull-left{float: left !important}
.item-attachment dl{margin-top: 0;margin-bottom: 20px}
.item-attachment dt{font-weight: 700}
.item-attachment dd{margin-left: 0}
.item-attachment dt, .item-attachment dd{line-height: 20px}
.item-attachment .dl-horizontal dt{float: left;width: 160px;clear: left;text-align: right;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}
.item-attachment .dl-horizontal dd{margin-left: 180px}
.item-attachment .dl-columns{overflow: hidden;margin-right: -10px;margin-left: -10px}
.item-attachment .dl-columns:before, .item-attachment .dl-columns:after{display: table;content: " "}
.item-attachment .dl-columns:after{clear: both}
.item-attachment .dl-columns dt{width: 20%;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}
.item-attachment .dl-columns dd{width: 30%}
.item-attachment .dl-columns dt, .item-attachment .dl-columns dd{float: left;padding: 0 10px;box-sizing: border-box}
.item-attachment .media{overflow: hidden}
.item-attachment .media:before, .item-attachment .media:after{display: table;content: " "}
.item-attachment .media:after{clear: both}
.item-attachment .media > .pull-left{margin-right: 10px}
.item-attachment .media > .pull-right{margin-right: 10px}
.item-attachment .media-body{overflow: hidden;zoom: 1}
.item-attachment .media-object{display: block}
.item-attachment .media-heading{margin: 0 0 5px !important}
.item-attachment .media-list{padding-left: 0;list-style: none}
.item-attachment .alert{padding: 12px;margin-bottom: 20px;color: #222;background-color: #d8ecfc;border-color: #d8ecfc;border-style: solid;border-width: 1px;border-radius: 2px}
.item-attachment .alert a{color: #090909}
.item-attachment .alert hr{border-top-color: #c0e0fa}
.item-attachment .alert h4{margin-top: 0;color: inherit}
.item-attachment .alert p, .item-attachment .alert ul{margin-bottom: 0}
.item-attachment .alert p + p{margin-top: 5px}
.item-attachment .alert-info{color: #222;background-color: #f9edbe;border-color: #f9edbe}
.item-attachment .alert-info a{color: #090909}
.item-attachment .alert-info hr{border-top-color: #f7e7a7}
.item-attachment .alert-warning{color: #222;background-color: #ffcc00;border-color: #ffcc00}
.item-attachment .alert-warning a{color: #090909}
.item-attachment .alert-warning hr{border-top-color: #e6b800}
.item-attachment .alert-danger{color: #fff;background-color: #b90000;border-color: #b90000}
.item-attachment .alert-danger a{color: #e6e6e6}
.item-attachment .alert-danger hr{border-top-color: #a00}
.item-attachment .item-heading{margin-bottom: 0 !important;font-weight: 500}
.item-attachment .item-body{overflow: hidden}
.item-attachment .item-body:before, .item-attachment .item-body:after{display: table;content: " "}
.item-attachment .item-body:after{clear: both}
.item-attachment .item-body > *:first-child{margin-top: 0}
.item-attachment .item-body > *:last-child{margin-bottom: 0}
.item-attachment .item-header + .item-body{margin-top: 5px}
.item-attachment .item-meta{font-size: 12px;line-height: 20px;color: #999}
.item-attachment .item-meta > span{padding-right: 5px;padding-left: 5px}
.item-attachment .item-meta > span:first-child{padding-left: 0}
.item-attachment .item-meta > span:last-child{padding-right: 0}
.item-attachment{margin-top: 20px}
.item-attachment .alert{margin-bottom: 0}
.item-attachment .media-object .icon{display: block;min-width: 32px;font-size: 32px;text-align: center;line-height: 1}
.twitter-card-preload{opacity: 0}
.twitter-card-loaded{-webkit-transition: all 0.2s ease;transition: all 0.2s ease;opacity: 1}
@-webkit-keyframes highlight{0%{background-color: #ff9}
10%{background-color: #ff9}}
@keyframes highlight{0%{background-color: #ff9}
10%{background-color: #ff9}}
.highlight-effect{-webkit-animation: highlight .8s;animation: highlight .8s}
.Groups.Section-DiscussionList .Group-Header, .Section-Group.Section-Discussion .Group-Header{margin-bottom: 0}
.Groups.Section-DiscussionList #Panel, .Section-Group.Section-Discussion #Panel{float: none;position: absolute}
.Groups.Section-DiscussionList .HomepageTitle{display: none}
.jcrop-holder{direction: ltr;text-align: left}
.jcrop-vline, .jcrop-hline{background: #ffffff url("https://lowendtalk.com/applications/dashboard/design/images/jcrop.gif");font-size: 0;position: absolute}
.jcrop-vline{height: 100%;width: 1px !important}
.jcrop-vline.right{right: 0}
.jcrop-hline{height: 1px !important;width: 100%}
.jcrop-hline.bottom{bottom: 0}
.jcrop-tracker{height: 100%;width: 100%;-webkit-tap-highlight-color: transparent;-webkit-touch-callout: none;-moz-user-select: none;-ms-user-select: none;user-select: none;-webkit-user-select: none}
.jcrop-handle{background-color: #333333;border: 1px #eeeeee solid;width: 7px;height: 7px;font-size: 1px}
.jcrop-handle.ord-n{left: 50%;margin-left: -4px;margin-top: -4px;top: 0}
.jcrop-handle.ord-s{bottom: 0;left: 50%;margin-bottom: -4px;margin-left: -4px}
.jcrop-handle.ord-e{margin-right: -4px;margin-top: -4px;right: 0;top: 50%}
.jcrop-handle.ord-w{left: 0;margin-left: -4px;margin-top: -4px;top: 50%}
.jcrop-handle.ord-nw{left: 0;margin-left: -4px;margin-top: -4px;top: 0}
.jcrop-handle.ord-ne{margin-right: -4px;margin-top: -4px;right: 0;top: 0}
.jcrop-handle.ord-se{bottom: 0;margin-bottom: -4px;margin-right: -4px;right: 0}
.jcrop-handle.ord-sw{bottom: 0;left: 0;margin-bottom: -4px;margin-left: -4px}
.jcrop-dragbar.ord-n, .jcrop-dragbar.ord-s{height: 7px;width: 100%}
.jcrop-dragbar.ord-e, .jcrop-dragbar.ord-w{height: 100%;width: 7px}
.jcrop-dragbar.ord-n{margin-top: -4px}
.jcrop-dragbar.ord-s{bottom: 0;margin-bottom: -4px}
.jcrop-dragbar.ord-e{margin-right: -4px;right: 0}
.jcrop-dragbar.ord-w{margin-left: -4px}
.jcrop-light .jcrop-vline, .jcrop-light .jcrop-hline{background: #ffffff;filter: alpha(opacity=70) !important;opacity: 0.7 !important}
.jcrop-light .jcrop-handle{-moz-border-radius: 3px;-webkit-border-radius: 3px;background-color: #000000;border-color: #ffffff;border-radius: 3px}
.jcrop-dark .jcrop-vline, .jcrop-dark .jcrop-hline{background: #000000;filter: alpha(opacity=70) !important;opacity: 0.7 !important}
.jcrop-dark .jcrop-handle{-moz-border-radius: 3px;-webkit-border-radius: 3px;background-color: #ffffff;border-color: #000000;border-radius: 3px}
.solid-line .jcrop-vline, .solid-line .jcrop-hline{background: #ffffff}
.jcrop-holder img, img.jcrop-preview{max-width: none}
.padded{margin-top: 1.125rem;margin-bottom: 1.125rem}
.padded-top{margin-top: 1.125rem}
.padded-bottom{margin-bottom: 1.125rem}
.padded-left{margin-left: 1.125rem}
.padded-right{margin-right: 1.125rem}
.flex{display: -webkit-box;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-box-pack: justify;-webkit-justify-content: space-between;-ms-flex-pack: justify;justify-content: space-between;-webkit-box-align: center;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.flex > *{margin-right: 0.28125rem}
.flex > *:last-child{margin-right: 0}
.flex-wrap{-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap}
.shrink{-webkit-flex-shrink: 1;-ms-flex-negative: 1;flex-shrink: 1}
.grow{-webkit-box-flex: 1;-webkit-flex-grow: 1;-ms-flex-positive: 1;flex-grow: 1}
.no-shrink{-webkit-flex-shrink: 0;-ms-flex-negative: 0;flex-shrink: 0}
.no-grow{-webkit-box-flex: 0;-webkit-flex-grow: 0;-ms-flex-positive: 0;flex-grow: 0}
.pull-left{float: left}
.pull-right{float: right}
.Hidden, .hidden{display: none}
.progress{background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat}
.foggy{position: relative;-webkit-filter: blur(2px)}
.foggy input{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.foggy::before{position: absolute;display: block;width: 100%;height: 100%;opacity: .5;background-color: #fff;z-index: 1;content: ''}
.sidebar_newsletter .form-group .submit_field{cursor: pointer;font-size: 11px;padding: 7px;background: #f8f8f8;background: -webkit-gradient(linear, center bottom, center top, from(#cccccc), to(#ffffff));background: -moz-linear-gradient(top, #ffffff, #cccccc);-pie-background: linear-gradient(top, #ffffff, #cccccc);background: linear-gradient(top, #ffffff, #cccccc);color: #02475A;text-shadow: 0 1px 0 #fff;border: 1px solid #999;border-radius: 3px;-moz-border-radius: 3px;-webkit-border-radius: 3px;box-shadow: 0px 0px 2px #999;-moz-box-shadow: 0px 0px 2px #999;-webkit-box-shadow: 0px 0px 2px #999;white-space: nowrap;margin-top: 10px}
.sidebar_newsletter .form-group .email_field,.es_txt_email{width: 91%;padding: 5px;background: #fff;border: 1px solid #a3e6ff}
.es_subscription_message.error{clear:both;display: block}
.spinnerprogress{background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat;width: 25px;display: inline-block}
@charset "UTF-8";@-webkit-keyframes spinnerLoader{0%{-webkit-transform: rotate(73deg);transform: rotate(73deg)}
100%{-webkit-transform: rotate(433deg);transform: rotate(433deg)}}
@keyframes spinnerLoader{0%{-webkit-transform: rotate(73deg);transform: rotate(73deg)}
100%{-webkit-transform: rotate(433deg);transform: rotate(433deg)}}
em{font-style: italic}
.js-focus-visible :focus:not(.focus-visible){outline: none}
.sr-only{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
.isCentered{text-align: center}
.isHidden{display: none !important}
body.isMobile .box-crop .box-source{display: none}
body.isMobile .change-picture .change-picture-instructions{display: none}
@media (max-width: 600px){.box-crop .box-source{display: none}
.change-picture .change-picture-instructions{display: none}}
button.Close{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0}
.Close-x{color: #000;font-family: arial;font-size: 22px;font-weight: bold;padding: 0}
.buttonIcon{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0;cursor: pointer;background: none;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;height: 36px;width: 36px;min-width: 36px;padding: 0;color: #74787e}
.buttonIcon:visited{color: #74787e}
.buttonIcon .icon{display: block}
.buttonIcon.isOpen{color: #0291db}
.buttonIcon:focus, .buttonIcon:hover{color: #0291db}
.icon-close{display: block;margin: auto;width: 12px;height: 12px}
.categoryList-heading + .DataTableWrap > .categoryList-genericHeading{display: none}
.Title-Icon{display: inline-block;margin-left: 0.15em;margin-right: 0.15em}
.Title-PrivateIcon{height: 0.8em;width: 0.8em;vertical-align: -0.05;opacity: 0.4}
.Title-SecretIcon{height: 0.8em;width: 1.1em;vertical-align: -0.1em;opacity: 0.4}
.Popup .Content > h1:first-child, .Popup .Content > h2:first-child, .Popup .Content > h3:first-child{font-size: 20px;margin-top: 0;margin-bottom: 14px}
.authenticateUserCol{padding: 0 26px;margin: auto;width: 386px;max-width: 100%;box-sizing: border-box}
.authenticateUserCol .pageTitle{text-align: center;margin-bottom: 18px}
.authenticateUserCol .button.button-fullWidth{margin-bottom: 18px}
.authenticateUserCol .button.button-fullWidth.button-sso{margin-bottom: 12px}
.authenticateUserCol .icon{display: inline-block;width: 24px;height: 24px;vertical-align: middle}
.authenticateUserCol .iconLarge{width: 32px;height: 32px}
.authenticateUser-photoCrop, .authenticateUser-imageWrap{display: block;width: 100%;max-width: 117px}
.authenticateUser-photoCrop{overflow: hidden;border-radius: 50%}
.authenticateUser-imageWrap{position: relative;margin: auto}
.authenticateUser-icon{position: absolute;bottom: 0;right: 0;display: block;width: 42px;height: 42px;background-color: #fff;border-style: solid;border-width: 3px;border-color: #fff;border-radius: 50%}
.authenticateUser-photo{display: block;max-width: 100%;width: 100%;height: auto}
.authenticateUser-arrowDown{display: block;margin: 18px auto;opacity: 0.6}
.authenticateUser-name{font-size: 16px;font-weight: 600;text-align: center}
.authenticateUser-userName{font-size: 12px;opacity: 0.6;text-align: center}
.rememberMeAndForgot{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;-webkit-align-items: center;-ms-flex-align: center;align-items: center;font-size: 12px}
.rememberMeAndForgot a{font-size: inherit;color: #0291db}
.rememberMeAndForgot-rememberMe{-webkit-flex-grow: 1;-ms-flex-positive: 1;flex-grow: 1;padding-right: 6px}
.authenticateUser-divider{text-align: center}
.authenticateUser-footer{text-align: center}
.authenticateUser-ssoLabel{display: inline;margin-left: 12px}
.button.Button.Primary.buttonCTA, .button.Button.button-sso{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;background-image: none;box-sizing: border-box;text-decoration: none !important}
.button.Button.button-sso{box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3)}
.button-ssoLabel{margin-left: 12px;margin-right: 12px;font-size: 14px;font-weight: normal;text-shadow: none}
.ssoMethod-icon{width: 24px;height: auto}
.ssoMethod-icon.ssoMethod-iconSpacer{display: block;visibility: hidden;height: 24px}
.button-ssoContents{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: space-between;-ms-flex-pack: justify;justify-content: space-between;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;width: 100%;max-width: 100%}
.ssoMethods{margin-bottom: 18px}
.authenticateUser-paragraph{word-break: break-word}
.authenticateUser-paragraph.isError{color: #ff3933}
.followButton{white-space: nowrap;font-size: 10px;text-transform: uppercase;vertical-align: middle;font-weight: 400;padding: 0 5px;text-decoration: none}
.followButton.isFollowing:not(:hover){opacity: 0.7}
.followButton-icon{width: 14px;height: 14px;margin-right: 5px;vertical-align: sub}
.selectBox{display: inline-block;position: relative;white-space: nowrap;vertical-align: middle}
.PageControls .selectBox{margin-right: 15px;float: left;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start}
.selectBox-label{position: relative;cursor: pointer;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;margin-right: 5px}
.selectBox-main{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;-webkit-align-items: center;-ms-flex-align: center;align-items: center;position: relative;cursor: pointer;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.selectBox-content{display: none;left: 100%;margin-left: -29px;margin-top: 10px}
.selectBox-toggle{position: relative;display: inline-block;vertical-align: inherit;cursor: pointer;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;outline: none;-webkit-appearance: none;-moz-appearance: none;appearance: none;white-space: nowrap;max-height: 100%}
.selectBox-toggle:active{text-decoration: none}
.selectBox-item{position: relative;display: block}
.selectBox-item .dropdown-menu-link.selectBox-link{position: relative;padding-left: 30px}
.selectBox-item.isActive .selectBox-link{pointer-events: none;cursor: default}
.selectBox-link{display: block;box-sizing: border-box;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;text-decoration: none !important;text-align: left}
.selectBox-selectedIcon{position: absolute;left: 5px;top: 0;bottom: 0;margin: auto 0;width: 18px;height: 18px}
.menu-separator{background: none;border-bottom: 1px solid #eeefef;margin: 6px 0}
.menu-separator hr{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
.PageControls{position: relative}
body.Categories.isMobile .PageControls.Top{display: block}
.ButtonGroup.discussion-sort-filter-module{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.inputBlock{display: block;margin-bottom: 24px}
.inputBlock .checkbox{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.inputBlock.inputBlock-tighter{margin-top: -12px}
.inputBlock.hasError .inputText{border-color: #ff3933;background-color: #ffebeb;color: #ff3933}
.inputBlock ::-ms-clear{display: none}
.inputBlock-errors, .inputBlock-labelAndDescription{display: block}
.inputBlock-labelText{display: block;font-weight: 600;margin-bottom: 6px;line-height: 1.428571429}
.InputBox.inputText{width: 100%}
.inputBlock-error{word-break: break-word;display: block;color: #ff3933;line-height: 1.428571429;font-size: 12px;margin-top: 3px}
.inputBlock-error:first-letter{text-transform: capitalize}
.inputBlock-error + .inputBlock-error{margin-top: 6px}
.inputBlock-inputWrap{display: block}
.inputBlock-labelNote{display: block;font-size: 12px;line-height: 1.428571429;opacity: 0.6}
.inputBlock-labelNote + .inputBlock-inputWrap{margin-top: 6px}
.inputBlock-inputText{box-sizing: border-box}
.checkbox-box{display: none}
label.checkbox input.checkbox-input{float: none;margin: 0}
.checkbox-label{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;margin-left: 6px;line-height: inherit}
.button.button-fullWidth{width: 100%;max-width: 100%}
::-moz-focus-inner{border: 0}
.passwordStrength-bar{position: relative;width: 100%}
.StrengthText.passwordStrength-gaugeLabel{margin-right: 0}
.passwordStrength.PasswordStrength{padding: 0}
.pageHeading{display: -webkit-flex;display: -ms-flexbox;display: flex;width: 100%;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap}
.pageHeading .pageHeading-title{display: block;margin-top: 0;margin-bottom: 0}
.pageHeading-main{position: relative;display: block;max-width: 100%;-webkit-flex-grow: 1;-ms-flex-positive: 1;flex-grow: 1}
.pageHeading-actions{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-self: center;-ms-flex-item-align: center;align-self: center;max-width: 100%}
.stickyHeaderWrap{position: relative;display: block;width: 100%}
.stickyHeader{position: relative;width: 100%;left: 0;display: block;z-index: 100}
.stickyHeader.isAtTop{position: relative}
.stickyHeader.isScrollingDown{position: absolute}
.accessibility-jumpTo{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0}
body{visibility: hidden}
.richEditor blockquote{display: block;margin: 0}
.richEditor .richEditorParagraphMenu{left: 0}
.richEditor.isDisabled, .richEditor.isDisabled .richEditor-button{cursor: progress !important}
.richEditor .ReactVirtualized__Grid{min-width: 252px}
.richEditor .richEditor-menuItems{border-bottom: 0}
.richEditor .richEditor-frame{height: initial;min-height: 275px}
.userContent{line-height: 1.5}
.userContent.Message{margin-top: 14px}
.userContent h1, .userContent h2, .userContent h3, .userContent h4, .userContent h5, .userContent h6{line-height: 1.25;color: #555a62}
.userContent > *:not(.emoji):not(:last-child):not(br){margin-bottom: 14px}
.userContent > *:not(.emoji):first-child:not(br){margin-top: -0.25em !important}
.userContent, .userContent h1, .userContent h2, .userContent h3, .userContent h4, .userContent h5, .userContent h6, .userContent span, .userContent div, .userContent td, .userContent th, .userContent a, .userContent p{word-break: break-word;text-overflow: ellipsis}
.userContent .CommentHeader{margin-bottom: 14px}
.userContent li, .userContent li *:first-child{margin-top: 0}
.userContent li, .userContent li *:last-child{margin-bottom: 0}
.userContent .metas{display: block;line-height: 1.5;color: #6f737a;width: calc(100% + 12px);overflow: hidden;text-align: left;margin-left: -6px;margin-right: 6px}
.userContent .metas.isFlexed{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.userContent .meta{display: inline-block;margin: 0 6px;font-size: 12px;color: #6f737a}
.userContent .meta .meta{margin: 0}
.richEditor-menu{box-shadow: 0 1px 3px 0 rgba(85, 90, 98, 0.3);background-color: #fff;border-radius: 6px;border-color: #d6d7d9;border-style: solid;border-width: 1px}
.richEditor-button{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;cursor: pointer}
body.hasRichEditor .richEditor ~ .TextBoxWrapper, body.hasRichEditor .CommentForm .PreviewButton, body.hasRichEditor #Form_Preview{display: none !important}
body.hasRichEditor .richEditor .buttonClose{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0}
body.hasRichEditor .richEditor .spoiler .iconButton{-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;display: -webkit-flex;display: -ms-flexbox;display: flex}
.Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}
.Popup.hasRichEditor .richEditor ~ .TextBoxWrapper, .Popup.hasRichEditor .CommentForm .PreviewButton, .Popup.hasRichEditor #Form_Preview{display: none !important}
@media (min-width: 700px){.Popup.hasRichEditor.Section-PostDiscussion #DiscussionForm select, body.hasRichEditor.Section-PostDiscussion #DiscussionForm select{max-width: 100%}
.Popup.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper, body.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper .richEditor, body.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper .richEditor{padding-left: 0;padding-right: 0}
.Popup.hasRichEditor .CommentForm .CommentFormWrap .Form-HeaderWrap, body.hasRichEditor .CommentForm .CommentFormWrap .Form-HeaderWrap{display: none}
.Popup.hasRichEditor .CommentForm .CommentFormWrap .FormWrapper, body.hasRichEditor .CommentForm .CommentFormWrap .FormWrapper{padding-right: 0;padding-left: 0}
.Popup.hasRichEditor .CommentForm .richEditor, body.hasRichEditor .CommentForm .richEditor{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor .CommentForm .richEditor .richEditor, body.hasRichEditor .CommentForm .richEditor .richEditor{padding-left: 0;padding-right: 0}
.Popup.hasRichEditor .CommentForm .Buttons, body.hasRichEditor .CommentForm .Buttons{padding-right: 36px}
.Popup.hasRichEditor #EventAddEditForm .Form-HeaderWrap, .Popup.hasRichEditor #GroupForm .Form-HeaderWrap, .Popup.hasRichEditor #MessageForm .Form-HeaderWrap, .Popup.hasRichEditor #ConversationForm .Form-HeaderWrap, body.hasRichEditor #EventAddEditForm .Form-HeaderWrap, body.hasRichEditor #GroupForm .Form-HeaderWrap, body.hasRichEditor #MessageForm .Form-HeaderWrap, body.hasRichEditor #ConversationForm .Form-HeaderWrap{display: none}
.Popup.hasRichEditor #EventAddEditForm .FormWrapper, .Popup.hasRichEditor #GroupForm .FormWrapper, .Popup.hasRichEditor #MessageForm .FormWrapper, .Popup.hasRichEditor #ConversationForm .FormWrapper, body.hasRichEditor #EventAddEditForm .FormWrapper, body.hasRichEditor #GroupForm .FormWrapper, body.hasRichEditor #MessageForm .FormWrapper, body.hasRichEditor #ConversationForm .FormWrapper{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor #EventAddEditForm .FormWrapper .richEditor, .Popup.hasRichEditor #GroupForm .FormWrapper .richEditor, .Popup.hasRichEditor #MessageForm .FormWrapper .richEditor, .Popup.hasRichEditor #ConversationForm .FormWrapper .richEditor, body.hasRichEditor #EventAddEditForm .FormWrapper .richEditor, body.hasRichEditor #GroupForm .FormWrapper .richEditor, body.hasRichEditor #MessageForm .FormWrapper .richEditor, body.hasRichEditor #ConversationForm .FormWrapper .richEditor{padding-right: 0;padding-left: 0}
.Popup.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed, body.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed{padding-right: 36px;padding-left: 0}
.Popup.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed .Activity .Buttons, body.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed .Activity .Buttons{padding-left: 36px}
.Popup.hasRichEditor.Section-Conversation .CommentForm .Buttons, body.hasRichEditor.Section-Conversation .CommentForm .Buttons{padding-right: 0}
.Popup.hasRichEditor .Popup.hasRichEditor .Border, body.hasRichEditor .Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}
.Popup.hasRichEditor .Popup.hasRichEditor .Content > h1, body.hasRichEditor .Popup.hasRichEditor .Content > h1{padding-left: 36px}
.Popup.hasRichEditor .Popup.hasRichEditor .FormWrapper, body.hasRichEditor .Popup.hasRichEditor .FormWrapper{background: none;padding-top: 3px;padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor .Popup.hasRichEditor .richEditor, body.hasRichEditor .Popup.hasRichEditor .richEditor{padding-left: 0}
.Popup.hasRichEditor .NoteForm.FormWrapper, body.hasRichEditor .NoteForm.FormWrapper{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor .NoteForm.FormWrapper .richEditor, body.hasRichEditor .NoteForm.FormWrapper .richEditor{padding-left: 0;padding-right: 0}}
.richEditor-text{overflow: visible;min-height: 200px;padding-top: 12px;padding-right: 12px;padding-bottom: 12px;padding-left: 12px;border-radius: 6px;border-bottom-left-radius: 0;border-bottom-right-radius: 0}
.ql-clipboard{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0;position: fixed}
.richEditor-upload{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
body.isMobile .embedDialogue{position: static}
body.isMobile .u-richEditorHiddenOnMobile{display: none !important}
body.isMobile .richEditor{padding-left: 0}
body.isMobile .richEditor-menu.richEditorFlyout{left: 0;width: calc(100% + 4px)}
body.isMobile .richEditor-embedBarMobileBorder{display: block}
body.isMobile .FormWrapper{padding-left: 18px;padding-right: 18px}
body.isMobile .richEditorParagraphMenu{display: none !important}
body.isMobile .Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}
@media (max-width: 700px){.embedDialogue{position: static}
.u-richEditorHiddenOnMobile{display: none !important}
.richEditor{padding-left: 0}
.richEditor-menu.richEditorFlyout{left: 0;width: calc(100% + 4px)}
.richEditor-embedBarMobileBorder{display: block}
.FormWrapper{padding-left: 18px;padding-right: 18px}
.richEditorParagraphMenu{display: none !important}
.Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}}
.richEditor-menu.richEditorFlyout{bottom: 100%;padding-top: 0;padding-bottom: 0}
.richEditor-textWrap{min-height: 236px}
.richEditor-close.richEditor-close{display: block}
@media screen and (-ms-high-contrast: active), screen and (-ms-high-contrast: none){.richEditorFlyout .richEditorFlyout-header.richEditorFlyout-header{display: table}
.richEditorFlyout .richEditorFlyout-title.richEditorFlyout-title{display: table-cell;vertical-align: middle}}
.embedResponsive{position: relative;text-align: center}
.embedResponsive-initialLink{text-align: start;padding: 14px}
.embedExternal{display: block;margin: 0 auto;max-width: 100%;width: 640px;position: relative;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;-webkit-align-items: center;-ms-flex-align: center;align-items: center;box-sizing: border-box}
.embedExternal-content{position: relative;margin: auto;width: 640px;max-width: 100%;text-align: center;box-sizing: border-box}
.embedExternal-content iframe{display: block;box-sizing: border-box !important}
.embedExternal-content > *{margin: auto !important}
.embedExternal-ratio{position: relative;display: block;margin: 0;width: 100%;box-sizing: border-box;padding-left: 0;padding-right: 0;padding-bottom: 0}
.embedLinkLoader{text-align: left;display: block}
.embedLinkLoader-failIcon{display: inline-block;height: 1em;width: 1em;margin: 0;vertical-align: -0.14em;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.embedLinkLoader-loader{transition-property: opacity;transition-duration: 0.15s;transition-timing-function: ease-out;display: block;width: 1em;height: 1em;border-radius: 50%;border-top: 3px solid #0291db;border-right: 3px solid rgba(2, 145, 219, 0.3);border-bottom: 3px solid rgba(2, 145, 219, 0.3);border-left: 3px solid rgba(2, 145, 219, 0.3);-webkit-transform: translateZ(0);transform: translateZ(0);-webkit-animation: spinnerLoader 0.7s infinite ease-in-out;animation: spinnerLoader 0.7s infinite ease-in-out;display: inline-block;vertical-align: -0.14em}
.embedLinkLoader-loader::after{border-radius: 50%;width: 1em;height: 1em}
.embedLinkLoader-link{position: relative;display: inline-block;white-space: normal;padding: 2px 4px}
.embed-focusableElement.focus-visible{outline: none !important}
.richEditor .embedExternal{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.richEditor .embedExternal-content, .richEditor .embedLinkLoader-link{cursor: pointer}
.richEditor .embedExternal-content:after, .richEditor .embedLinkLoader-link:after{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%;content: "";transition: 0.2s ease box-shadow}
.richEditor .embedExternal-content:hover:after, .richEditor .embedLinkLoader-link:hover:after{box-shadow: 0 0 0 2px rgba(2, 145, 219, 0.5) inset}
.richEditor .embedExternal-content:focus:after, .richEditor .embedLinkLoader-link:focus:after{box-shadow: 0 0 0 2px #0291db inset}
.richEditor .embedExternal-content > *, .richEditor .embedLinkLoader-link > *{pointer-events: none}
.richEditor .embedExternal-content > .u-excludeFromPointerEvents, .richEditor .embedLinkLoader-link > .u-excludeFromPointerEvents{pointer-events: initial}
.embed-focusableElement{cursor: pointer}
.embedVideo .embedExternal-content{position: relative;display: block;width: 640px;max-width: 100%;margin: auto}
.embedVideo .embedExternal-content:focus .embedVideo-playIcon, .embedVideo .embedExternal-content:hover .embedVideo-playIcon{-webkit-transform: scale(1.1);-ms-transform: scale(1.1);transform: scale(1.1)}
.richEditor .embedVideo .embedExternal-content:focus .embedVideo-playIcon, .richEditor .embedVideo .embedExternal-content:hover .embedVideo-playIcon{-webkit-transform: scale(1);-ms-transform: scale(1);transform: scale(1)}
.embedVideo-iframe, .embedVideo-thumbnail{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%}
.embedVideo-thumbnail{position: absolute;top: 0;right: 0;bottom: 0;left: 0;margin: auto;height: auto;width: 100%;background-color: black}
@supports (object-fit: cover){.embedVideo-thumbnail{object-fit: cover;object-position: center;height: 100%}}
.embedVideo-scrim{content: "";display: block;position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%;background: linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4))}
.embedVideo-ratio{position: relative;display: block;background-color: #000000;margin: 0;width: 100%;padding-left: 0;padding-right: 0;padding-bottom: 0}
.embedVideo-ratio.is21by9{padding-top: 42.8571428571%}
.embedVideo-ratio.is16by9{padding-top: 56.25%}
.embedVideo-ratio.is4by3{padding-top: 75%}
.embedVideo-ratio.is1by1{padding-top: 100%}
.embedVideo-playButton{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%;cursor: pointer;overflow: hidden;border: none}
.embedVideo-playIcon{position: absolute;top: 0;left: 0;right: 0;bottom: 0;margin: auto;width: 80px;height: 80px;color: white}
.embedVideo-playIconPath{stroke: rgba(0, 0, 0, 0.1)}
.embedImage{width: 100%;max-width: 640px;display: inline-block}
.Message img .embedImage-img, .embedImage-img{display: block;position: relative;margin-left: auto;margin-right: auto;max-width: 100%;max-height: 400px}
.richEditor .embedImage-img:hover{box-shadow: 0 0 0 2px rgba(2, 145, 219, 0.5)}
.richEditor .embedImage-img:focus{box-shadow: 0 0 0 2px #0291db}
.embedText-body{display: block;position: relative;overflow: hidden;text-align: left;pointer-events: initial !important}
.embedText-main{padding: 14px;box-sizing: border-box}
.embedText-header{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;font-size: 14px;line-height: 1.25}
.embedText-titleLink{margin: 0;color: inherit}
.embedText .embedText-titleLink, .embedText .embedText-title{margin-top: 0;margin-bottom: 4px;display: block;width: 100%;padding: 0;font-size: 14px;font-weight: 700;line-height: 1.25;color: #555a62;white-space: nowrap;overflow: hidden;text-overflow: ellipsis}
.richEditor .embedText-titleLink{pointer-events: none}
.embedLink-image{position: absolute;display: block;top: 0;left: 0;bottom: 0;margin-top: auto;margin-bottom: auto;width: 225px}
@supports (object-fit: cover){.embedLink-image{height: 100%;object-fit: cover;object-position: center}}
.embedLink-image + .embedText-main{margin-left: auto;width: calc(100% - 225px);border-left-style: solid;border-left-width: 1px;border-left-color: rgba(85, 90, 98, 0.1)}
@media (max-width: 550px){.embedLink-image{position: relative;width: 100%;padding-top: 0}
.embedLink-image + .embedText-main{width: 100%;border-right: none}}
.embedLink-source{font-size: 12px;color: #6f737a;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;margin: 0}
.embedLink-excerpt{color: #555A62;overflow: hidden;text-overflow: ellipsis;word-break: break-word;max-width: 100%;font-size: 14px;margin-top: 4px;line-height: 1.4;max-height: 58.8px;white-space: normal}
.embedQuote{display: block;width: 100%}
.embedQuote-content{display: block;width: 100%}
.embedQuote-header{position: relative}
.embedQuote-userLink{display: -webkit-inline-flex;display: -ms-inline-flexbox;display: inline-flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.embedQuote-userName{padding: 0;color: #6f737a;font-weight: 700;font-size: 12px}
.embedQuote-userPhoto{display: block;width: 24px;height: 24px;border-radius: 6px}
.embedQuote-excerpt{white-space: normal}
.embedQuote-collapseButton{position: absolute;top: 0;right: 8px;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;-webkit-appearance: none;-moz-appearance: none;appearance: none;background: none;border: none;cursor: pointer;margin-left: auto;height: 36px;width: 36px;opacity: 0.6;padding: 0}
.embedQuote-collapseButton:active{opacity: 1}
.embedQuote-collapseButton:focus{opacity: 1;outline: none}
.embedQuote-collapseButton:hover{opacity: 1;cursor: pointer}
.embedQuote-title{padding-right: 36px}
.embedQuote-chevronUp, .embedQuote-chevronDown{width: 24px;height: 24px;display: inline-block;vertical-align: 0.2em}
.embedQuote-dateTime{font-size: 12px;color: #6f737a;margin-left: 8px}
.embedQuote-header{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;padding-top: 14px;padding-left: 14px;padding-right: 14px;padding-bottom: 0}
.embedQuote-body{display: block;margin: 0;padding: 0}
.embedQuote-body::before, .embedQuote-body::after{content: initial}
.embedQuote-metaLink{display: -webkit-inline-flex;display: -ms-inline-flexbox;display: inline-flex}
.embedLoader-icon{display: inline-block;width: 24px;height: 24px;-webkit-flex-basis: 24px;-ms-flex-preferred-size: 24px;flex-basis: 24px}
.embedLoader{display: block;position: relative}
.embedLoader-box{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;background: #FFFFFF;box-shadow: 0 0 2px 0 rgba(0, 0, 0, 0.3);width: 135px;height: 135px;margin: auto;overflow: hidden}
.embedLoader-loader{transition-property: opacity;transition-duration: 0.15s;transition-timing-function: ease-out;display: block;width: 42px;height: 42px;border-radius: 50%;border-top: 3px solid #0291db;border-right: 3px solid rgba(2, 145, 219, 0.3);border-bottom: 3px solid rgba(2, 145, 219, 0.3);border-left: 3px solid rgba(2, 145, 219, 0.3);-webkit-transform: translateZ(0);transform: translateZ(0);-webkit-animation: spinnerLoader 0.7s infinite ease-in-out;animation: spinnerLoader 0.7s infinite ease-in-out}
.embedLoader-loader::after{border-radius: 50%;width: 42px;height: 42px}
.embedLoader-error{box-shadow: 0 1px 3px 0 rgba(85, 90, 98, 0.3);display: -webkit-flex;display: -ms-flexbox;display: flex;overflow: hidden;-webkit-align-items: center;-ms-flex-align: center;align-items: center;list-style: none;margin: 0;padding: 15px;background: #ffebeb;transition: 0.2s ease box-shadow;cursor: pointer}
.embedLoader-error:hover{box-shadow: 0 0 0 2px rgba(2, 145, 219, 0.5) inset}
.embedLoader-error:focus{box-shadow: 0 0 0 2px #0291db inset}
.embedLoader-error + .embedLoader-error{margin-top: 12px}
.embedLoader-error .embedLoader-warningIcon{-webkit-align-self: flex-start;-ms-flex-item-align: start;align-self: flex-start}
.embedLoader-error .closeButton{opacity: 0.7;width: 24px;height: 24px;-webkit-flex-basis: 24px;-ms-flex-preferred-size: 24px;flex-basis: 24px;-webkit-align-self: flex-start;-ms-flex-item-align: start;align-self: flex-start;margin: 0 0 0 auto;cursor: pointer;position: relative}
.embedLoader-error .closeButton, .embedLoader-error .closeButton:hover, .embedLoader-error .closeButton:focus{background: none !important;border: 0 !important;color: inherit !important;line-height: normal;overflow: hidden;padding: 0 !important;-webkit-appearance: button !important;-webkit-user-select: none !important;-moz-user-select: none !important;-ms-user-select: none !important}
.embedLoader-error .closeButton:hover, .embedLoader-error .closeButton:focus{opacity: 1}
.embedLoader-error .closeButton .embedLoader-icon{position: absolute;top: 0;left: 0}
.userContent .embedLoader-errorMessage{max-width: calc(100% - 72px);width: 100%;padding-left: 24px}
.embedGetty{position: relative;display: block;max-width: 100%;margin: auto}
.embedGetty .getty{display: block !important;background-color: white}
.embedGiphy{position: relative;display: block;max-width: 100%;margin: auto}
.embedGiphy .embedGiphy-iframe{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%}
.embedInstagram{width: auto}
.instagram-media{margin-bottom: 0 !important;width: 100% !important}
.embedImgur .embedExternal-content{width: auto}
.embedImgur iframe{max-width: 100%}
.embedSoundcloud{position: relative;width: 640px}
.embedInstagram{width: auto}
.instagram-media{margin-bottom: 0 !important;width: 100% !important}
.icon{display: inline-block;vertical-align: middle}
.icon.isSmall{width: 16px;height: 16px}
.icon.isLarge{width: 32px;height: 32px}
.icon-close{display: block;margin: auto;width: 12px;height: 12px}
.icon-triangleDown, .icon-triangleRight{display: block;margin: auto;width: 8px;height: 8px}
.icon-help{width: 16px;height: 16px}
.icon-search{width: 18px;height: 24px}
.icon-notifications{width: 18px;height: 24px}
.icon-messages{width: 20px;height: 20px}
.icon-fake{font-family: arial, sans-serif}
.icon-compose{width: 20px;height: 20px}
.icon-settings{width: 18px;height: 20px}
.icon-user{width: 20px}
.icon-noUserPhoto{width: 100%;height: auto}
.icon-chevronUp{width: 51px;height: 17px}
.icon-folderOpen{width: 18.612px;height: 14px}
.icon-folderClosed{width: 16px;height: 14px}
@-webkit-keyframes fadein{0%{opacity: 0}
100%{opacity: 1}}
@keyframes fadein{0%{opacity: 0}
100%{opacity: 1}}
.collapsableContent{transition: max-height 0.2s ease}
.collapsableContent *:last-child{margin-bottom: 0}
.userContent ul, .userContent ol{margin: 1em 0 1em 2em}
.userContent ol li{list-style: decimal !important}
.userContent ol ol li{list-style: lower-alpha !important}
.userContent ol ol ol li{list-style: lower-roman !important}
.userContent ol ol ol ol li{list-style: decimal !important}
.userContent ol ol ol ol ol li{list-style: lower-alpha !important}
.userContent ol ol ol ol ol ol li{list-style: lower-roman !important}
.userContent ol ol ol ol ol ol ol li{list-style: decimal !important}
.userContent ol ol, .userContent ol ul{margin: 0 0 0 1em}
.userContent ul li{list-style: none !important;position: relative}
.userContent ul li::before{content: "\u2022";font-family: "Arial", serif !important;position: absolute;left: -1em}
.userContent ul ol, .userContent ul ul{margin: 0 0 0 1em}
.userContent li, .userContent.userContent ul li{margin: 5px 0}
`;
    const OVERRIDE_CSS = `.InlineTags ul, .InlineTags li{display: inline}
.InlineTags li:after{content: ', '}
.InlineTags li:last-child:after{content: ''}
.MessageList .Meta.InlineTags{min-height: 0}
.TagCloud li{display: inline-block;background: #F7F7F7;padding: 3px;line-height: 100%;-moz-border-radius: 3px;-webkit-border-radius: 3px;border-radius: 3px;border: solid 1px #CCCCCC;border-color: rgba(0, 0, 0, .2);margin: 2px 0}
.AvailableTag{padding: 2px 5px}
#Panel{float: right;width: 260px}
body{color: #000;font-family: 'lucida grande','Lucida Sans Unicode', tahoma, sans-serif;font-size: 75%;line-height: 1.5em;background-color: #cfc;border-top: 3px solid #062;margin: 0;padding: 0;text-align: left;font-size: small}
#Body{width: 1080px;text-align: left;margin: 15px auto 0}
#Body .ContentColumn{margin: 0px 280px 0px 0px}
#Head{background-color: #60A96D}
a{color: #358244}
.BreadcrumbsWrapper{background: #cfc;border-bottom-color: #aea;color: #3aa53a}
.BreadcrumbsWrapper .Breadcrumbs a{color: #006B00}
.Pager a{color: #0B7A0B}
.Pager .Highlight{background-color: honeyDew}
.Pager span:hover, .Pager a:hover{background-color: honeyDew}
.Signature{border-top: 1px solid #e2e2e2}
@FontAwesomePath: "./fonts";@font-face{font-family: 'FontAwesome';src: url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/3.2.1/font/fontawesome-webfont.eot?v=3.2.1');src: url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/3.2.1/font/fontawesome-webfont.eot?#iefix&v=3.2.1') format('embedded-opentype'), url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/3.2.1/font/fontawesome-webfont.woff?v=3.2.1') format('woff'), url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/3.2.1/font/fontawesome-webfont.ttf?v=3.2.1') format('truetype'), url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/3.2.1/font/fontawesome-webfont.svg#fontawesomeregular?v=3.2.1') format('svg');font-weight: normal;font-style: normal}
#Frame{background-color: #fff;border-color: #aea;border-radius: 0 0 20px 20px;border-style: solid;border-width: 0;box-shadow: 0 0 8px #aaa;margin: 0 auto 30px auto;width: 1080px}
div.Tabs, div.Headings{display: block;border-bottom: 1px solid #aea;padding: 5px 8px;margin: 0;background: #cfc}
div.MessageForm div.Tabs{padding: 0;border: 0;background: none;text-align: left}
div.MessageForm div.Tabs ul{display: inline}
div.Tabs li{display: inline;margin: 0}
div.MorePager a, div.MorePager a:link, div.MorePager a:hover, div.MorePager a:active, div.MorePager a:visited, a.TabLink, a.TabLink:link, a.TabLink:hover, a.TabLink:active, a.TabLink:visited, div.Tabs li a, div.Tabs li a:link, div.Tabs li a:hover, div.Tabs li a:active, div.Tabs li a:visited{margin: 0;border: 1px solid #aea;border-radius: 3px;-moz-border-radius: 3px;-webkit-border-radius: 3px;background: #b0f0b0;display: inline;font-weight: bold;color: #484;text-decoration: none;padding: 3px 10px;line-height: 2.6;white-space: nowrap}
div.MorePager li a:hover, a.TabLink:hover, div.Tabs li a:hover{background: #f0fff0}
a.Active, div.Tabs li.Active a{background: #fff;color: #474747}
div.Tabs li a span{line-height: 1;font-size: 80%;padding: 0 3px;border-radius: 3px;-webkit-border-radius: 3px;-moz-border-radius: 3px;font-weight: normal;background: #484;color: #eaf4fd;margin: 0 0 0 4px}
div.Tabs div.SubTab{margin: 10px 0 0;padding: 4px 8px;background: #f0fff0;border-radius: 2px;-webkit-border-radius: 2px;-moz-border-radius: 2px}
div.HeadingTabs{padding: 8px 8px 8px 12px}
div.HeadingTabs ul{display: inline;float: right}
div.HeadingTabs div.SubTab{font-size: 16px;display: inline;font-weight: bold;background: none;padding: 0;line-height: 1.9}
div.SearchTabs input.InputBox{width: 560px;margin-right: 10px}
div.Headings{position: relative;text-align: left}
div.Headings div{display: inline-block;padding-right: 10px}
div.Headings div.ItemHeading{font-size: 14px;font-weight: bold;line-height: 2}
div.Headings div.MetaHeading{font-size: 11px}
#FDP input[type="checkbox"]{width: auto}
.SiteMenu li{position: relative}
.SiteMenu li.dropdown ul{display: none;position: absolute;top: 20px;left: 0;background: #60a96d;border: 1px solid #4a8e56}
.SiteMenu li.dropdown:hover ul{display:block}
.SiteMenu li.dropdown ul li{display: block}
@media (min-width: 992px){#Head .SiteSearch{transform: translateY(-8px) !important}}
#Body .DataList.Activities .ItemContent img, #Body .DataList.Activities .Excerpt img, #Body .DataList.Activities .Message img, #Body .ActivityComments .Message img{max-width: 100% !important;height: auto !important;box-sizing: border-box !important}
#Body .DataList.Activities .ItemContent{max-width: 100%;min-width: 0}
.DataList.Activities > li.Item.HasPhoto > .ItemContent.Activity, .DataList.Activities .ActivityComments > li.Item.HasPhoto > .ItemContent.ActivityComment{max-width: calc(100% - 56px) !important;min-width: 0 !important;box-sizing: border-box !important}
.DataList.Activities .ItemContent .Excerpt, .DataList.ActivityComments .ItemContent .Excerpt{display: flow-root !important;max-width: 100% !important;min-width: 0 !important;max-height: none !important;overflow: visible !important}
.DataList.Activities .ItemContent .Excerpt img:not(.emoji), .DataList.ActivityComments .ItemContent .Excerpt img:not(.emoji){width: auto !important;height: auto !important;max-width: 100% !important;max-width: min(100%, 640px, calc(100vw - 96px)) !important;box-sizing: border-box !important}
.WarningSprite{background-image: url("https://i.vgy.me/Gf9Akg.png");background-repeat: no-repeat;background-position: center;width: 36px;height: 36px}
.Warnings .Warn{padding: 8px;padding-left: 38px;text-transform: uppercase;font-weight: bold;color: #333;background-image: url("https://i.vgy.me/Gf9Akg.png");background-repeat: no-repeat;background-position: 2px center;margin-bottom: 1px}
.Warnings .NoWarning{text-align: center;background-image: none;text-transform: none}
.Warnings .WarningReason{margin-bottom: 1px;padding:2px 5px}
.Warnings .Historical, .Warnings .None{display:none}
.Warnings .Historical.Show{display:block}
.Discussion .WarnLevelMild, .Warnings .Mild{background-color: #FFE957}
.Discussion .WarnLevelMedium, .Warnings .Medium{background-color: #FF7C3B}
.Discussion .WarnLevelSevere, .Warnings .Severe{background-color: #FF0008}
.Warnings .WarningDate{float:right}
.Discussion .WarnLevel{height:24px;background-image: url("https://i.vgy.me/AqDH7K.png");background-repeat: no-repeat;background-position: 2px center;color: #333;text-transform: uppercase;font-weight: bold;padding-left:20px;padding-right: 3px;padding-top: 1px;padding-bottom:1px;margin: 0 2px}
.WarnButton{float:right;cursor: pointer;font-size: 11px;padding: 4px;background: #f8f8f8;background:-webkit-gradient(linear, center bottom, center top, from(#cccccc), to(#ffffff));background:-moz-linear-gradient(top, #ffffff, #cccccc);-pie-background:linear-gradient(top, #ffffff, #cccccc);background:linear-gradient(top, #ffffff, #cccccc);color: #02475A;text-shadow: 0 1px 0 #fff;border: 1px solid #999;border-radius: 3px;-moz-border-radius: 3px;-webkit-border-radius: 3px;box-shadow: 0px 0px 2px #999;-moz-box-shadow: 0px 0px 2px #999;-webkit-box-shadow: 0px 0px 2px #999;white-space: nowrap}
.DP_AnswerForm, .DP_ResultsForm{margin: 10px;padding: 10px;border: 1px solid rgb(190, 200, 204);border-radius: 5px}
.DP_ResultQuestion:not(:first-child), .DP_AnswerQuestion:not(:first-child){border-top: 1px solid rgb(190, 200, 204)}
.DP_ResultOptions{margin-left: 10px;margin-bottom: 10px}
.DP_Bar{display: inline-block;background-color: #000;color: #FFF}
.DP_Bar-0{background-color: #ff7f2a;color: #000}
.DP_Bar-1{background-color: #71c837;color: #000}
.DP_Bar-2{background-color: #8d5fd3;color: #5f1e00}
.DP_Bar-3{background-color: #dfff2a;color: #000}
.DP_Bar-4{background-color: #379ec8;color: #000}
.DP_Bar-5{background-color: #ff2a2a;color: #000}
.DP_Bar-6{background-color: #c8ae37;color: #000}
.DP_Bar-7{background-color: #5f6fd3;color: #000}
.DP_Bar-8{background-color: #ff2af6;color: #000}
.DP_Bar-9{background-color: #37c88c;color: #000}
.DP_VoteCount{display: block;float: right}
.SpIgnoreList, .SpWhosOnline, .SpDelete, .SpBan, .SpWarn, .SpWarnings, .SpActivity, .SpPublicActivities, .SpModeratorActivities, .SpMod, .SpAdminActivities, .SpUnansweredQuestions, .SpQuote, .SpSignatures, .SpThumbnail, .SpPicture, .SpPhoto, .SpPreferences, .SpPassword, .SpEdit, .SpInfraction, .SpActivity, .SpAllCategories, .SpMyDrafts, .SpDashboard, .SpOptions, .SpCog .SpBookmarks, .SpInbox, .SpNotifications, .SpEditProfile, .SpMessage, .SpMyDiscussions, .SpDiscussions, .SpComments{display: inline-block;min-height: 14px;min-width: 14px;background: url("https://i.vgy.me/x6Knuf.png") 0 0 no-repeat transparent;background-position: 14px 14px;vertical-align: top;margin: 4px 0 0 0}
.MenuItems .Sprite, .NavButton > .Sprite{margin: 1px 4px 0 0}
.NavButton.Handle .Sprite{margin: 0}
.NavButton.ButtonGroup .SpDropdownHandle{margin: 0}
.MeBox .Sprite16{margin: 0}
.SpActivity, .SpPublicActivities{background-position: -222px -101px}
.SpModeratorActivities, .SpMod{background-position: -293px -54px}
.SpAdminActivities{background-position: -268px -53px}
.SpUnansweredQuestions{background-position: -102px -278px}
.SpThumbnail{background-position: -246px -101px}
.SpPicture, .SpPhoto{background-position: -269px -29px}
.SpPassword{background-position: -317px -101px}
.SpAllCategories{background-position: -150px -78px}
.SpMyDrafts{background-position: -270px -78px}
.SpEdit{background-position: -149px -52px}
.SpEditProfile{background-position: -245px -29px}
.SpComments{background-position: -174px -78px}
.SpMyDiscussions{background-position: -342px -30px}
.SpDiscussions{background-position: -246px -78px}
.SpMessage{background-position: -99px -101px}
.SpInbox{background-position: -98px -102px}
.SpBookmarks{background-position: -79px -84px}
.SpPreferences, .SpNotifications{background-position: -174px -101px}
.SpQuote{background-position: -317px -6px}
.SpSignatures{background-position: -149px -101px}
.SpDashboard, .SpOptions, .SpCog{background-position: -221px -53px}
.SpInfraction, .SpWarn, .SpWarnings{background-position: -100px -52px}
.SpBan{background-position: -317px -29px}
.SpIgnoreList, .SpDelete{background-position: -341px -5px}
.SpWhosOnline{background-position: -293px -29px}
`;
    const FIX_CSS = `body{visibility: visible !important}
#Head .SiteMember, #Head .SiteShortcuts, #Head .SiteMenu-phone, #Head .SiteMenuToggle{display: none !important}
#Head svg{width: 16px;height: 16px}
#Head .SiteTitle a{color: #fff}
#Head > .Row{position: relative}
#Head .SiteMenu{display: inline}
#Head .SiteSearch{position: absolute !important;right: 0;top: -4px;transform: none !important;margin: 0}
#Head .SiteSearch .InputBox{box-sizing: border-box}
.MeBox .let-classic-theme{margin-left: -2px;cursor: pointer;vertical-align: top}
#Panel .MeBox .let-classic-theme svg, .MeBox .let-classic-theme svg{width: 16px;height: 16px;display: block;fill: #000;stroke: none}
html.let-dark .MeBox .let-classic-theme svg{filter: invert(.8);filter: invert(var(--icon-brightness, .8))}
#Panel svg{width: 14px;height: 14px;vertical-align: -2px;fill: none;stroke: currentColor;stroke-width: 2}
#vanilla_discussions_index .ListHeading, #vanilla_discussions_index .headerBoxLayout{display: none !important}
.sr-only{position: absolute !important;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0,0,0,0);white-space: nowrap;border: 0}
.GuestNotice{position: relative;padding-right: 32px}
.GuestNotice-text{margin: 0}
.GuestNotice-close{position: absolute;top: 6px;right: 8px;background: none;border: 0;padding: 0 4px;cursor: pointer;font-size: 18px;line-height: 1;color: inherit;opacity: .6}
.GuestNotice-close:hover{opacity: 1}
.ProfilePhotoMedium{width: 40px;height: 40px}
.ProfilePhotoLarge{max-width: 100%;height: auto}
div.Tabs .selectBox{float: right}
#Panel .BoxFilter > h1, #Panel .BoxFilter > h2, #Panel .BoxFilter > h3, #Panel .BoxFilter > h4, #Panel .BoxFilter-HeadingWrap{position: absolute !important;width: 1px;height: 1px;margin: -1px;overflow: hidden;clip: rect(0,0,0,0);border: 0;padding: 0}
.userContent pre, .userContent code, .Message pre, .Message code{font-family: monospace !important;font-size: 100% !important;line-height: 1.5 !important;background: #ff9 !important;color: inherit !important;border: 1px solid #eec !important;border-radius: 2px !important;padding: 4px 8px !important;overflow: auto !important;box-shadow: none !important}
.userContent code, .Message code{white-space: pre-wrap !important}
.userContent pre, .Message pre{display: block !important;margin: 1em 0 14px !important;white-space: pre !important}
.userContent pre code, .Message pre code{border: 0 !important;padding: 0 !important;white-space: pre !important;background: none !important}
html.let-dark .userContent pre, html.let-dark .userContent code, html.let-dark .Message pre, html.let-dark .Message code{background: #000 !important;background: var(--neutral-shade-0, #000) !important;border-color: transparent !important}
html.let-dark .userContent pre code, html.let-dark .Message pre code{background: none !important}
html.let-dark{--let-text: var(--neutral-shade-16, #eee);--let-muted: var(--neutral-shade-9, #aaa);--let-border: var(--neutral-shade-6, #373741);--let-card: var(--neutral-shade-0, #000);--let-link: var(--primary, #22ad5d)}
.Message blockquote .blockquote-content > p, .Message blockquote .QuoteText > p{margin: 10px 0 !important}
#Content .pageBoxNoCompat{clear: none !important}
.Message img.importedEmbed-img{display: inline !important;margin: 0 !important;max-height: none !important;position: static !important}
.OfferRating-top{display: none !important}
ul.DataList > li.Item{display: flow-root}
li:has(> .dropdown-menu-link-profile-layoutcards), li:has(> .dropdown-menu-link-profile-layoutretro), .dropdown-menu-link-profile-layoutcards, .dropdown-menu-link-profile-layoutretro{display: none !important}
#Head .let-classic-hidden{display: none !important}
.grecaptcha-badge{visibility: hidden}
.PoweredByVanilla{display: none}
.FootMenu{margin: 0 0 20px}
.Box.BoxCategories{cursor: pointer}
.Box.BoxCategories h4::before{content: '\u00E2\u2013\u00B6';margin-right: 4px}
.Box.BoxCategories.cat-expand h4::before{content: '\u00E2\u2013\u00BC'}
.Box.BoxCategories .PanelInfo.PanelCategories{cursor: auto}
#Content .Profile .About.let-classic-about > :not(h2):not(dl){display: none !important}
#Content .Profile .About.let-classic-about{margin: 5px 0 !important;font-size: inherit;line-height: inherit}
#Content .Profile .About.let-classic-about dl.About{display: block !important}
#Content .Profile .About.let-classic-about dl.About dt, #Content .Profile .About.let-classic-about dl.About dd{display: inline !important}
#Content .Profile .About.let-classic-about dl.About dd *:not(.Tag){display: inline !important;font-size: inherit !important;font-weight: inherit !important;font-family: inherit !important;line-height: inherit !important;margin: 0 !important;padding: 0 !important;border: 0 !important;background: none !important}
#Content .Profile .About.let-classic-about dl.About dd :not(a):not(.Tag){color: inherit !important}
@media (min-width: 768px){#Content .Profile .User > .Photo{display: none !important}}
#Content .Profile, #Content .Profile .User, #Content .Profile .About, #Content .Profile .Warnings, #Content .Profile .ReactionsWrap{display: block !important;height: auto !important;max-height: none !important;overflow: visible !important}
#Content .Profile .User > h1{margin: 0 0 6px}
#Content .About{margin: 4px 0 12px !important;font-size: 11px;line-height: 1.6}
#Content .About, #Content .About *, #Content .Profile .Warnings, #Content .Profile .ReactionsWrap{clear: none !important}
#Content .About section{display: block !important}
#Content .About section > div{display: block !important;margin: 0 0 4px !important;padding: 0 !important}
#Content .About section > div > div{display: block !important;margin: 0 !important;padding: 0 !important;background: none !important;border: 0 !important}
#Content .About h2, #Content .About caption{display: none !important}
#Content .About table{display: table !important;width: auto !important;border-collapse: collapse !important;margin: 0 !important;table-layout: auto !important}
#Content .About col{width: auto !important}
#Content .About tbody{display: table-row-group !important}
#Content .About tr{display: table-row !important;border: 0 !important}
#Content .About th, #Content .About td{display: table-cell !important;width: auto !important;padding: 0 14px 0 0 !important;margin: 0 !important;border: 0 !important;font-size: 11px !important;line-height: 1.6 !important;text-align: left !important;vertical-align: top !important;color: inherit !important;background: none !important}
#Content .About th{font-weight: normal !important;opacity: .65;white-space: nowrap}
#Content .About th svg, #Content .About th [data-reach-tooltip-trigger]{display: none !important}
#Content .About .token, #Content .About .tokenText{display: inline !important;padding: 0 !important;margin: 0 !important;border: 0 !important;background: none !important;font-size: 11px !important;color: inherit !important}
#Content .About [class*="Stat-styles"]{color: inherit !important}
#Content .About [class*="Stat-styles-container"]{display: grid !important;grid-template-columns: max-content max-content;grid-auto-flow: row dense;column-gap: 14px;row-gap: 0;justify-content: start !important;justify-items: start !important;text-align: left !important;margin: 6px 0 0 !important;padding: 0 !important;background: none !important;border: 0 !important;box-shadow: none !important}
#Content .About [class*="Stat-styles-statItem"]{display: contents !important}
#Content .About [class*="Stat-styles-statData"]{grid-column: 2;font-size: 11px !important;font-weight: normal !important;line-height: 1.6 !important;margin: 0 !important}
#Content .About [class*="Stat-styles-statLabel"]{grid-column: 1;font-size: 11px !important;font-weight: normal !important;line-height: 1.6 !important;opacity: .65;margin: 0 !important;text-transform: none !important}
.Warnings .WarningItem .WarningHead{padding: 8px;padding-left: 38px;text-transform: uppercase;font-weight: bold;color: #333;background-image: url("https://i.vgy.me/Gf9Akg.png");background-repeat: no-repeat;background-position: 2px center;margin-bottom: 1px}
.Warnings .WarningItem-Mild .WarningHead{background-color: #FFE957}
.Warnings .WarningItem-Medium .WarningHead{background-color: #FF7C3B}
.Warnings .WarningItem-Severe .WarningHead{background-color: #FF0008}
.Warnings .WarningItem-None .WarningHead{background-color: #ccc}
.Warnings .WarningItem-None:not(.Show){display: none}
.Warnings .WarningItem .WarnLevel{all: unset}
.Warnings .NoWarning{padding: 1px 0 4px;text-align: center;margin-bottom: 1px}
#Content .Profile .Warnings{margin-bottom: 22px}
#Content .Profile .ReactionsWrap:has(.DataCounts:empty){display: none !important}
`;
    const FIX_SMALL_CSS = `@media (max-width: 1099px){#Frame, #Body, .Row{width: auto !important}
#Frame{margin: 0 0 20px;border-radius: 0}
#Body{margin-top: 10px;padding: 0 10px}
body > #Frame > .Head{padding: 12px 10px 8px}
#Foot div{width: auto}
.Message img:not(.emoji), .userContent img:not(.emoji), .Signature img:not(.emoji){max-width: 100%;height: auto}
.Message, .userContent{overflow-wrap: anywhere}
pre{max-width: 100%;overflow-x: auto}}
@media (max-width: 767px){#Head .SiteTitle{display: block;margin-bottom: 4px}
#Head .SiteMenu{display: block;white-space: normal;line-height: 2}
#Head .SiteMenu > li{display: inline-block}
#Head .SiteMenu a{padding: 4px 8px 4px 0;font-size: 13px}
#Head .SiteSearch{position: relative !important;float: none !important;clear: both;margin-top: 6px}
#Head > .Row::after{content: "";display: block;clear: both}
#Head .SiteSearch .InputBox{width: 100%;font-size: 16px}
#Body > .Row{display: flex;flex-direction: column}
#Panel{display: contents}
#Panel > *{order: 3}
#Panel > .MeBox, #Panel > div:has(> .BigButton), #Panel > .BigButton{order: 0}
#Content, #Body .ContentColumn{order: 1;margin: 0 !important;width: auto !important;float: none}
#Panel > .MeBox{margin: 0 0 8px}
#Panel > .PhotoWrapLarge, #Panel > .BoxProfileFilter{display: none !important}
#Content .Profile .User > .Photo{display: block !important;float: none !important;margin: 6px 0 10px !important}
#Content .Profile .User > .Photo img{width: 220px !important;max-width: 60vw;height: auto !important}
#Content .Profile .About.let-classic-about > h2.H{display: block !important;font-size: 16px;margin: 8px 0 6px}
#Content .Profile > .BoxProfileFilter{display: block !important;float: none !important;width: auto !important;background: none !important;box-shadow: none !important;border: 0 !important;padding: 0 !important;margin: 10px 0 !important}
#Content .Profile > .BoxProfileFilter .FilterMenu{display: flex !important;flex-wrap: wrap;gap: 0 18px;margin: 0 !important;padding: 0 !important;background: none !important}
#Content .Profile > .BoxProfileFilter .FilterMenu li{display: block !important;border: 0 !important;background: none !important;padding: 0 !important;margin: 0 !important}
#Content .Profile > .BoxProfileFilter .FilterMenu li a{display: inline-block !important;padding: 6px 2px !important;font-size: 14px;border-bottom: 2px solid transparent}
#Content .Profile > .BoxProfileFilter .FilterMenu li.Active a{color: inherit !important;border-bottom-color: currentColor}
#Content .Profile > .BoxProfileFilter .Aside{float: none !important;display: inline !important;margin-left: 2px}
#Panel .BigButton{margin: 0 0 10px}
#Panel > .let-sidebar-stack, #Panel > .bsap{text-align: center}
#Panel .let-sidebar-image{margin: 0 auto}
.DataList .Item .ProfilePhotoMedium{width: 32px;height: 32px}
ul.DataList div.Meta span.Category{float: none;display: inline-block;margin: 2px 0 0}
.DataList .Meta .MItem{white-space: normal}
.Pager{float: none;text-align: center}
.Pager a, .Pager span{margin: 0 2px;padding: 2px 4px}
textarea.TextBox, input.InputBox{max-width: 100%;box-sizing: border-box}}
`;
    const OLD_DARK_CSS = `:root{--neutral-shade-0:black;--neutral-shade-1:#0a0a0e;--neutral-shade-2:#15151b;--neutral-shade-3:#222225;--neutral-shade-6:#373741;--neutral-shade-9:#aaa;--neutral-shade-16:#eee;--highlight-shade-1:rgba(0, 0, 0, 0.9);--highlight-shade-14:rgba(255, 255, 255, 0.2);--highlight-shade-15:rgba(255, 255, 255, 0.1);--highlight-shade-16:rgba(255, 255, 255, 0.06);--primary:#22ad5d;--secondary:orange;--color-info:#1e79a7;--color-warn:#dcb727;--color-alert:#d00;--trans-3:0.7;--trans-4:0.6;--icon-brightness:0.8;--image-opacity:inherit;--image-grayscale:0}
a.PhotoWrap[href="/profile/FAT32"]::before,a[title=FAT32]::before{-webkit-filter:invert(1);filter:invert(1)}
a.PhotoWrap::before,a::before,img{opacity:inherit;opacity:var(--image-opacity);-webkit-filter:grayscale(0);-webkit-filter:grayscale(var(--image-grayscale));filter:grayscale(0);filter:grayscale(var(--image-grayscale))}
body{background:#0a0a0e!important;background:var(--neutral-shade-1)!important;border:0}
body,h1,h2,h3,h4,h5,h6{color:#eee;color:var(--neutral-shade-16)}
#Frame{background-color:#222225;background-color:var(--neutral-shade-3);-webkit-box-shadow:none;box-shadow:none}
#Head{background:#22ad5d;background:var(--primary)}
#Foot{background:#15151b;background:var(--neutral-shade-2)}
.EmotifyDropdown,.OptionsTitle,.ReactSprite,.Sprite,.Sprite16,.TinyProgress,a.Bookmark:hover{-webkit-filter:invert(.8);-webkit-filter:invert(var(--icon-brightness));filter:invert(.8);filter:invert(var(--icon-brightness))}
#Foot a,#Panel .PanelInfo a,.FlyoutMenu a,.Pager a,a{color:#22ad5d;color:var(--primary)}
#Foot a:hover,#Panel .PanelInfo a:hover,.FlyoutMenu a:hover,a.TextColor:hover,a:hover,a:hover .TextColor{color:orange;color:var(--secondary)}
.Button,a.Button,div.MorePager a,div.MorePager a:link,div.MorePager a:visited{background:#000;background:var(--neutral-shade-0);border:1px solid #373741;border:1px solid var(--neutral-shade-6);-webkit-box-shadow:none;box-shadow:none;color:#eee;color:var(--neutral-shade-16);text-shadow:none}
.Button.Active,.Button:active,.Button:focus,.Button:hover,.ButtonGroup.Open .Button.Handle,a.Button:hover,div.MorePager a:hover{background:orange;background:var(--secondary);color:#000;color:var(--neutral-shade-0);border-color:transparent}
div.MorePager a:hover{color:#000;color:var(--neutral-shade-0)}
.MeButton:hover{background-color:rgba(255,255,255,.2);background-color:var(--highlight-shade-14)}
@-webkit-keyframes highlight{0%{background-color:#000;background-color:var(--neutral-shade-0)}
10%{background-color:#000;background-color:var(--neutral-shade-0)}}
@keyframes highlight{0%{background-color:#000;background-color:var(--neutral-shade-0)}
10%{background-color:#000;background-color:var(--neutral-shade-0)}}
.highlight-effect{-webkit-animation:highlight .8s;animation:highlight .8s}
.Count,span.Count{background:rgba(255,255,255,.1);background:var(--highlight-shade-15)}
#Foot,.Count,span.Count{color:#eee;color:var(--neutral-shade-16)}
.Pager .Highlight.Highlight{background:#22ad5d;background:var(--primary);color:#000;color:var(--neutral-shade-0);padding:0 2px}
.Pager a:hover,.Pager span:hover{background:0 0;text-decoration:underline}
div.Headings,div.Tabs{border-bottom:1px solid #22ad5d;border-bottom:1px solid var(--primary);background:0 0;margin-bottom:18px}
.SiteMenu li.dropdown ul{background:#22ad5d;background:var(--primary);border:0}
.SiteSearch .Button{-webkit-filter:invert(.8);-webkit-filter:invert(var(--icon-brightness));filter:invert(.8);filter:invert(var(--icon-brightness));border:0}
.SiteSearch .Button:hover{background:0 0}
.Discussions .DataList .Item,.Item{background:#15151b;background:var(--neutral-shade-2);opacity:1}
.Discussions .DataList .Item.Read,.Item.Read{background:0 0;opacity:1}
.Discussions .DataList .Item.Read .ItemContent.Discussion{opacity:.7;opacity:var(--trans-3)}
.Tag{background:#aaa;background:var(--neutral-shade-9);color:#000;color:var(--neutral-shade-0);font-weight:700}
#ConversationForm label,.DataList .Meta,.DiscussionForm label,.Gloss,.ItemDiscussion .Meta,.PopList .Meta{color:#aaa;color:var(--neutral-shade-9)}
.HasNew,.PanelInfo .Meta strong{background:#dcb727;background:var(--color-warn)}
ul.DataList div.Meta span.Category,ul.DataList div.Meta span.Category:hover{background:0 0;border:1px solid #22ad5d;border:1px solid var(--primary)}
.Options{position:relative;z-index:1}
.DataList .Item,.NarrowList .Item,.PopList .Item{background:0 0;border:0}
.DataList .Item,.NarrowList .Item{border-bottom:1px solid #373741;border-bottom:1px solid var(--neutral-shade-6)}
.DataList .Item:last-child,.NarrowList .Item:last-child{border:0}
.Signature{border-top:1px solid #aaa;border-top:1px solid var(--neutral-shade-9);line-height:1.3;opacity:.6;opacity:var(--trans-4)}
#Panel .BoxFilter,.Box{background:#15151b;background:var(--neutral-shade-2);color:#aaa;color:var(--neutral-shade-9);-webkit-box-shadow:none;box-shadow:none}
#Panel .FilterMenu li,#Panel .PanelInfo li{background:0 0;border-bottom:1px solid #373741;border-bottom:1px solid var(--neutral-shade-6)}
#Panel .FilterMenu li:first-child,.PanelInfo li:first-child{border-top:0}
#Panel .FilterMenu li:last-child,#Panel .PanelInfo li:last-child{border:0}
#Panel .FilterMenu .Active,#Panel .PanelInfo .Active{background:#373741;background:var(--neutral-shade-6);border-bottom:1px solid #373741;border-bottom:1px solid var(--neutral-shade-6);color:#000;color:var(--neutral-shade-0)}
div.bsap_1278603 img{background:#eee;background:var(--neutral-shade-16)}
div.bsap_1278603 a,div.bsap_1278603 iframe{color:#eee!important;color:var(--neutral-shade-16)!important}
.MenuItems{background:#15151b;background:var(--neutral-shade-2);border:0}
.MenuItems a,.MenuItems a:active,.MenuItems a:link,.MenuItems a:visited{color:#eee!important;color:var(--neutral-shade-16)!important}
.MenuItems a:hover{background-color:orange!important;background-color:var(--secondary)!important;color:#000!important;color:var(--neutral-shade-0)!important}
.Flyout:after,.Flyout:before{border-bottom:7px solid #15151b;border-bottom:7px solid var(--neutral-shade-2)}
.FlyoutMenu{background:#15151b;background:var(--neutral-shade-2);border:0;-webkit-box-shadow:none;box-shadow:none;padding:4px}
#quoteButton,.FlyoutMenu{color:#eee;color:var(--neutral-shade-16)}
#quoteButton{background:#000;background:var(--neutral-shade-0);border:1px solid #eee;border:1px solid var(--neutral-shade-16)}
#quoteButton:focus,#quoteButton:hover{background:orange;background:var(--secondary);border-color:transparent;color:#000;color:var(--neutral-shade-0)}
div.token-input-dropdown,div.token-input-dropdown ul li,div.token-input-dropdown ul li.token-input-dropdown-item,div.token-input-dropdown ul li.token-input-dropdown-item2{background:#0a0a0e;background:var(--neutral-shade-1)}
.atwho-view .cur,div.token-input-dropdown ul li.token-input-selected-dropdown-item,li.token-input-selected-token{background:orange;background:var(--secondary);color:#000;color:var(--neutral-shade-0)}
.atwho-view{background:#0a0a0e;background:var(--neutral-shade-1)}
.atwho-view strong{color:orange;color:var(--secondary)}
.atwho-view .cur strong{color:#000;color:var(--neutral-shade-0)}
.Activities a.CommentLink,.Activities a.CommentLink:hover,input.DateBox,input.InputBox,input.SmallInput,select,textarea,textarea.InputBox,ul.token-input-list,ul.token-input-list li input{background:#0a0a0e;background:var(--neutral-shade-1);color:#eee;color:var(--neutral-shade-16)}
.Activities a.CommentLink,.Activities a.CommentLink:hover{border:0}
input.InputBox:focus,input.SmallInput:focus,textarea:focus{background:#000;background:var(--neutral-shade-0)}
.Preview{background:0 0;color:#eee;color:var(--neutral-shade-16)}
.editor .editor-sep{border-left-color:rgba(255,255,255,.2);border-left-color:var(--highlight-shade-14)}
.editor .icon.editor-toggle-fullpage-button{display:none}
.editor .icon:hover,.editor-dd-emoji+.editor-insert-dialog .emoji-wrap:hover,.editor-dropdown-open>.editor-action,.wysihtml5-action-active,.wysihtml5-command-active,.wysihtml5-command-dialog-opened{background-color:rgba(255,255,255,.2);background-color:var(--highlight-shade-14)}
.EmoticonBox,.EmoticonContainer{background-color:#0a0a0e;background-color:var(--neutral-shade-1)}
.EmoticonBox:hover{border-color:transparent}
.userContent h1,.userContent h2,.userContent h3,.userContent h4,.userContent h5,.userContent h6{color:#eee;color:var(--neutral-shade-16)}
code,pre{background:#000;background:var(--neutral-shade-0);border-color:transparent}
div.Spoiler,div.Spoiler.SpoilerConfigured{background:rgba(255,255,255,.1);background:var(--highlight-shade-15)}
blockquote.Quote,blockquote.UserQuote{background:rgba(255,255,255,.06);background:var(--highlight-shade-16);border-left:4px solid rgba(255,255,255,.1);border-left:4px solid var(--highlight-shade-15)}
dl.About dt{color:#333;-webkit-filter:invert(.8);-webkit-filter:invert(var(--icon-brightness));filter:invert(.8);filter:invert(var(--icon-brightness))}
mark{background:orange;background:var(--secondary);color:#000;color:var(--neutral-shade-0)}
.ButtonGroup.Open .NavButton.Handle,.NavButton{background:#000;background:var(--neutral-shade-0);border-color:transparent;color:#eee;color:var(--neutral-shade-16)}
a.ChangePicture{z-index:10}
.Border{background:rgba(255,255,255,.2);background:var(--highlight-shade-14)}
div.Popup .Body{background:#222225;background:var(--neutral-shade-3)}
a.Close{color:#eee;color:var(--neutral-shade-16)}
a.Close:hover{color:orange;color:var(--secondary)}
.Info,.InfoMessage{background:#aaa;background:var(--neutral-shade-9)}
.CasualMessage,.Info,.InfoMessage{border-color:transparent;color:#eee;color:var(--neutral-shade-16)}
.CasualMessage{background:#1e79a7;background:var(--color-info)}
.WarningMessage{background:#d00;background:var(--color-alert);border-color:transparent}
.DismissMessage a.Dismiss,.WarningMessage{color:#eee;color:var(--neutral-shade-16)}
.DismissMessage a.Dismiss:hover{background:0 0;color:orange;color:var(--secondary)}
div.Warning,span.Warning{background:#d00;background:var(--color-alert);border-color:transparent;color:#eee;color:var(--neutral-shade-16)}
.InformMessages .InformMessage{background:rgba(0,0,0,.9)!important;background:var(--highlight-shade-1)!important}
.FormWrapper{background:0 0}
.PasswordStrength .Background{background:#000;background:var(--neutral-shade-0)}
.PasswordStrength .Separator{background:#222225;background:var(--neutral-shade-3)}
`;
    const MOB_BASE_CSS = `@charset "UTF-8";.clearfix::after{content: "";display: table;clear: both}
html, body, div, span, applet, object, iframe, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, abbr, acronym, address, big, cite, code, del, dfn, em, font, img, ins, kbd, q, s, samp, small, strike, sub, sup, tt, var, dl, dt, dd, ol, ul, li, fieldset, form, label, legend, table, caption, tbody, tfoot, thead, tr, th, td{margin: 0;padding: 0;border: 0;outline: 0;font-weight: inherit;font-style: inherit;font-size: 100%;font-family: inherit;vertical-align: baseline}
:focus{outline-style: auto}
body{line-height: 1;color: #000;background: #fff}
ol, ul{list-style: none}
table{border-collapse: separate;border-spacing: 0}
blockquote:before, blockquote:after, q:before, q:after{content: ""}
blockquote, q{quotes: "" ""}
textarea, input[type=text]{box-sizing: border-box}
.textarea-autosize{transition: height 0.1s ease;resize: none !important}
[disabled]{opacity: 0.5;pointer-events: none}
.Row{margin: auto;width: 960px}
.ContentColumn{margin: 0 0 0 230px}
body.NoPanel #Panel, body.Entry #Panel, body.Conversations.add #Panel, body.Vanilla.Post #Panel{display: none}
body.NoPanel #Content, body.Conversations.add #Content, body.Vanilla.Post #Content{width: auto;margin: 0}
body.NoPanel #Content{margin: auto}
body.NarrowForm #Content{max-width: 700px}
body.Entry #Content{float: none;margin: 0 auto;max-width: 600px}
body{color: #000;font-family: "lucida grande", "Lucida Sans Unicode", tahoma, sans-serif;font-size: 75%;font-size: small;line-height: 1.7em;background: #fff;margin: 0;padding: 0}
#Body{zoom: 1}
#Body:after{visibility: hidden;display: block;content: "";clear: both;height: 0}
.Invisible{opacity: 0}
.ClearFix:after{visibility: hidden;display: block;font-size: 0;content: " ";clear: both;height: 0}
.ClearFix{display: inline-table}
* html .ClearFix{height: 1%}
.ClearFix{display: block}
.nowrap{white-space: nowrap}
.Center{text-align: center}
.Right{text-align: right}
h1, h2, h3, h4, h5, h6{font-family: "Helvetica Neue", Helvetica, arial, sans-serif;font-weight: bold;margin: 5px 0}
p{margin: 5px 0}
.P{margin: 5px 0}
h1{font-size: 140%}
h2{font-size: 120%}
h3{font-size: 110%}
h4{font-size: 110%}
h5{font-size: 100%}
a{text-decoration: none;color: #1e79a7}
a:hover, a.TextColor:hover, a:hover .TextColor{color: #ff0084}
a.TextColor, a .TextColor{color: #000}
img.Thumbnail{max-height: 300px;max-width: 100px;float: left;margin: 0 16px 0 0}
input.DateBox, input.InputBox, input.SmallInput, textarea{font-family: "lucida grande", "Lucida Sans Unicode", tahoma, sans-serif;color: #333;font-size: 15px;padding: 3px;margin: 0;width: 250px;background: #fff;border: 1px solid #999;border: 1px solid rgba(0, 0, 0, 0.4)}
.PasswordStrength{width: 250px}
.ui-datepicker{width: 17em;padding: 2px 20px 2px 10px;display: none;background: #e6e6e6;background: rgba(255, 255, 255, 0.9);border: 1px solid #999;border: 1px solid rgba(0, 0, 0, 0.4)}
.ui-datepicker .ui-datepicker-header{position: relative;padding: 0.2em 0}
.ui-datepicker .ui-datepicker-prev, .ui-datepicker .ui-datepicker-next{position: absolute;top: 2px;width: 1.8em;height: 1.8em}
.ui-datepicker .ui-datepicker-prev-hover, .ui-datepicker .ui-datepicker-next-hover{top: 1px}
.ui-datepicker .ui-datepicker-prev{left: 2px}
.ui-datepicker .ui-datepicker-next{right: 2px}
.ui-datepicker .ui-datepicker-prev-hover{left: 1px}
.ui-datepicker .ui-datepicker-next-hover{right: 1px}
.ui-datepicker .ui-datepicker-prev span, .ui-datepicker .ui-datepicker-next span{display: block;position: absolute;left: 50%;margin-left: -8px;top: 50%;margin-top: -8px}
.ui-datepicker .ui-datepicker-title{margin: 0 2.3em;line-height: 1.8em;text-align: center}
.ui-datepicker .ui-datepicker-title select{font-size: 1em;margin: 1px 0}
.ui-datepicker select.ui-datepicker-month-year{width: 100%}
.ui-datepicker select.ui-datepicker-month, .ui-datepicker select.ui-datepicker-year{width: 49%}
.ui-datepicker table{width: 100%;font-size: 0.9em;border-collapse: collapse;margin: 0 0 0.4em}
.ui-datepicker th{padding: 0.7em 0.3em;text-align: center;font-weight: bold;border: 0}
.ui-datepicker td{border: 0;padding: 1px}
.ui-datepicker td span, .ui-datepicker td a{display: block;padding: 0.2em;text-align: right;text-decoration: none}
.ui-datepicker .ui-datepicker-buttonpane{background-image: none;margin: 0.7em 0 0 0;padding: 0 0.2em;border-left: 0;border-right: 0;border-bottom: 0}
.ui-datepicker .ui-datepicker-buttonpane button{float: right;margin: 0.5em 0.2em 0.4em;cursor: pointer;padding: 0.2em 0.6em 0.3em 0.6em;width: auto;overflow: visible}
.ui-datepicker .ui-datepicker-buttonpane button.ui-datepicker-current{float: left}
.ui-datepicker.ui-datepicker-multi{width: auto}
.ui-datepicker-multi .ui-datepicker-group{float: left}
.ui-datepicker-multi .ui-datepicker-group table{width: 95%;margin: 0 auto 0.4em}
.ui-datepicker-multi-2 .ui-datepicker-group{width: 50%}
.ui-datepicker-multi-3 .ui-datepicker-group{width: 33.3%}
.ui-datepicker-multi-4 .ui-datepicker-group{width: 25%}
.ui-datepicker-multi .ui-datepicker-group-last .ui-datepicker-header, .ui-datepicker-multi .ui-datepicker-group-middle .ui-datepicker-header{border-left-width: 0}
.ui-datepicker-multi .ui-datepicker-buttonpane{clear: left}
.ui-datepicker-row-break{clear: both;width: 100%;font-size: 0}
.ui-datepicker-rtl{direction: rtl}
.ui-datepicker-rtl .ui-datepicker-prev{right: 2px;left: auto}
.ui-datepicker-rtl .ui-datepicker-next{left: 2px;right: auto}
.ui-datepicker-rtl .ui-datepicker-prev:hover{right: 1px;left: auto}
.ui-datepicker-rtl .ui-datepicker-next:hover{left: 1px;right: auto}
.ui-datepicker-rtl .ui-datepicker-buttonpane{clear: right}
.ui-datepicker-rtl .ui-datepicker-buttonpane button{float: left}
.ui-datepicker-rtl .ui-datepicker-buttonpane button.ui-datepicker-current, .ui-datepicker-rtl .ui-datepicker-group{float: right}
.ui-datepicker-rtl .ui-datepicker-group-last .ui-datepicker-header, .ui-datepicker-rtl .ui-datepicker-group-middle .ui-datepicker-header{border-right-width: 0;border-left-width: 1px}
textarea.TextBox{width: 500px;height: 100px;min-height: 100px}
.TextBoxWrapper{width: auto}
.TextBoxWrapper textarea, .TextBoxWrapper input:not([type=radio]):not([type=checkbox]){width: 100%;display: block}
.TextBoxWrapper .PasswordStrength{width: 100%}
#Popup textarea.TextBox{width: 100%}
input.SmallInput, input.InputBox{padding: 6px 3px}
input.SmallInput:focus, input.InputBox:focus, textarea:focus{background: #ffe}
input.BigInput{width: 100%}
textarea{line-height: 128%}
select{font-family: arial;font-size: 14px;color: #222;margin: 0;padding: 3px}
.Button{display: inline-block;cursor: pointer;margin: 0;font-size: 12px;line-height: 1;font-weight: bold;padding: 4px 6px;background: #f8f8f8;border: 1px solid #999;border-radius: 2px;white-space: nowrap;border-color: #999;color: #333}
.Button:hover{color: #111;border-color: #666}
.Button.Disabled{opacity: 0.5}
div.FileUpload .CurrentImage{display: block;margin: 5px 0;max-width: 100%}
.NavLabel{font-weight: bold;margin-right: 4px}
.NavBar > .Button{border-radius: 0;border-right-width: 0}
.NavBar > .Button:first-child{border-radius: 2px 0 0 2px}
.NavBar > .Button:last-child{border-radius: 0 2px 2px 0;border-right-width: 1px}
.Button.Active, .ButtonGroup.Open .Button.Handle, .Button:focus, .Button:active{border-color: #aaa;color: #333;background: #f7f7f7}
.Button.FileInput > input{position: absolute;top: 0;right: 0;margin: 0;border: solid transparent;border-width: 0 0 100px 200px;opacity: 0;filter: alpha(opacity=0);-webkit-transform: translate(-300px, 0) scale(4);-ms-transform: translate(-300px, 0) scale(4);transform: translate(-300px, 0) scale(4);direction: ltr;cursor: pointer}
.Button.FileInput{position: relative;overflow: hidden}
.BigButton{display: block;text-align: center;margin: 0 0 10px;font-size: 15px;font-weight: bold;padding: 8px 10px}
.Buttons{margin-top: 10px}
.Buttons-Confirm{text-align: center}
.Buttons-Confirm .Button{min-width: 65px}
.NavButton{color: #333;display: inline-block;cursor: pointer;font-size: 13px;line-height: 16px;font-weight: bold;padding: 5px 8px;border: 1px solid #999;border-radius: 2px;white-space: nowrap;background-color: #fdfdfd}
.ButtonGroup.Open .NavButton.Handle{color: #333;background: #eee}
.ButtonGroup.Multi > .NavButton:first-child, .ButtonGroup.Multi > .Button:first-child{border-top-right-radius: 0;border-bottom-right-radius: 0}
.ButtonGroup.Multi > .NavButton.Handle, .ButtonGroup.Multi > .Button.Handle{border-top-left-radius: 0;border-bottom-left-radius: 0;border-left: 0}
.NavButton.Handle .Sprite, .Button.Handle .Sprite{display: inline-block;border-style: solid;border-width: 4px;border-color: #000 transparent transparent transparent;position: relative;top: 2px;margin: 0;height: initial;width: initial;vertical-align: middle}
.ButtonGroup.Big .NavButton.Handle .Sprite, .ButtonGroup.Big .Button.Handle .Sprite{top: 0}
.ButtonGroup{position: relative;display: inline-block}
.ButtonGroup .Dropdown{display: none;font-size: 12px;position: absolute;top: 100%;left: 0;margin-top: 1px;z-index: 100}
.ButtonGroup.DropRight .Dropdown{right: 0;left: auto}
#Panel .ButtonGroup .Dropdown{right: 0}
.ProfileOptions .ButtonGroup .Dropdown{left: auto;right: 0}
.ButtonGroup.Open .Dropdown{display: block}
.ButtonGroup.Big .NavButton, .ButtonGroup.Big .Button{font-size: 15px;padding: 8px;text-align: center}
.ButtonGroup.Big{display: block;white-space: nowrap}
#Panel .ButtonGroup.Big > .NavButton:first-child, #Panel .ButtonGroup.Big > .Button:first-child{width: 78%}
.ActivateSlider{display: inline-block;background: #bbb;box-shadow: 0 10px 30px #333 inset;box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5) inset;border: solid 1px #ccc;width: 125px;border-radius: 4px;padding: 1px;position: relative}
.ActivateSlider-Active{text-align: right}
.Gloss{font-size: 80%;font-weight: normal;color: #666}
.Loading{height: 100px;padding: 0 20px;background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat}
.Progress{padding: 10px 40px 10px 0;background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat}
.TinyProgress{padding: 10px 40px 10px 0;background: url("https://i.vgy.me/SIPcZX.gif") center center no-repeat}
.InProgress{opacity: 0.5;cursor: progress;pointer-events: none}
.Conversations .Deleted{text-decoration: line-through}
.Deleted{background: #f5f5f5;border: 1px solid #ddd;margin: 10px 0 0;padding: 6px 10px;border-radius: 3px}
span.Warning, div.Warning{background: #fee;border: 2px solid #fbb;color: #d00;padding: 6px 8px;margin: 10px 0;border-radius: 2px}
.Count{background-color: #444;background-color: rgba(0, 0, 0, 0.6);border-radius: 3px;color: #fff;font-size: 80%;font-weight: normal;padding: 1px 0.8ex}
.Alert{font-size: 80%;background: #d00;color: #fff;padding: 1px 3px;border-radius: 0.5ex}
.Alert a{color: #fff}
.Alert a:hover{text-decoration: underline}
.Info{font-size: 13px;background: #fafafa;border: 2px solid #eee;border: 2px solid rgba(0, 0, 0, 0.1);color: #888;border-radius: 2px;padding: 6px 8px;margin: 10px 0}
.Info strong{font-weight: bold}
.BreadcrumbWrap{clear: both;line-height: 2.4;font-size: 12px}
#PagerLess{border-radius-topright: 2px;border-radius-topleft: 2px;margin-bottom: 1px;text-align: left}
.MorePager{text-align: right}
.MorePager a.Loading{border: 0 !important;padding: 0 20px !important;background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat !important}
.Pager{font-weight: bold;float: right}
.Pager a, .Pager span{display: inline-block;margin: 0 3px}
.Pager span{color: #777}
.Pager .Highlight{color: #000}
.MoreWrap{float: right}
.PagerNub{overflow: hidden;display: inline-block;width: 1px;margin-right: -1px}
a.Small:hover{text-decoration: none}
a.Small img{text-indent: -100px;background: #ddd;display: inline-block;height: 24px;width: 24px;overflow: hidden}
.DismissMessage a.Dismiss{font-family: arial;position: absolute;font-size: 16px;font-weight: bold;line-height: 1;color: #777;top: -1px;right: -1px;padding: 1px 3px;text-decoration: none}
.DismissMessage a.Dismiss:hover{border: none;background: #333;color: #fff}
.DismissMessage strong, .DismissMessage b{font-weight: bold}
.DismissMessage{font-size: 13px;text-align: left;position: relative;color: #000;border: none;border-radius: 1px;margin: 10px 0;padding: 10px}
.DismissMessage.Info{background: #f3f4f8;border: 1px solid #ddd}
.DismissMessage.Warning{background: #ffebe9;border: 1px solid #ffccc9}
.DismissMessage.Box{background: #fff8ce;border: 1px solid #c5bea4;box-shadow: none;margin: 0 0 10px}
.CasualMessage{background: #cfecff;border: 1px solid #abdafb;color: #1e79a7}
.InfoMessage{background: #f6f6f6;border: 1px solid #ddd}
.AlertMessage{background: #fff8ce;border: 1px solid #deddaf}
.WarningMessage{background: #ffebe9;border: 1px solid #ffccc9}
#Head{background: #38abe3;color: #fff}
body > #Frame > .Head{padding: 16px 3px 3px}
#Head a{color: #fff;font-weight: bold}
.SiteTitle{font-family: "helvetica neue", helvetica, arial, sans-serif;font-weight: bold;font-size: 24px;margin-right: 6px}
.SiteMenu{display: inline;white-space: nowrap}
.SiteMenu li{display: inline}
.SiteMenu a{font-size: 11px;padding: 6px}
.SiteMenu a:hover{text-decoration: underline}
.SiteSearch{position: relative}
.SiteSearch .InputBox{padding: 5px 25px 5px 5px;font-size: 11px}
.SiteSearch .Button{background: url("https://i.vgy.me/NqIq2T.png") 0 -196px no-repeat transparent;height: 16px;width: 16px;overflow: hidden;line-height: 999px;color: transparent;font-size: 0;border: none;position: absolute;top: 4px;right: 4px;padding: 0}
#Head .SiteSearch{float: right}
#Head .SiteSearch .InputBox{border: none;width: 175px}
.ControlOptions, .Options{float: right}
.CategoryLink{padding: 2px 4px;font-size: 11px;background: #cfecff;border-radius: 1px}
.PageTitle .Options{height: 10px}
.OptionsMenu{font-size: 10px;font-weight: normal;line-height: 100%}
.OptionsTitle{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;background: url("https://i.vgy.me/CuPo3V.png") no-repeat 0 -101px;padding: 0;width: 21px;height: 18px;display: inline-block;vertical-align: top;line-height: 999px;overflow: hidden;font-size: 0;cursor: pointer}
.Item .OptionsTitle{visibility: hidden}
.Item:hover .OptionsTitle, .Item.Open .OptionsTitle{visibility: visible}
.Flyout:before, .Flyout:after{border-bottom: 7px solid #444;border-left: 7px solid transparent;border-right: 7px solid transparent;content: "";left: 9px;position: absolute;top: -7px}
.Flyout:after{border-bottom: 7px solid #fff;top: -6px}
.OptionsMenu .Flyout:before, .OptionsMenu .Flyout:after{left: inherit;right: 14px}
.MenuItems{line-height: 100%;font-size: 11px;border: 1px solid #999;border-radius: 2px;background: #fff;padding: 5px 0;box-shadow: 0 5px 10px #eee;box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2)}
.MenuItems a, .MenuItems a:link, .MenuItems a:visited, .MenuItems a:active{display: block;text-decoration: none;white-space: nowrap;color: #333 !important;padding: 3px 15px;line-height: 18px}
.MenuItems a:hover{color: #fff !important;text-decoration: none;background-color: #004d9f !important}
.MenuItems a:hover .Gloss{color: #fff !important}
.MenuItems li > strong{font-size: 12px;padding: 3px 10px;line-height: 18px}
.MenuItems hr{border: 0;border-bottom: 1px solid #ddd}
.MenuItems.Up:before, .MenuItems.Up:after{border-top: 7px solid #444;border-left: 7px solid transparent;border-right: 7px solid transparent;content: "";left: 71px;position: absolute;bottom: -7px}
.MenuItems.Up:after{border-top: 7px solid #fff;bottom: -6px}
.ToggleFlyout{position: relative}
.ToggleFlyout.Open{z-index: 110}
.ToggleFlyout .Flyout{position: absolute;top: 100%;display: none}
.OptionsMenu .Flyout{top: 18px;right: -9px}
.Flyout .Author .PhotoWrap{margin: 0}
.FlyoutMenu{width: 300px;background: #fff;color: #000;border-radius: 2px;box-shadow: 0 5px 10px #eee;box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2);border: solid 1px #999}
.FlyoutMenu a{color: #00419b}
.FlyoutButton{cursor: pointer}
.FlyoutLeft .Flyout{right: inherit}
.DropHandle{display: inline-block;height: 0;width: 0;border-style: solid;border-width: 4px;border-color: #000 transparent transparent transparent;position: relative;bottom: -2px}
.SelectFlyout{display: inline-block;cursor: pointer}
.SelectFlyout .Flyout:before, .SelectFlyout .Flyout:after{display: none}
.MeBox .Flyout{right: inherit;left: -4px;top: 150%}
.MeBox.FlyoutRight .Flyout{left: inherit;right: -4px}
.MeBox.FlyoutRight .Flyout:before, .MeBox.FlyoutRight .Flyout:after{left: auto;right: 9px}
a.Bookmark, a.Bookmarked, a.Bookmarking{display: inline-block;background: url("https://i.vgy.me/CuPo3V.png") 0 -2px no-repeat;height: 18px;width: 18px;vertical-align: top;overflow: hidden;text-indent: -1000px;font-size: 1px}
a.Bookmark:hover{background-position: 0 -22px}
a.Bookmarked{background-position: 0 -42px}
a.Bookmarked:hover{background-position: 0 -82px}
a.Bookmarking, a.Bookmarking:hover{background-position: 0 -62px}
.AdminCheck{vertical-align: top;line-height: 1}
td.CheckBoxColumn{text-align: center}
.HomepageTitle .AdminCheck{padding-left: 8px}
.ControlOptions .AdminCheck{display: block;padding: 6px 8px 0}
.Opts .ControlOptions .AdminCheck{padding: 0}
.SplashMessage #Body h1{font-size: 64px;line-height: 1.4}
.SplashMessage #Message{font-size: 18px;margin-bottom: 3em}
.SplashMessage .SplashInfo{max-width: 640px;margin: auto}
#Panel{width: 200px;float: left}
.Box{margin: 10px 0}
.Box dl{overflow: hidden}
.Box dl dt{font-size: 12px;float: left;width: 80px;color: #555;overflow: hidden;white-space: nowrap}
.Box dl dd{font-size: 12px;margin-left: 80px}
.MeBox-SignIn{display: none}
.Profile .MeBox{display: none}
.UserBox, .MeBox{margin: 10px 0}
.UserBox .PhotoWrap, .MeBox .PhotoWrap{float: left;margin-right: 5px}
.UserBox .WhoIs, .MeBox .WhoIs{min-height: 40px;line-height: 1.3}
.UserBox .Username, .MeBox .Username{font-weight: bold;vertical-align: top;font-size: 14px}
.UserBox .Email{white-space: nowrap;overflow: hidden}
.MeMenu{line-height: 24px}
.MeButton{padding: 3px 5px;border: solid 1px transparent;position: relative;line-height: 1;display: inline-block}
.MeButton:hover{background: #eee;background: rgba(0, 0, 0, 0.07)}
.MeButton:hover{background: #eee;background: rgba(0, 0, 0, 0.07)}
.MeButton .Alert{position: absolute;top: -2px;right: -1px;font-size: 9px;line-height: 1;padding: 2px}
.MeMenu em{display: none}
.MeBox.Inline, .MeBox.Inline .WhoIs, .MeBox.Inline .MeMenu{display: inline-block;line-height: 24px;margin: 0;vertical-align: top;min-height: 24px}
.MeBox.Inline > .PhotoWrap{float: none}
.MeBox.Inline > .PhotoWrap .ProfilePhoto{height: 24px;width: 24px}
.MeBox.Inline .Username{margin-right: 4px}
.MeBox-SignIn.Inline *{display: inline}
.MeBox.Inline .SignInIcons img{vertical-align: top}
.PanelActivity{border-top: 1px solid #abdafb;border-bottom: 0}
.PanelActivity li{background: #e3f4ff;border-bottom: 1px solid #abdafb;padding: 2px 4px;color: #555;font-size: 11px;line-height: 1.6}
.PanelActivity li a{font-size: 13px}
.PanelActivity li a.Name{margin-right: 2px}
.PanelActivity span{padding: 0 4px}
.PanelActivity p{padding: 0 4px;display: inline;font-size: 90%}
.PanelActivity li em{padding-left: 5px;color: #777;font-size: 80%}
.PanelActivity li .Story{font-size: 85%}
#Panel .PanelInfo li{text-align: left}
#Panel .FilterMenu li, .PanelInfo li{border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1);padding: 2px 4px}
#Panel .FilterMenu li:first-child, .PanelInfo li:first-child{border-top: 1px solid #ddd;border-top: 1px solid rgba(0, 0, 0, 0.1)}
.PanelColumn .Item{padding: 2px}
.PanelColumn .Item .Title{font-size: 13px;font-weight: normal}
.PanelColumn .Options{display: none}
#Panel .FilterMenu .Aside, .PanelInfo .Aside, .Item .Aside{float: right}
.PanelInfo .Heading{font-weight: bold}
.PanelInfo li strong{font-weight: normal;text-align: left}
.PanelInfo li .LastMessage{float: right}
.PanelInfo .Meta{font-size: 11px}
.PanelInfo .Meta span a{margin-left: 8px}
.PanelInfo .Meta strong{display: inline;border-radius: 2px;background: #ff0;color: #000;font-size: 9px;font-weight: bold;padding: 3px;line-height: 1}
.PanelInfo .Parent{text-align: left;font-weight: bold;background: none;color: #333;padding: 2px 0}
#Panel .FilterMenu .Active, .PanelInfo .Active{background: #f7f7f7;background: rgba(0, 0, 0, 0.03);font-weight: bold}
.PanelInfo .Active strong{font-weight: bold}
.PanelActivity .ShowAll, .PanelInfo .ShowAll{font-weight: bold;border: 0;text-align: right;background: none}
#Content .BoxFilter{margin: 0 0 6px}
#Panel .BoxFilter{margin: 10px 0}
#Content .FilterMenu{margin: 10px 0}
#Content .FilterMenu li, #Content .FilterMenu li.Active{display: inline-block;white-space: nowrap;margin: 0 6px}
#Content .FilterMenu li a{padding: 4px 0}
#Content .FilterMenu li.Active a{border-bottom: 2px solid #ddd;border-bottom: 2px solid rgba(0, 0, 0, 0.1)}
#Content .BoxFilter a{margin: 0 10px 0 0;padding: 4px 0;display: block}
#Content .BoxFilter .Active a{color: #000;border-bottom: 2px solid #ddd;border-bottom: 2px solid rgba(0, 0, 0, 0.1)}
#Content .BoxFilter{display: none}
#UserOptions{margin-bottom: 10px}
.CategoryFilterOptions .CurrentFilter{font-weight: bold}
.PanelCategories .Depth2{padding-left: 8px}
.PanelCategories .Depth3{padding-left: 12px}
.PanelCategories .Depth4{padding-left: 16px}
.PanelCategories .Depth5{padding-left: 20px}
.PanelCategories .Depth6{padding-left: 24px}
.PanelCategories .Depth7{padding-left: 28px}
.PanelCategories .Depth8{padding-left: 32px}
.PanelCategories .Depth9{padding-left: 36px}
.PanelCategories .Depth10{padding-left: 40px}
.PanelCategories .Depth11{padding-left: 44px}
.PanelCategories .Depth12{padding-left: 48px}
.CategoryList .Depth2{padding-left: 25px !important}
.CategoryList .Depth3{padding-left: 50px !important}
.CategoryList .Depth4{padding-left: 75px !important}
.CategoryList .Depth5{padding-left: 100px !important}
.CategoryList .Depth6{padding-left: 125px !important}
.CategoryList .Depth7{padding-left: 150px !important}
.CategoryList .Depth8{padding-left: 175px !important}
.CategoryList .Depth9{padding-left: 200px !important}
.CategoryList .Depth10{padding-left: 225px !important}
.CategoryList .Depth11{padding-left: 250px !important}
.CategoryList .Depth12{padding-left: 275px !important}
.Box.RecentUsers{float: left}
.Icons a{display: block;margin: 0 2px 2px 0;float: left}
.Icons img{display: block;height: 44px;width: 44px;overflow: hidden;background: #c4cde0;color: #c4cde0;text-indent: 50px}
#Content .BoxNewDiscussion{display: none}
.PageControls{margin: 5px 0;min-height: 24px}
.SearchForm{margin: 20px auto}
.SearchForm .InputBox{width: 100%;box-sizing: border-box;font-size: 14px;padding: 6px 25px 6px 8px;border-radius: 0.35ex;border: solid 1px #bbb}
.SearchForm .SiteSearch{max-width: 600px;margin: 0}
.SearchForm .SiteSearch .Button{top: 8px;right: 6px}
.Empty{margin: 10px 0}
.DataList .Item, .NarrowList .Item{margin: 0;padding: 8px;border: 0 solid #ddd;border: 0 solid rgba(0, 0, 0, 0.1);border-bottom-width: 1px;position: relative}
.DataList .Item .Item{border: none}
.Item-Icon{float: left;margin: 0 10px 10px 0}
.Item h2, .Item h3, .Item h4, .Item h5{margin: 0}
#latest{float: left;margin: -10px}
.DataList .Title{font-size: 14px;display: block;font-weight: bold;margin: 0}
.ItemDiscussion .Meta, .DataList .Meta{font-size: 11px;color: #70727c}
.MItem{margin-left: 8px;margin-right: 8px;white-space: nowrap}
.MItem:first-child{margin-left: 0}
.MItem:last-child{margin-right: 0}
.CommentInfo{line-height: 1.5}
.Item .AuthorInfo{font-size: 11px}
.DataList .Excerpt{font-size: 12px;line-height: 1.4;margin: 5px 0}
.DataList .Excerpt p{display: inline;padding: 0}
.HasNew{border-radius: 2px;background: #ff0;color: #000;font-size: 9px;font-weight: bold;padding: 3px;line-height: 1;white-space: nowrap}
.JustNew{display: none}
.Item.Read{background: #f3f3f3;-ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=90)";filter: alpha(opacity=90);opacity: 0.9}
.Item.Read:hover{-ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=100)";filter: alpha(opacity=100);opacity: 1}
.Item.Read .Title, .Item.Read .BlockTitle{font-weight: normal}
.Item.Checked{background: #ffc}
.Item.Open{z-index: 200;-ms-filter: "progid:DXImageTransform.Microsoft.Alpha(enabled=false)" !important;filter: alpha(enabled=false) !important;opacity: 1 !important}
.DataList a.Delete{border-radius: 0;color: #333;display: block;height: 14px;margin: 0;padding: 2px 4px;width: auto;font-family: arial;font-size: 16px;font-weight: bold;line-height: 1;visibility: hidden}
.DataList a.Delete:hover{text-decoration: none;border: none;background: #333;color: #fff;visibility: visible}
.Item:hover a.Delete{visibility: visible}
.DataList .Unfollow{background: #eee}
.DataList .Unfollow a{color: #888}
.Item .Inset{border-top: 1px solid #bec8cc;padding: 5px 0}
.Item .Author a{font-size: 15px;font-weight: bold}
.Condensed .Title, .Condensed a.Title{display: inline;padding: 0}
.Condensed .Excerpt{display: inline}
.PopList .Item{padding: 4px;position: relative;overflow: hidden;border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1)}
.PopList .Item[rel]{cursor: pointer}
.PopList .ItemContent{margin: 0 0 0 48px;line-height: 1.4}
.PopList .Meta{color: #777;font-size: 80%}
.PopList .Center{padding: 0}
.PopList .Center a{display: block;padding: 4px 0}
.PopList .Item:hover{background: #eee;background: rgba(0, 0, 0, 0.03)}
.PopList .Item.Title:hover{background: inherit}
.PopList .Item.Title{font-size: 12px;padding: 2px 4px}
.PopList .Item.Title a{float: right;font-size: 11px}
.PopList .Empty{border: none}
.MeAction .AuthorAction{display: inline;margin: 0 6px;font-size: 15px;font-weight: bold}
.MeAction .Item-Header{margin-bottom: 8px}
.MeAction .Message{display: none}
.Hero{background: #f7f7f7;background: rgba(0, 0, 0, 0.03);padding: 20px;margin: 10px 0 20px;border-radius: 6px}
.Hero h3{font-size: 24px;font-weight: normal}
.ChildCategoryList{overflow: hidden;margin-bottom: 8px}
.ChildCategoryList .Item{float: left;width: 50%;padding: 0}
.ChildCategoryList .Item:nth-child(odd){clear: left}
.ChildCategoryList .ItemContent{padding: 8px 0 0}
.Activities li.HasPhoto .Title{padding: 0}
.Activities a.Title, .Activities .Title, .Activities .Title a{font-size: 14px}
.Activities li.Condensed .Excerpt{color: #000;font-size: 13px}
.Activities ul.DataList{margin-left: 50px}
.Activities .ItemContent{margin: 0 0 0 53px}
.Activities .ActivityComments .ItemContent{margin: 0 0 0 42px}
.Activities .DataList li{background: #f3f3f3;background: rgba(0, 0, 0, 0.05);margin-bottom: 2px;padding: 6px}
.Activities .DataList a.Title, .Activities .DataList .Title, .Activities .DataList .Title a, .Activities .DataList .Excerpt p{font-size: 13px;line-height: 1}
.Activities .DataList .Photo img{height: 32px;width: 32px}
.Activities a.CommentLink, .Activities a.CommentLink:hover{font-size: 12px;cursor: text;background: #fff;color: #bbb !important;padding: 5px;text-decoration: none;border: 1px solid #aaa;display: block;line-height: 100%;font-weight: normal}
.Author .PhotoWrap{margin: 0 10px 4px 0;float: left}
.Popup .Preview{padding: 8px;margin: 0}
body.Post .Popup a.Close{color: #1e79a7}
.Message{line-height: 1.7;font-size: 100%;word-wrap: break-word;margin-top: 5px}
.Message h1, .Message h2, .Message h3, .Message p, .Message .P{margin: 10px 0}
blockquote{margin: 1em 0 1em 40px}
.emoji{margin-top: -2px;margin-bottom: -3px}
blockquote.Quote, blockquote.UserQuote{padding: 1ex 16px;margin: 1em 0;background: #f3f3f3;background: rgba(0, 0, 0, 0.05);border-left: 4px solid #eee;border-left: 4px solid rgba(0, 0, 0, 0.1);min-width: 200px;overflow-y: initial}
.Message small{font-size: 11px;color: #777}
.EmbeddedContent{overflow: hidden}
.Message img.LeftAlign, img.LeftAlign{float: left;margin: 0 10px 5px 0;max-width: 300px}
.Message dt{font-weight: bold;margin: 10px 0 4px}
.Message dd{margin-left: 30px}
.Message dd > p{margin-top: 4px}
.Message li{margin: 5px 0}
.ClearFix{clear: both}
.codeBlock, code, pre{background: #ff9;padding: 4px 8px;font-family: monospace;overflow: auto;border: 1px solid #eec}
.code, code{white-space: pre-wrap}
.codeBlock, pre{display: block;margin: 1em 0;white-space: pre}
pre code{border: none;padding: 0;white-space: pre}
mark{padding: 0 2px;color: inherit;background: #ff6}
.Message strong, .Message b{font-weight: bold}
.Message em, .Message i{font-style: oblique}
.Message ul, .Message ol{margin: 1em 0 1em 3em}
.Message ol li{list-style: decimal !important}
.Message ul li{list-style: disc !important}
.Message img{max-width: 100%}
.Message td, .Message th{padding: 0.5em}
.ChildCategories{border-top: 1px dotted #ddd;display: block}
.DataList .Meta .RSS{margin-right: 6px}
.Meta .RSS img{vertical-align: text-bottom}
.CategoryHeading .ItemContent{font-weight: bold;font-size: 14px}
.RssButton{display: inline-block;background: url("https://lowendtalk.com/applications/dashboard/design/images/rss.gif") no-repeat center center;height: 16px;width: 16px;vertical-align: bottom;color: transparent;overflow: hidden;text-indent: -100px}
.DataTable .RssButton{float: right}
a.ChangePicture{position: absolute;background: #333;background: rgba(0, 0, 0, 0.7);color: #fff;font-size: 11px;padding: 10px 0;width: 100%;display: none;text-align: center}
.PhotoWrap:hover a.ChangePicture{display: block}
a.ChangePicture:hover{color: #fff;text-decoration: underline}
.ProfileOptions{float: right;position: relative}
div.Popup .SmallPopup h1{display: none}
body.Profile.EditMode #Content form{padding: 10px 20px 20px;background: #f3f3f3;background: rgba(0, 0, 0, 0.05)}
table.PreferenceGroup, #Form_Invitation table{width: 100%;border-collapse: collapse;margin: 10px 0}
table.PreferenceGroup th, table.PreferenceGroup td, #Form_Invitation th, #Form_Invitation td{padding: 2px 6px;border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1)}
table.PreferenceGroup th, #Form_Invitation table th{font-weight: bold;text-align: left}
.Preferences h3{margin: 0;padding: 10px 0 4px !important}
.ContentColumn .About h2{display: none}
dl.About dt, dl.About dd{padding: 0;margin: 0;float: none;font-size: 11px;line-height: 14px;display: inline}
dl.About dt{color: #666;background: url("https://i.vgy.me/sRJTcT.png") 2px -139px no-repeat transparent;padding-left: 14px}
dl.About dt.Name{background-position: 0 -26px}
dl.About dt.Email{background-position: 0 -53px}
dl.About dt.Joined, dl.About dt.LastActive{background-position: 0 3px}
dl.About dt.Roles{background-position: 1px -81px}
dl.About dt.Posts{background-position: 0 -113px}
dl.About dd{padding: 0 8px 0 0}
.Invitations.DataTable{margin: 15px 0}
.Invitations.DataTable th{text-align: left}
.Invitations.DataTable th{padding: 4px;border-bottom: 1px solid #eee;border-bottom: 1px solid rgba(0, 0, 0, 0.1);vertical-align: top}
.Invitations th.InviteMeta{width: 20%}
.InviteForm{margin: 5px 0}
.InviteForm label{display: block}
.Popup .CurrentPicture{display: none}
.CurrentPicture table, form.Thumbnail table{width: 100%}
.CurrentPicture table td, form.Thumbnail table td{width: 50%;font-weight: normal;vertical-align: top;padding-right: 10px}
.CurrentPicture table thead td, form.Thumbnail table thead td{font-weight: bold}
form.Thumbnail .Warning{margin-bottom: 20px}
.Preview{background: #fff;color: #000;padding: 4px;min-height: 100px}
.EditCommentForm .Buttons, .CommentForm .Buttons{position: relative;text-align: right;margin: 0;padding: 6px 0}
.CommentForm .WriteButton, .CommentForm .PreviewButton, .CommentForm .DraftButton{margin: 0 6px}
.Form-Header .Username{display: none}
.Form-Header .Author .PhotoWrap{margin: 10px 0 0 10px}
.EditCommentForm .FormWrapper{padding: 10px}
.CommentForm .FormWrapper{padding: 10px 10px 10px 60px}
.EditCommentForm textarea.TextBox, .CommentForm textarea.TextBox{min-height: 50px;height: 50px}
.EditCommentForm{margin: 10px 0}
.Popup .Info{margin-top: 10px}
.Overlay{position: absolute;top: 0;left: 0;width: 100%;height: 100%;z-index: 998;background-color: rgba(0, 0, 0, 0.2)}
.MSIE .Overlay{background: gray;filter: alpha(opacity=0);position: static}
div.Popup{position: absolute;width: 100%;top: 0;left: 0;text-align: center}
div.Popup .Border{margin: 0 auto;text-align: left;position: relative;width: 600px;max-width: 100vw;display: inline-block}
div.Popup .Body{background: #fff;padding: 10px}
div.Popup .Loading{text-align: center}
div.Popup h1{margin-top: 0}
a.Close{position: absolute;top: 16px;right: 20px;line-height: 1;color: #000;cursor: pointer;font-family: arial;font-size: 22px;font-weight: bold;padding: 0}
div.Popup .Footer{border: none;background: none;padding: 0;margin: 0;text-align: right}
div.Popup h3{font-size: 120%;font-weight: bold;padding: 20px 0 10px}
div.Popup p{padding: 6px 10px 10px}
div.Popup .Legal p{padding: 6px 0 10px}
div.Popup small{font-size: 11px}
div.Popup form p, div.Popup .userContent p{padding: 0}
body.Profile.EditMode ul li label, div.Popup form ul li label{display: block;font-size: 14px;font-weight: bold;margin: 10px 0 0}
body.Entry form ul li.Gender label.RadioLabel, body.Profile.EditMode ul li.Gender label.RadioLabel, div.Popup form ul li.Gender label.RadioLabel{display: inline;padding-right: 20px}
li.Gender{margin-bottom: 10px}
body.Profile.EditMode ul li label.RadioLabel, body.Profile.EditMode ul li label.CheckBoxLabel, div.Popup form ul li label.RadioLabel, div.Popup form ul li label.CheckBoxLabel{font-weight: normal}
body.Profile.EditMode .Warning{margin: 10px 0}
div.Popup form ul li label.RadioLabel{font-size: 12px}
.AjaxError{white-space: pre;overflow: auto;padding: 10px}
.Legal h3{padding: 0;margin: 20px 0 0;font-size: 120%;font-weight: bold}
.Legal ol{list-style-position: outside;list-style-type: decimal;margin: 0 30px 10px}
.Legal ul{list-style-position: outside;list-style-type: disc;margin: 0 30px 10px}
.Legal li{padding: 5px 0}
.Legal strong{font-weight: bold}
#Foot{clear: both;text-align: center;margin: 20px 0 0;padding: 4px 9px;font-size: 13px;color: #ddd;line-height: 1}
#Foot a{color: #ccc}
#Foot a:hover{color: #aaa}
.PoweredByVanilla{display: inline-block;height: 33px;width: 70px;background: url("https://lowendtalk.com/applications/dashboard/design/images/vanilla-forums-dark-bg-70x33.png") center center no-repeat;background: url("https://lowendtalk.com/applications/dashboard/design/images/vanilla-forums-light-bg-70x33.png") center center no-repeat;line-height: 999px;color: transparent;overflow: hidden;font-size: 0}
.Tag{background: #777;border-radius: 2px;color: #fff;padding: 1px 4px;line-height: 14px}
.Tag a{color: #fff}
.Tag.Closed{background: #555}
.Tag.Category{background: #f0f0f0;font-weight: normal}
.Tag.Category a{color: #000}
.Tag.Tag-Banned{background-color: #c70028}
.Discussion .PageTitle h1{font-size: 24px;line-height: 1.2}
.ItemDiscussion{margin-bottom: 12px;padding: 8px}
.ItemDiscussion .Message{margin-bottom: 5px;font-size: 110%}
.DiscussionHeader{margin: 5px 0 10px}
.BeforeCommentHeading{float: right}
.DataTable{width: 100%;table-layout: fixed}
.DataTable td{padding: 4px;border-bottom: 1px solid #ddd;border-bottom: 1px solid rgba(0, 0, 0, 0.1);vertical-align: top}
.DataTable thead td, .DataTable thead th{font-weight: bold;vertical-align: bottom}
.CheckBoxColumn{width: 24px}
.DataTable .BlockColumn{width: 25%}
tbody .BlockColumn{padding: 8px 4px}
.DataTable .BlockColumn-User{width: 15%}
td.BigCount{width: 90px;text-align: center;font-weight: bold}
.DiscussionsTable td.BigCount{width: 70px}
tbody td.BigCount{font-size: 16px;padding: 8px 4px}
.DataTable .Meta, .DataTable .MItem{font-size: 11px}
.DataTable .Title{font-size: 13px;font-weight: bold}
td.Opts{white-space: nowrap;text-align: right;width: 1px}
.MiniPager{display: inline-block;margin-left: 3px;font-size: 11px;color: #333}
.MiniPager a, .MiniPager span{margin: 0 1px}
tr.CategoryHeading td{font-weight: bold;background: #f7f7f7;background: rgba(0, 0, 0, 0.03)}
.CategoryTable .ChildCategories{font-size: 11px}
.DiscussionSorter{float: right;margin-right: 24px;font-size: 11px}
.DiscussionSorter:hover{cursor: pointer;background: #f3f3f3}
.DiscussionSorter .MenuItems{padding: 0;width: 130px;border-top: none;border-radius: 0}
.DiscussionSorter .Selected{padding: 0 0 0 15px;display: inline-block;width: 115px;border: 1px solid transparent;border-bottom: none}
.DiscussionSorter .Open .Selected{border: 1px solid #999;border-bottom: none}
.DiscussionSorter .SpMenu{background-position: -32px -20px;height: 8px;width: 12px;margin-top: 8px}
.DiscussionSorter .Flyout:before, .DiscussionSorter .Flyout:after{border: none}
.DiscussionSorter .ToggleFlyout .Flyout{top: 18px}
.Block{line-height: 1}
.BlockTitle{display: block;font-weight: bold;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;padding-bottom: 3px;font-size: 12px}
.Block .PhotoWrap{float: left;margin: 0 5px 0 0}
.Block .MItem{font-size: 10px;margin: 0}
.SpNewConversation, .SpAskQuestion, .SpNewPoll, .SpNewDiscussion{display: inline-block;height: 16px;width: 16px;background: url("https://i.vgy.me/NqIq2T.png") 0 -68px no-repeat;margin: 0 5px 2px 0;vertical-align: middle}
.SpNewConversation{background-position: -64px -68px}
.SpAskQuestion{background-position: -48px -68px}
.SpNewPoll{background-position: -32px -68px}
.SpRSS{background: url("https://i.vgy.me/NqIq2T.png") no-repeat -27px -46px transparent;display: inline-block;height: 14px;vertical-align: middle;width: 14px}
.DiscussionForm label{font-size: 14px;font-weight: bold;color: #666}
.FormWrapper{background: #f7f7f7;background: rgba(0, 0, 0, 0.03);margin: 0;padding: 20px}
.FormWrapper-Condensed{padding: 10px}
.FormWrapper-Condensed .Buttons{text-align: right}
label.B{font-weight: bold}
.DiscussionForm textarea{width: 100%;height: 100px;min-height: 100px;margin: 0 0 6px}
.DiscussionForm .Category, .DiscussionForm input.InputBox{width: 100%;margin-bottom: 10px}
.DiscussionForm .Category label{padding: 0 8px 0 0}
.DiscussionForm .PostOptions li{display: inline;padding: 0 8px 0 0}
.DiscussionForm .PostOptions label{display: inline;font-weight: normal;font-size: 95%}
.FormWrapper.StructuredForm{padding-top: 5px}
.StructuredForm label{font-weight: bold;font-size: 14px;display: block}
.StructuredForm .P{margin: 15px 0}
.StructuredForm label.RadioLabel, .StructuredForm label.CheckBoxLabel, .StructuredForm label.Unstyled{font-size: 100%;font-weight: normal}
.StructuredForm input.hasDatepicker, .StructuredForm input.hasDatepicker:focus{background-image: url("https://lowendtalk.com/applications/dashboard/design/images/calendar.png");background-repeat: no-repeat;background-position: center right;padding-right: 24px}
.List.Inline{display: inline}
.List.Inline *{line-height: 16px}
textarea.MultiComplete{width: 100%;height: 20px;text-align: left}
#Panel input.InputBox, .AddPeople textarea.MultiComplete{width: 100%;margin-bottom: 2px}
.AddPeople form div{text-align: right}
.ac_results{padding: 0;border: 1px solid #d7d8da;border-top: 0;background-color: #fff;overflow: hidden;z-index: 99999}
.ac_results ul{width: 100%;list-style-position: outside;list-style: none;padding: 0;margin: 0}
.ac_results li{margin: 0;padding: 5px;cursor: default;display: block;font-size: 12px;line-height: 16px;overflow: hidden;border-bottom: 1px solid #d7d8da;text-align: left}
.ac_lastitem{border-bottom: 0 !important}
.ac_results strong{font-weight: bold;background: #c7e2ff}
.ac_over strong{font-weight: bold;background: #216ebf}
.ac_over{background: #004d9f;color: #fff}
.AddPeople h4{border-bottom: 0}
#ConversationForm label{display: block;text-align: left;color: #666;font-size: 14px;font-weight: bold}
#ConversationForm .TextBox{width: 100%;height: 100px;min-height: 100px;margin: 8px 0 6px}
body.Conversations a.Cancel{margin-left: 20px}
.UploadProgress{margin: 10px 0;background: url("https://lowendtalk.com/applications/dashboard/design/images/upload-progress-back.gif") repeat;width: 200px;z-index: 0;color: #fff;text-shadow: 0 1px 1px #333;border: 1px solid #0c3c7e;border-radius: 2px}
.UploadProgress div{padding: 2px 0}
.UploadProgress div strong{font-weight: bold}
.UploadProgress .Foreground, .UploadProgress .Background{position: absolute}
.UploadProgress .Background{width: 0;background: url("https://lowendtalk.com/applications/dashboard/design/images/upload-bg.gif") repeat;z-index: 1}
.UploadProgress .Foreground{text-indent: 6px;overflow: visible;white-space: nowrap;z-index: 2}
.Border{border-radius: 8px;background: #ddd;background: rgba(82, 82, 82, 0.7);padding: 10px}
ul.Tabs{border-bottom: 1px solid #aaa;text-align: left;padding-left: 4px}
ul.Tabs li{display: inline-block}
ul.Tabs li a{display: inline-block;margin-left: 4px;border: 1px solid #aaa;border-width: 1px 1px 0 1px;border-radius: 3px 3px 0 0;background: #eee;color: #888;position: relative;top: 1px;padding: 2px 8px 1px}
ul.Tabs li a:hover{background: #f5f5f5;color: #444}
ul.Tabs li a.Active{padding: 2px 8px;background: #fff;color: #000}
ul.Tabs li a.EntryTabFor_password{padding-left: 22px;background-image: url("https://lowendtalk.com/applications/dashboard/design/images/icon.png");background-position: 3px 4px;background-repeat: no-repeat}
body.Entry form ul li label{font-size: 14px;font-weight: bold;padding: 6px 0 0;display: block}
body.Entry form ul li label.CheckBoxLabel, body.Entry form ul li label.RadioLabel{font-size: 12px;font-weight: normal;width: auto}
span.Incorrect{display: block;color: #f00}
.SingleEntryMethod{margin: 0 auto}
.MultipleEntryMethods{margin: 0 auto;overflow: hidden}
.MultipleEntryMethods .MainForm{float: left;width: 300px}
.MultipleEntryMethods .Methods{padding: 0 15px 5px;line-height: 1;margin-left: 300px}
body#dashboard_entry_password #Content input.Password, body#dashboard_entry_signin #Content input.Password, body#dashboard_entry_index #Content input.Password, .SignInPopup input.Password{width: 180px}
.PasswordStrength{position: relative;margin-top: 2px;padding-right: 8px;margin-bottom: 4px;height: 10px}
.PasswordStrength .Background{height: 4px;background-color: #e8e8e8;width: 100%;position: absolute;left: 0}
.PasswordStrength .Strength{height: 4px;background-color: #c81818;width: 0;position: absolute;left: 0}
.PasswordStrength .Separator{height: 4px;width: 2px;background-color: #fff;position: absolute;left: 0}
.PasswordStrength .StrengthText{padding-top: 2px;text-align: right;font-size: 12px;margin-right: -8px}
.PasswordStrength.Score-0 .Strength{width: 0}
.PasswordStrength.Score-0 .StrengthText{color: #888}
.PasswordStrength.Score-1 .Strength{background-color: #c81818;width: 20%}
.PasswordStrength.Score-1 .StrengthText{color: #c81818}
.PasswordStrength.Score-2 .Strength{background-color: #ff891d;width: 40%}
.PasswordStrength.Score-2 .StrengthText{color: #ff891d}
.PasswordStrength.Score-3 .Strength{background-color: #ffac1d;width: 60%}
.PasswordStrength.Score-3 .StrengthText{color: #ffac1d}
.PasswordStrength.Score-4 .Strength{background-color: #a6C060;width: 80%}
.PasswordStrength.Score-4 .StrengthText{color: #a6C060}
.PasswordStrength.Score-5 .Strength{background-color: #27b30f;width: 100%}
.PasswordStrength.Score-5 .StrengthText{color: #27b30f}
a.ForgotPassword{margin-left: 10px}
li.Buttons div a.ForgotPassword{margin: 0}
body#dashboard_entry_password ul li label.CheckBoxLabel, body#dashboard_entry_signin ul li label.CheckBoxLabel, body#dashboard_entry_index ul li label.CheckBoxLabel, .SignInPopup ul li label.CheckBoxLabel{display: inline;font-size: 12px;font-weight: normal;margin: 10px 0 0 10px}
.SignInPopup li.Buttons, body.Entry li.Buttons{text-align: left;padding: 0 0 10px}
.Methods .Method{margin: 5px 0}
.MainForm .InputBox{max-width: 250px}
body#dashboard_entry_handshake #Content{width: 720px}
body#dashboard_entry_handshake #Content form{padding: 20px 30px 26px}
body#dashboard_entry_handshake ul.NewAccount{float: left;width: 315px;margin-right: 44px;border-right: 1px solid #a5d0e7}
body#dashboard_entry_handshake ul.LinkAccount{margin-left: 315px}
ul.NewAccount h2, ul.LinkAccount h2{padding-left: 36px !important;background: url("https://lowendtalk.com/applications/dashboard/design/images/dashboard-sprites.png") 0 -542px no-repeat}
ul.LinkAccount h2{padding-left: 84px !important;background-position: 45px -296px}
body#dashboard_entry_handshake .Info{border: 1px solid #a5d0e7;background: #d3f0ff;color: #02475a}
body#dashboard_entry_handshake #Content h2{border: none;color: #02475a;font-size: 140%;font-weight: bold;padding: 6px 0;margin: 0;text-align: left}
body#dashboard_entry_leave p{margin: 0;padding: 20px 10px}
body#dashboard_entry_leave p.Leaving{background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") left center no-repeat;margin: 0 0 0 14px;padding: 20px 0 20px 50px}
.Connect form ul li#ConnectPassword label, .SignInPopup form ul li#ConnectPassword label{padding: 10px 0 0}
.FinePrint{font-size: 11px;color: #777}
.Errors{text-align: left;position: inherit;top: auto;left: auto;z-index: auto;margin: 0 0 10px !important}
* html .Errors{position: inherit;width: auto;top: auto;left: auto;overflow: auto}
.Errors ul{border: 1px solid #a00 !important;background: #d50a0a !important;padding: 6px 10px;display: block;border-radius: 2px}
.Errors a{color: #fff;text-decoration: underline}
.Errors ul li{color: #fff !important;background: #d50a0a !important;text-align: left}
div.Popup .Errors ul{display: block;border-radius: 2px;border: 1px solid #a00 !important}
div.Popup .Errors{text-align: left;position: inherit;top: auto;left: auto;z-index: auto;margin: 10px 0 !important}
.Errors pre{margin: 10px 0 5px;padding: 4px 8px;display: block;border-radius: 2px;white-space: pre;overflow: auto}
.Errors pre, .Errors pre *{background: #ffa !important;font-size: 12px !important;font-weight: normal !important;font-family: monospace !important;text-shadow: none !important;color: #333 !important;line-height: 1.4 !important}
.Errors pre *{margin: 0 !important;padding: 0 !important}
.InformMessages{text-align: left;position: fixed;top: auto;bottom: 0;left: 0;z-index: 200;margin: 0;padding: 0;list-style: none;font-size: 12px;display: block;width: auto}
* html .InformMessages{position: absolute;top: auto;margin-left: 10px;overflow: visible}
.InformWrapper{display: block;margin: 10px}
.InformMessages .InformMessage{color: #fff !important;text-shadow: 0 1px 1px #000;text-align: left !important;border-radius: 2px;background: #000 !important;background: rgba(0, 0, 0, 0.7) !important;border: none !important;width: auto;max-width: 400px;padding: 9px 14px 8px;display: -moz-inline-stack;display: inline-block;zoom: 1;position: relative;line-height: 1.6}
.InformMessages .InformMessage:hover{background: #333;background: rgba(0, 0, 0, 0.8) !important}
.InformMessages .InformMessage a{color: #aff}
.InformMessages .InformMessage a:hover{color: #cff;text-decoration: underline}
.InformMessages .InformMessage strong{font-weight: bold}
.InformMessages .InformMessage a.Close{border: none;background: transparent;border-top-right-radius: 2px;color: #ddd;font-size: 14px;text-align: center;display: none;height: 12px;width: 12px;line-height: 1;text-decoration: none;position: absolute;top: 0;right: 0}
.InformMessages .InformMessage a.Close span{display: inline}
.InformMessages .InformMessage a.Close:hover{background: #000;color: #fff}
.InformMessages .InformMessage:hover a.Close{display: block}
@media only screen and (device-width: 768px), only screen and (max-device-width: 480px){.InformMessages .InformMessage a.Close{color: #fff;display: block}
.Item .OptionsTitle{visibility: visible}}
@media (max-width: 500px){.InformMessages{width: 100%}
.InformWrapper{margin: 5px}
.InformMessages .InformMessage{display: block;max-width: inherit}}
.InformMessages .Actions a{margin-right: 4px}
.InformMessages .Actions a:last-child{margin-right: 0}
.InformMessages .Actions a.CancelAction{color: #aaa}
.InformMessages .InformWrapper.HasIcon .InformMessage{padding-left: 42px !important;min-height: 20px}
.InformMessages .InformWrapper.HasSprite .InformMessage{padding-left: 40px !important}
.InformMessages .InformMessage a.Icon{display: block;position: absolute;top: 5px;left: 5px;height: 28px;width: 28px}
.InformMessages .InformMessage a.Icon img{height: 28px;width: 28px}
span.InformSprite{background: url("https://lowendtalk.com/applications/dashboard/design/images/inform-sprites.png") -9px -9px no-repeat;display: block;position: absolute;top: 4px;left: 5px;height: 30px;width: 30px}
span.InformSprite.Refresh{background-position: -9px -9px}
span.InformSprite.Recycle{background-position: -57px -9px}
span.InformSprite.Infinity{background-position: -105px -9px}
span.InformSprite.Squiggle{background-position: -153px -9px}
span.InformSprite.Random{background-position: -200px -9px}
span.InformSprite.Magnify{background-position: -250px -9px}
span.InformSprite.Location{background-position: -298px -9px}
span.InformSprite.Bubble{background-position: -346px -9px}
span.InformSprite.ElipsisBubble{background-position: -394px -9px}
span.InformSprite.Plus{background-position: -442px -9px}
span.InformSprite.Time{background-position: -9px -57px}
span.InformSprite.Eye{background-position: -57px -57px}
span.InformSprite.Target{background-position: -105px -57px}
span.InformSprite.Redflag{background-position: -153px -57px}
span.InformSprite.Flags{background-position: -200px -57px}
span.InformSprite.Graph{background-position: -250px -57px}
span.InformSprite.Chart{background-position: -298px -57px}
span.InformSprite.Envelope{background-position: -346px -57px}
span.InformSprite.Gear{background-position: -394px -57px}
span.InformSprite.Gears{background-position: -442px -57px}
span.InformSprite.Skull{background-position: -9px -106px}
span.InformSprite.SkullBones{background-position: -57px -106px}
span.InformSprite.Bird{background-position: -105px -106px}
span.InformSprite.Present{background-position: -153px -106px}
span.InformSprite.Thundercloud{background-position: -200px -106px}
span.InformSprite.Bandaid{background-position: -250px -106px}
span.InformSprite.Saturn{background-position: -298px -106px}
span.InformSprite.Star{background-position: -346px -106px}
span.InformSprite.Heart{background-position: -394px -106px}
span.InformSprite.Key{background-position: -442px -106px}
span.InformSprite.Ipod{background-position: -9px -152px}
span.InformSprite.Iphone{background-position: -57px -152px}
span.InformSprite.Cabinet{background-position: -105px -152px}
span.InformSprite.Coffee{background-position: -153px -152px}
span.InformSprite.Briefcase{background-position: -200px -152px}
span.InformSprite.Toolcase{background-position: -250px -152px}
span.InformSprite.Suitcase{background-position: -298px -152px}
span.InformSprite.Airplane{background-position: -346px -152px}
span.InformSprite.Spraypaint{background-position: -394px -152px}
span.InformSprite.MailInbox{background-position: -442px -154px}
span.InformSprite.WallPicture{background-position: -9px -200px}
span.InformSprite.Photos{background-position: -57px -200px}
span.InformSprite.FilmRoll{background-position: -105px -200px}
span.InformSprite.Drawer{background-position: -153px -200px}
span.InformSprite.FilmStrip{background-position: -200px -200px}
span.InformSprite.FilmStrip2{background-position: -250px -200px}
span.InformSprite.Gas{background-position: -298px -200px}
span.InformSprite.Cutlery{background-position: -346px -200px}
span.InformSprite.Battery{background-position: -394px -200px}
span.InformSprite.Beaker{background-position: -442px -200px}
span.InformSprite.Outlet{background-position: -9px -250px}
span.InformSprite.Pinetree{background-position: -57px -250px}
span.InformSprite.House{background-position: -105px -250px}
span.InformSprite.Padlock{background-position: -153px -250px}
span.InformSprite.Network{background-position: -200px -250px}
span.InformSprite.Cloud{background-position: -250px -250px}
span.InformSprite.Download{background-position: -298px -250px}
span.InformSprite.BookmarkRibbon{background-position: -346px -250px}
span.InformSprite.Flag{background-position: -394px -250px}
span.InformSprite.Signpost{background-position: -442px -250px}
span.InformSprite.Brightness{background-position: -9px -298px}
span.InformSprite.Contrast{background-position: -57px -298px}
span.InformSprite.Runner{background-position: -105px -298px}
span.InformSprite.Zap{background-position: -153px -298px}
span.InformSprite.MusicNote{background-position: -200px -298px}
span.InformSprite.Microphone{background-position: -250px -298px}
span.InformSprite.Tshirt{background-position: -298px -298px}
span.InformSprite.Paperclip{background-position: -346px -298px}
span.InformSprite.Monitor{background-position: -394px -298px}
span.InformSprite.Tv{background-position: -442px -297px}
span.InformSprite.Compass{background-position: -9px -346px}
span.InformSprite.Pin{background-position: -57px -346px}
span.InformSprite.Radar{background-position: -105px -346px}
span.InformSprite.Location{background-position: -153px -346px}
span.InformSprite.Telephone{background-position: -200px -346px}
span.InformSprite.Baby{background-position: -250px -346px}
span.InformSprite.Ekg{background-position: -298px -346px}
span.InformSprite.Stopwatch{background-position: -346px -346px}
span.InformSprite.MedicalBag{background-position: -394px -346px}
span.InformSprite.ShoppingCart{background-position: -442px -346px}
span.InformSprite.Dashboard{background-position: -9px -393px}
span.InformSprite.Dogpaw{background-position: -57px -393px}
span.InformSprite.Calendar{background-position: -105px -393px}
span.InformSprite.Lightbulb{background-position: -153px -393px}
span.InformSprite.Trophy{background-position: -200px -393px}
span.InformSprite.Camera{background-position: -250px -393px}
span.InformSprite.Wineglass{background-position: -298px -393px}
span.InformSprite.Beerglass{background-position: -346px -391px}
span.InformSprite.Dumbbells{background-position: -394px -393px}
span.InformSprite.Buoy{background-position: -442px -393px}
span.InformSprite.Beaker2{background-position: -9px -440px}
span.InformSprite.Testtube{background-position: -57px -440px}
span.InformSprite.Thermometer{background-position: -105px -440px}
span.InformSprite.Pill{background-position: -153px -440px}
span.InformSprite.Equalizer{background-position: -200px -440px}
span.InformSprite.Book{background-position: -250px -440px}
span.InformSprite.Puzzle{background-position: -298px -440px}
span.InformSprite.Palette{background-position: -346px -440px}
span.InformSprite.Umbrella{background-position: -394px -440px}
span.InformSprite.CoffeeCup{background-position: -442px -440px}
span.InformSprite.Gameplan{background-position: -9px -490px}
span.InformSprite.Walk{background-position: -57px -490px}
span.InformSprite.Map{background-position: -105px -490px}
span.InformSprite.IndexCards{background-position: -153px -490px}
span.InformSprite.Piano{background-position: -200px -490px}
span.InformSprite.Sliders{background-position: -250px -490px}
span.InformSprite.Widescreen{background-position: -298px -490px}
span.InformSprite.Badge{background-position: -346px -490px}
span.InformSprite.Chicken{background-position: -394px -490px}
span.InformSprite.Bug{background-position: -442px -490px}
span.InformSprite.SingleUser{background-position: -9px -539px}
span.InformSprite.Group{background-position: -57px -537px}
span.InformSprite.Navigation{background-position: -105px -537px}
span.InformSprite.Balloon{background-position: -153px -537px}
span.InformSprite.Bowandarrow{background-position: -200px -537px}
span.InformSprite.Controller{background-position: -250px -537px}
span.InformSprite.Check{background-position: -298px -537px}
span.InformSprite.Hanger{background-position: -346px -537px}
span.InformSprite.Piggybank{background-position: -394px -537px}
span.InformSprite.Headphones{background-position: -442px -537px}
span.InformSprite.Landscape{background-position: -9px -586px}
span.InformSprite.Stats{background-position: -57px -586px}
span.InformSprite.Idcard{background-position: -105px -586px}
span.InformSprite.Bullhorn{background-position: -153px -586px}
span.InformSprite.Food{background-position: -200px -586px}
span.InformSprite.Moon{background-position: -250px -586px}
span.InformSprite.Sock{background-position: -298px -586px}
span.InformSprite.Bone{background-position: -346px -586px}
span.InformSprite.Golf{background-position: -394px -586px}
span.InformSprite.Dice{background-position: -442px -586px}
.Sprite16{background: url("https://i.vgy.me/NqIq2T.png") 0 0 no-repeat;display: inline-block;height: 16px;width: 16px;vertical-align: top}
.SpDashboard, .SpOptions, .SpCog{background-position: 0 -148px}
.SpSettings{background-position: -16px -212px}
.SpNotifications, .SpGlobe{background-position: -32px -212px}
.SpSignOut, .SpExit{background-position: -48px -212px}
.SpMarker{background-position: -64px -212px}
.SpDocuments{background-position: -80px -212px}
.SpInbox, .SpEnvelope{background-position: 0 -228px}
.SpInmail{background-position: -16px -228px}
.SpRoundBubble{background-position: -32px -228px}
.SpSquareBubble{background-position: -48px -228px}
.SpRoundBubbles{background-position: -64px -228px}
.SpSquareBubbles{background-position: -80px -228px}
.SpTag{background-position: 0 -244px}
.SpWrite{background-position: -16px -244px}
.SpLock{background-position: -32px -244px}
.SpRoundAlert{background-position: -48px -244px}
.SpTriangleAlert{background-position: -64px -244px}
.SpBookmarks, .SpStar{background-position: -80px -244px}
.SpSearch{background-position: 0 -260px}
.SpTrash{background-position: -16px -260px}
.SpUser{background-position: -32px -260px}
.SpRefresh{background-position: -48px -260px}
.SpPencil{background-position: -64px -260px}
.SpPlus{background-position: -80px -260px}
.SpDashboard, .SpCog{background-position: 0 -276px}
.SpSettings{background-position: -16px -276px}
.SpNotifications, .SpGlobe{background-position: -32px -276px}
.SpSignOut, .SpExit{background-position: -48px -276px}
.SpMarker{background-position: -64px -276px}
.SpDocuments{background-position: -80px -276px}
.SpInbox, .SpEnvelope{background-position: 0 -292px}
.SpInmail{background-position: -16px -292px}
.SpRoundBubble{background-position: -32px -292px}
.SpSquareBubble{background-position: -48px -292px}
.SpRoundBubbles{background-position: -64px -292px}
.SpSquareBubbles{background-position: -80px -292px}
.SpTag{background-position: 0 -308px}
.SpWrite{background-position: -16px -308px}
.SpLock{background-position: -32px -308px}
.SpRoundAlert{background-position: -48px -308px}
.SpTriangleAlert{background-position: -64px -308px}
.SpBookmarks, .SpStar{background-position: -80px -308px}
.SpSearch{background-position: 0 -324px}
.SpTrash{background-position: -16px -324px}
.SpUser{background-position: -32px -324px}
.SpRefresh{background-position: -48px -324px}
.SpPencil{background-position: -64px -324px}
.SpPlus{background-position: -80px -324px}
.SpDashboard, .SpCog{background-position: 0 -84px}
.SpSettings{background-position: -16px -84px}
.SpNotifications, .SpGlobe{background-position: -32px -84px}
.SpSignOut, .SpExit{background-position: -48px -84px}
.SpMarker{background-position: -64px -84px}
.SpDocuments{background-position: -80px -84px}
.SpInbox, .SpEnvelope{background-position: 0 -100px}
.SpInmail{background-position: -16px -100px}
.SpRoundBubble{background-position: -32px -100px}
.SpSquareBubble{background-position: -48px -100px}
.SpRoundBubbles{background-position: -64px -100px}
.SpSquareBubbles{background-position: -80px -100px}
.SpTag{background-position: 0 -116px}
.SpWrite{background-position: -16px -116px}
.SpLock{background-position: -32px -116px}
.SpRoundAlert{background-position: -48px -116px}
.SpTriangleAlert{background-position: -64px -116px}
.SpBookmarks, .SpStar{background-position: -80px -116px}
.SpSearch{background-position: 0 -132px}
.SpTrash{background-position: -16px -132px}
.SpUser{background-position: -32px -132px}
.SpRefresh{background-position: -48px -132px}
.SpPencil{background-position: -64px -132px}
.SpPlus{background-position: -80px -132px}
.SpDashboard, .SpCog{background-position: 0 -148px}
.SpSettings{background-position: -16px -148px}
.SpNotifications, .SpGlobe{background-position: -32px -148px}
.SpSignOut, .SpExit{background-position: -48px -148px}
.SpMarker{background-position: -64px -148px}
.SpDocuments{background-position: -80px -148px}
.SpInbox, .SpEnvelope{background-position: 0 -164px}
.SpInmail{background-position: -16px -164px}
.SpRoundBubble{background-position: -32px -164px}
.SpSquareBubble{background-position: -48px -164px}
.SpRoundBubbles{background-position: -64px -164px}
.SpSquareBubbles{background-position: -80px -164px}
.SpTag{background-position: 0 -180px}
.SpWrite{background-position: -16px -180px}
.SpLock{background-position: -32px -180px}
.SpRoundAlert{background-position: -48px -180px}
.SpTriangleAlert{background-position: -64px -180px}
.SpBookmarks, .SpStar{background-position: -80px -180px}
.SpSearch{background-position: 0 -196px}
.SpTrash{background-position: -16px -196px}
.SpUser{background-position: -32px -196px}
.SpRefresh{background-position: -48px -196px}
.SpPencil{background-position: -64px -196px}
.SpPlus{background-position: -80px -196px}
body.embed #Content{float: none;margin: 0;width: auto}
body.embed .InformMessages{display: none}
.EmbedCommentForm{padding: 0;border-top: 1px solid #fff}
.EmbedCommentForm .TextBox{width: 100%;height: 50px;min-height: 50px;padding: 3px;border-radius: 0;font-size: 12px}
.Embed .Buttons{font-size: 11px;text-align: right}
.EmbedCommentForm .Author{display: inline-block;font-size: 11px;color: #777;padding: 0 8px 0 0}
.Embed .CommentForm input.Button{font-size: 12px}
.Embed .Foot{background: none;border: none;text-align: right}
.Embed .MorePager a{background: none;border: none;padding: 0}
.Embed .MorePager a.Loading, .Embed .MorePager a.Loading:hover{text-decoration: none !important}
.Embed .Administration{display: none}
.Embed .MorePager{padding: 2px 8px 4px}
.RegardingEvent{padding: 10px;position: relative;padding-left: 38px;color: #fff !important;text-shadow: 0 1px 1px #000;text-align: left !important;border-radius: 4px;background: #000 !important;background: rgba(0, 0, 0, 0.7) !important}
.RegardingEvent span.InformSprite{top: 5px;left: 5px}
.RegardingEvent a.ReportedUser, .RegardingEvent a.ReportingUser{color: #cfecff}
.RegardingEvent .ReportedReason{padding: 5px;font-style: italic}
.RegardingEvent .RegardingTime{font-size: 9px;text-transform: uppercase;color: #b1b1b1}
.RegardingActions{position: relative;overflow: hidden;height: 100%;padding: 0 10px;margin-bottom: 10px}
.RegardingActions .ActionButton{padding: 0 5px 2px 5px;display: inline-block;margin-right: 4px;color: #fff !important;text-shadow: 0 1px 1px #000;text-align: left !important;border-bottom-right-radius: 4px;border-bottom-left-radius: 4px;background: #000 !important;background: rgba(0, 0, 0, 0.7) !important}
.RegardingActions .ActionButton a{color: #cfecff;font-size: 10px;text-transform: uppercase}
.PhotoWrap{position: relative;display: inline-block;line-height: 1}
.ProfilePhoto{height: 40px;width: 40px;vertical-align: bottom}
.ProfilePhotoSmall{height: 24px;width: 24px;vertical-align: bottom}
.ProfilePhotoMedium{height: 40px;width: 40px}
.ProfilePhotoLarge{width: 200px}
.PhotoGrid{line-height: 32px;margin: 2px -2px}
.PhotoGrid img{margin: 2px;vertical-align: text-bottom;height: 32px;width: 32px}
.PhotoGridSmall{line-height: 24px;margin: 1px -1px}
.PhotoGridSmall img{margin: 1px;vertical-align: text-bottom;height: 24px;width: 24px}
.CategoryPhoto{max-height: 64px}
.PhotoGrid .UserPicture{display: inline-block}
.PhotoGrid .UserPicture *{vertical-align: bottom}
.PhotoGrid .Username{display: inline-block;line-height: 32px}
.PhotoGridSmall .Username{line-height: 24px}
.Reactions{position: relative;font-size: 11px;line-height: 18px;margin: 15px 0 0}
.ReactButton{display: inline-block;margin: 0 2px;line-height: 18px;vertical-align: top}
.Reactions > a.React{margin: 0 10px;padding: 0}
.Reactions > a.React > .ReactSprite{margin-right: 2px}
.Flyout.Flags{top: 25px;z-index: 997}
.Reactions .FlagMenu .MenuItems .ReactButton{margin: 0;padding: 0 15px}
.SpEditProfile{background-image: url("https://i.vgy.me/oTNrzQ.png");background-position: -245px -29px}
.Handle > .SpEditProfile, .NavButton > .SpEditProfile{display: inline-block;width: 14px;height: 14px;line-height: 14px;vertical-align: top}
.ReactSprite{display: inline-block;width: 16px;height: 16px;margin-right: 0.3em;line-height: 18px;vertical-align: top;background-image: url("https://i.vgy.me/oTNrzQ.png");background-position: 16px 16px;background-repeat: no-repeat}
input + .ReactSprite{vertical-align: middle}
.ReactEverything{background-position: -197px -53px}
.ReactAwesome{background-position: -269px -6px}
.ReactFeature{background-position: -280px -60px}
.ReactFlag{background-position: -54px -52px}
.ReactInsightful{background-position: -149px -6px}
.ReactOffTopic{background-position: -173px -6px}
.ReactAbuse{background-position: -6px -52px}
.ReactSpam{background-position: -125px -6px}
.ReactTroll{background-position: -101px -6px}
.ReactPromote{background-position: -50px -29px}
.ReactDisagree{background-position: -28px -5px}
.ReactAgree{background-position: -4px -5px}
.ReactDislike{background-position: -28px -28px}
.ReactLike{background-position: -4px -31px}
.ReactDown{background-position: -220px -29px}
.ReactUp{background-position: -195px -30px}
.ReactWTF{background-position: -76px -5px}
.ReactLOL{background-position: -52px -5px}
.ReactQuote{background-position: -316px -6px}
.ReactInfraction{background-position: -100px -53px}
.ReactAccept{background-position: -6px -102px}
.ReactReject{background-position: -342px -6px}
.ReactFacebook{background-position: -29px -124px}
.ReactTwitter{background-position: -53px -124px}
.ReactGooglePlus{background-position: -77px -124px}
.ReactMessage{background-position: -101px -102px}
.ReactWarn{background-position: -222px -6px}
.MenuItems a:hover .ReactSprite, .MenuItems a:hover .Sprite{background-image: url("https://images.v-cdn.net/sprites-14-fff.png")}
.UserReactionWrap .ReactSprite{background-image: url("https://images.v-cdn.net/sprites-14-000-bordered.png")}
.ActionBlock{margin: 15px 0 5px;font-style: italic}
.Video.YouTube .VideoPlayer{display: none}
.Video.YouTube .VideoPreview{cursor: pointer;position: relative;max-width: 100%;display: inline-block;height: auto}
.Video.YouTube .VideoPreview:after{background: url("https://images.v-cdn.net/youtube-overlay-button.png") 0 -44px no-repeat transparent;position: absolute;display: block;content: "";top: 50%;left: 50%;margin-left: -30px;margin-top: -22px;height: 44px;width: 60px}
.Video.YouTube .VideoPreview:hover:after{background-position: 0 0}
.Video.YouTube .VideoPreview img{max-width: 100%;height: auto !important}
.Section-Discussion .Message iframe, .Section-BestOf iframe{max-width: 100%}
.Section-BestOf iframe{height: auto}
.Media{margin: 5px 0 10px}
.Media, .Media .Media-Body{overflow: hidden;zoom: 1}
.Media .Img{float: left;margin-right: 10px}
.Media .Img img{display: block}
.Media .ImgExt{float: right;margin-left: 10px}
.Item h2 + .Media, .Item h3 + .Media{margin-top: 0}
.Hidden{display: none}
.sr-only{position: absolute;width: 1px;height: 1px;margin: -1px;padding: 0;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
ul.token-input-list{box-sizing: border-box;border: 1px solid #aaa;color: #333;font-size: 15px;margin: 0 !important;padding: 3px;overflow: hidden;height: auto !important;height: 1%;width: 100%;cursor: text;min-height: 1px;z-index: 999;background-color: #fff;list-style-type: none}
ul.token-input-list-focus, ul.token-input-list-focus input{background: #ffe}
ul.token-input-list li input{border: 0;width: 100px;padding: 3px 3px;margin: 2px 0}
li.token-input-token{overflow: hidden;height: auto !important;height: 1%;margin-right: 3px;padding: 1px 5px;line-height: 20px;cursor: default;border: 1px solid #999;border-radius: 2px;float: left;font-size: 13px}
li.token-input-token.not-allowed{background-color: #ffc2c2;color: #c91313;border: 1px solid #ff3232}
li.token-input-token.not-allowed span{color: #c91313}
li.token-input-token p{display: inline;padding: 0;margin: 0;line-height: 1.4;vertical-align: middle}
li.token-input-token span{margin-left: 5px;font-weight: bold;cursor: pointer;font-family: arial;font-size: 13px;vertical-align: middle}
li.token-input-selected-token{background-color: #eee}
li.token-input-selected-token.not-allowed{background-color: #f00;color: #fff;border: 1px solid #ff3232}
li.token-input-selected-token.not-allowed span{color: #fff}
li.token-input-input-token{float: left}
div.token-input-dropdown{position: absolute;background-color: #fff;overflow: hidden;border: 1px solid #aaa;border-top-width: 0;cursor: default;z-index: 1001;padding: 0 3px}
div.token-input-dropdown p{margin: 0;padding: 5px}
div.token-input-dropdown ul{margin: 0 -3px !important;padding: 0}
div.token-input-dropdown ul li{background-color: #fff;padding: 3px 6px}
div.token-input-dropdown ul li.token-input-dropdown-item{background-color: #fff}
div.token-input-dropdown ul li.token-input-dropdown-item2{background-color: #fff}
div.token-input-dropdown ul li em{font-weight: bold;font-style: none}
div.token-input-dropdown ul li.token-input-selected-dropdown-item{background-color: #eee}
.atwho-view{font: normal 14px/1.7em "lucida grande", "Lucida Sans Unicode", tahoma, sans-serif;position: absolute;top: 0;left: 0;display: none;margin-top: 18px;background: #fff;min-width: 120px;z-index: 100010;border-radius: 2px;overflow: hidden;box-shadow: 0 5px 10px #eee;box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2)}
.atwho-view .cur{background: #1e79a7;color: #fff}
.atwho-view .cur small{color: #fff}
.atwho-view strong{color: #1e79a7}
.atwho-view .cur strong{color: #fff;font-weight: bold}
.atwho-view ul{list-style: none;padding: 0;margin: auto}
.atwho-view ul li{display: block;border-bottom: 1px solid #eee;border-bottom: 1px solid rgba(0, 0, 0, 0.05);cursor: pointer;padding: 0 5px;line-height: 34px}
.atwho-view ul li:last-child{border: 0}
.atwho-view small{font-size: smaller;color: #777;font-weight: 400}
.at-suggest-emoji .emoji-wrap{display: inline-block;width: 34px;overflow: hidden;line-height: 34px;text-align: center;vertical-align: top}
.at-suggest-emoji .emoji-wrap > *{display: inline-block;line-height: 34px}
.at-suggest-emoji .emoji-name{display: inline-block;line-height: 34px;vertical-align: top}
.AlignLeft{margin: 0 10px 10px 0;text-align: left}
.AlignCenter, .bbcode_center{margin: 0 auto;display: block;text-align: center}
.AlignRight{margin: 0 0 10px 10px;text-align: right}
.bbcode_left{text-align: left}
.bbcode_right{text-align: right}
.SocialIcon{display: inline-block;overflow: hidden;font-weight: bold;line-height: 24px;color: #fff !important;text-decoration: none;vertical-align: middle}
.SocialIcon.HasText{min-width: 210px;line-height: 32px}
.SocialIcon .Icon{width: 24px;height: 24px}
.SocialIcon.HasText .Icon{width: 32px;height: 32px}
.SocialIcon .Text{padding: 0 15px 0 10px;border-left: 1px solid #eee;border-left: 1px solid rgba(0, 0, 0, 0.1)}
.SocialIcon{transition: background-color 100ms}
.SocialIcon .Icon, .SocialIcon .Text{display: block;float: left;vertical-align: top}
.SocialIcon .Icon{background-image: url("https://i.vgy.me/YpRXqf.png");background-repeat: no-repeat;background-size: 24px 192px}
.SocialIcon.HasText .Icon{background-size: 32px 256px;background-image: url("https://i.vgy.me/1U7aSJ.png")}
@media (min-device-pixel-ratio: 2){.SocialIcon .Icon{background-image: url("https://lowendtalk.com/applications/dashboard/design/images/socialcons-small@2x.png")}
.SocialIcon.HasText .Icon{background-image: url("https://lowendtalk.com/applications/dashboard/design/images/socialcons@2x.png")}}
.SocialIcon-Facebook .Icon{background-position: 0 -24px}
.SocialIcon-Facebook.HasText .Icon{background-position: 0 -32px}
.SocialIcon-Facebook, .SocialIcon-Facebook.HasText .Icon{background-color: #36609e}
.SocialIcon-Facebook:hover{background-color: #294978}
.SocialIcon-Twitter .Icon{background-position: 0 -144px}
.SocialIcon-Twitter.HasText .Icon{background-position: 0 -192px}
.SocialIcon-Twitter, .SocialIcon-Twitter.HasText .Icon{background-color: #2aa8df}
.SocialIcon-Twitter:hover{background-color: #1c8aba}
.SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google, .SocialIcon-Google{background-color: #2a84fc}
.SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google:hover, .SocialIcon-Google:hover{background-color: #3367d6}
.SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google:not(.SocialIcon-OpenID) .Icon, .SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google .Icon, .SocialIcon-Google:not(.SocialIcon-OpenID) .Icon, .SocialIcon-Google .Icon{background-position: center;background-color: #fff;background-size: cover;background-image: url(https://images.v-cdn.net/sso/google-border.svg)}
.SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google:not(.SocialIcon-OpenID) .Icon:before, .SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google .Icon:before, .SocialIcon-Google:not(.SocialIcon-OpenID) .Icon:before, .SocialIcon-Google .Icon:before{content: ""}
.SocialIcon:not(.SocialIcon-OpenID).SocialIcon-Google .Text, .SocialIcon-Google .Text{border: none}
.SocialIcon-OpenID .Icon{background-position: 0 -120px}
.SocialIcon-OpenID.HasText .Icon{background-position: 0 -160px}
.SocialIcon-OpenID, .SocialIcon-OpenID.HasText .Icon{background-color: #f7921c}
.SocialIcon-OpenID:hover{background-color: #d87808}
.SocialIcon-LinkedIn .Icon{background-position: 0 -96px}
.SocialIcon-LinkedIn.HasText .Icon{background-position: 0 -128px}
.SocialIcon-LinkedIn, .SocialIcon-LinkedIn.HasText .Icon{background-color: #066c9a}
.SocialIcon-LinkedIn:hover{background-color: #044a69}
.SocialIcon-Disqus .Icon{background-position: 0 0}
.SocialIcon-Disqus, .SocialIcon-Disqus.HasText .Icon{background-color: #2e9fff}
.SocialIcon-Disqus:hover{background-color: #0087fa}
.SocialIcon-GitHub .Icon{background-position: 0 -48px}
.SocialIcon-GitHub.HasText .Icon{background-position: 0 -64px}
.SocialIcon-GitHub, .SocialIcon-GitHub.HasText .Icon{background-color: #6b9ecf}
.SocialIcon-GitHub:hover{background-color: #4485c3}
.MeBox-SignIn.Inline .SocialIcon{display: inline-block}
.pull-right{float: right !important}
.pull-left{float: left !important}
.item-attachment dl{margin-top: 0;margin-bottom: 20px}
.item-attachment dt{font-weight: 700}
.item-attachment dd{margin-left: 0}
.item-attachment dt, .item-attachment dd{line-height: 20px}
.item-attachment .dl-horizontal dt{float: left;width: 160px;clear: left;text-align: right;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}
.item-attachment .dl-horizontal dd{margin-left: 180px}
.item-attachment .dl-columns{overflow: hidden;margin-right: -10px;margin-left: -10px}
.item-attachment .dl-columns:before, .item-attachment .dl-columns:after{display: table;content: " "}
.item-attachment .dl-columns:after{clear: both}
.item-attachment .dl-columns dt{width: 20%;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}
.item-attachment .dl-columns dd{width: 30%}
.item-attachment .dl-columns dt, .item-attachment .dl-columns dd{float: left;padding: 0 10px;box-sizing: border-box}
.item-attachment .media{overflow: hidden}
.item-attachment .media:before, .item-attachment .media:after{display: table;content: " "}
.item-attachment .media:after{clear: both}
.item-attachment .media > .pull-left{margin-right: 10px}
.item-attachment .media > .pull-right{margin-right: 10px}
.item-attachment .media-body{overflow: hidden;zoom: 1}
.item-attachment .media-object{display: block}
.item-attachment .media-heading{margin: 0 0 5px !important}
.item-attachment .media-list{padding-left: 0;list-style: none}
.item-attachment .alert{padding: 12px;margin-bottom: 20px;color: #222;background-color: #d8ecfc;border-color: #d8ecfc;border-style: solid;border-width: 1px;border-radius: 2px}
.item-attachment .alert a{color: #090909}
.item-attachment .alert hr{border-top-color: #c0e0fa}
.item-attachment .alert h4{margin-top: 0;color: inherit}
.item-attachment .alert p, .item-attachment .alert ul{margin-bottom: 0}
.item-attachment .alert p + p{margin-top: 5px}
.item-attachment .alert-info{color: #222;background-color: #f9edbe;border-color: #f9edbe}
.item-attachment .alert-info a{color: #090909}
.item-attachment .alert-info hr{border-top-color: #f7e7a7}
.item-attachment .alert-warning{color: #222;background-color: #ffcc00;border-color: #ffcc00}
.item-attachment .alert-warning a{color: #090909}
.item-attachment .alert-warning hr{border-top-color: #e6b800}
.item-attachment .alert-danger{color: #fff;background-color: #b90000;border-color: #b90000}
.item-attachment .alert-danger a{color: #e6e6e6}
.item-attachment .alert-danger hr{border-top-color: #a00}
.item-attachment .item-heading{margin-bottom: 0 !important;font-weight: 600}
.item-attachment .item-body{overflow: hidden}
.item-attachment .item-body:before, .item-attachment .item-body:after{display: table;content: " "}
.item-attachment .item-body:after{clear: both}
.item-attachment .item-body > *:first-child{margin-top: 0}
.item-attachment .item-body > *:last-child{margin-bottom: 0}
.item-attachment .item-header + .item-body{margin-top: 5px}
.item-attachment .item-meta{font-size: 12px;line-height: 20px;color: #999}
.item-attachment .item-meta > span{padding-right: 5px;padding-left: 5px}
.item-attachment .item-meta > span:first-child{padding-left: 0}
.item-attachment .item-meta > span:last-child{padding-right: 0}
.item-attachment{margin-top: 20px}
.item-attachment .alert{margin-bottom: 0}
.item-attachment .media-object .icon{display: block;min-width: 32px;font-size: 32px;text-align: center;line-height: 1}
.twitter-card-preload{opacity: 0}
.twitter-card-loaded{transition: all 0.2s ease;opacity: 1}
@-webkit-keyframes highlight{0%{background-color: #ff9}
10%{background-color: #ff9}}
@keyframes highlight{0%{background-color: #ff9}
10%{background-color: #ff9}}
.highlight-effect{-webkit-animation: highlight 0.8s;animation: highlight 0.8s}
.Groups.Section-DiscussionList .Group-Header, .Section-Group.Section-Discussion .Group-Header{margin-bottom: 0}
.Groups.Section-DiscussionList #Panel, .Section-Group.Section-Discussion #Panel{float: none;position: absolute}
.Groups.Section-DiscussionList .HomepageTitle{display: none}
.InputBox{background: #fff;border: 1px solid #999;border: 1px solid rgba(0, 0, 0, 0.4)}
.jcrop-holder{direction: ltr;text-align: left}
.jcrop-vline, .jcrop-hline{background: #ffffff url("https://lowendtalk.com/applications/dashboard/design/images/jcrop.gif");font-size: 0;position: absolute}
.jcrop-vline{height: 100%;width: 1px !important}
.jcrop-vline.right{right: 0}
.jcrop-hline{height: 1px !important;width: 100%}
.jcrop-hline.bottom{bottom: 0}
.jcrop-tracker{height: 100%;width: 100%;-webkit-tap-highlight-color: transparent;-webkit-touch-callout: none;-moz-user-select: none;-ms-user-select: none;user-select: none;-webkit-user-select: none}
.jcrop-handle{background-color: #333333;border: 1px #eeeeee solid;width: 7px;height: 7px;font-size: 1px}
.jcrop-handle.ord-n{left: 50%;margin-left: -4px;margin-top: -4px;top: 0}
.jcrop-handle.ord-s{bottom: 0;left: 50%;margin-bottom: -4px;margin-left: -4px}
.jcrop-handle.ord-e{margin-right: -4px;margin-top: -4px;right: 0;top: 50%}
.jcrop-handle.ord-w{left: 0;margin-left: -4px;margin-top: -4px;top: 50%}
.jcrop-handle.ord-nw{left: 0;margin-left: -4px;margin-top: -4px;top: 0}
.jcrop-handle.ord-ne{margin-right: -4px;margin-top: -4px;right: 0;top: 0}
.jcrop-handle.ord-se{bottom: 0;margin-bottom: -4px;margin-right: -4px;right: 0}
.jcrop-handle.ord-sw{bottom: 0;left: 0;margin-bottom: -4px;margin-left: -4px}
.jcrop-dragbar.ord-n, .jcrop-dragbar.ord-s{height: 7px;width: 100%}
.jcrop-dragbar.ord-e, .jcrop-dragbar.ord-w{height: 100%;width: 7px}
.jcrop-dragbar.ord-n{margin-top: -4px}
.jcrop-dragbar.ord-s{bottom: 0;margin-bottom: -4px}
.jcrop-dragbar.ord-e{margin-right: -4px;right: 0}
.jcrop-dragbar.ord-w{margin-left: -4px}
.jcrop-light .jcrop-vline, .jcrop-light .jcrop-hline{background: #ffffff;filter: alpha(opacity=70) !important;opacity: 0.7 !important}
.jcrop-light .jcrop-handle{-moz-border-radius: 3px;-webkit-border-radius: 3px;background-color: #000000;border-color: #ffffff;border-radius: 3px}
.jcrop-dark .jcrop-vline, .jcrop-dark .jcrop-hline{background: #000000;filter: alpha(opacity=70) !important;opacity: 0.7 !important}
.jcrop-dark .jcrop-handle{-moz-border-radius: 3px;-webkit-border-radius: 3px;background-color: #ffffff;border-color: #000000;border-radius: 3px}
.solid-line .jcrop-vline, .solid-line .jcrop-hline{background: #ffffff}
.jcrop-holder img, img.jcrop-preview{max-width: none}
.padded{margin-top: 18px;margin-bottom: 18px}
.padded-top{margin-top: 18px}
.padded-bottom{margin-bottom: 18px}
.padded-left{margin-left: 18px}
.padded-right{margin-right: 18px}
.flex{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-justify-content: space-between;-ms-flex-pack: justify;justify-content: space-between;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.flex > *{margin-right: 4.5px}
.flex > *:last-child{margin-right: 0}
.flex-wrap{-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap}
.shrink{-webkit-flex-shrink: 1;-ms-flex-negative: 1;flex-shrink: 1}
.grow{-webkit-flex-grow: 1;-ms-flex-positive: 1;flex-grow: 1}
.no-shrink{-webkit-flex-shrink: 0;-ms-flex-negative: 0;flex-shrink: 0}
.no-grow{-webkit-flex-grow: 0;-ms-flex-positive: 0;flex-grow: 0}
.pull-left{float: left}
.pull-right{float: right}
.Hidden, .hidden{display: none}
.progress{background: url("https://lowendtalk.com/applications/dashboard/design/images/progress.gif") center center no-repeat}
.foggy{position: relative;-webkit-filter: blur(2px)}
.foggy input{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.foggy::before{position: absolute;display: block;width: 100%;height: 100%;opacity: 0.5;background-color: #fff;z-index: 1;content: ""}
@charset "UTF-8";@-webkit-keyframes spinnerLoader{0%{-webkit-transform: rotate(73deg);transform: rotate(73deg)}
100%{-webkit-transform: rotate(433deg);transform: rotate(433deg)}}
@keyframes spinnerLoader{0%{-webkit-transform: rotate(73deg);transform: rotate(73deg)}
100%{-webkit-transform: rotate(433deg);transform: rotate(433deg)}}
em{font-style: italic}
.js-focus-visible :focus:not(.focus-visible){outline: none}
.sr-only{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
.isCentered{text-align: center}
.isHidden{display: none !important}
body.isMobile .box-crop .box-source{display: none}
body.isMobile .change-picture .change-picture-instructions{display: none}
@media (max-width: 600px){.box-crop .box-source{display: none}
.change-picture .change-picture-instructions{display: none}}
button.Close{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0}
.Close-x{color: #000;font-family: arial;font-size: 22px;font-weight: bold;padding: 0}
.buttonIcon{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0;cursor: pointer;background: none;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;height: 36px;width: 36px;min-width: 36px;padding: 0;color: #74787e}
.buttonIcon:visited{color: #74787e}
.buttonIcon .icon{display: block}
.buttonIcon.isOpen{color: #0291db}
.buttonIcon:focus, .buttonIcon:hover{color: #0291db}
.icon-close{display: block;margin: auto;width: 12px;height: 12px}
.categoryList-heading + .DataTableWrap > .categoryList-genericHeading{display: none}
.Title-Icon{display: inline-block;margin-left: 0.15em;margin-right: 0.15em}
.Title-PrivateIcon{height: 0.8em;width: 0.8em;vertical-align: -0.05;opacity: 0.4}
.Title-SecretIcon{height: 0.8em;width: 1.1em;vertical-align: -0.1em;opacity: 0.4}
.Popup .Content > h1:first-child, .Popup .Content > h2:first-child, .Popup .Content > h3:first-child{font-size: 20px;margin-top: 0;margin-bottom: 14px}
.authenticateUserCol{padding: 0 26px;margin: auto;width: 386px;max-width: 100%;box-sizing: border-box}
.authenticateUserCol .pageTitle{text-align: center;margin-bottom: 18px}
.authenticateUserCol .button.button-fullWidth{margin-bottom: 18px}
.authenticateUserCol .button.button-fullWidth.button-sso{margin-bottom: 12px}
.authenticateUserCol .icon{display: inline-block;width: 24px;height: 24px;vertical-align: middle}
.authenticateUserCol .iconLarge{width: 32px;height: 32px}
.authenticateUser-photoCrop, .authenticateUser-imageWrap{display: block;width: 100%;max-width: 117px}
.authenticateUser-photoCrop{overflow: hidden;border-radius: 50%}
.authenticateUser-imageWrap{position: relative;margin: auto}
.authenticateUser-icon{position: absolute;bottom: 0;right: 0;display: block;width: 42px;height: 42px;background-color: #fff;border-style: solid;border-width: 3px;border-color: #fff;border-radius: 50%}
.authenticateUser-photo{display: block;max-width: 100%;width: 100%;height: auto}
.authenticateUser-arrowDown{display: block;margin: 18px auto;opacity: 0.6}
.authenticateUser-name{font-size: 16px;font-weight: 600;text-align: center}
.authenticateUser-userName{font-size: 12px;opacity: 0.6;text-align: center}
.rememberMeAndForgot{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;-webkit-align-items: center;-ms-flex-align: center;align-items: center;font-size: 12px}
.rememberMeAndForgot a{font-size: inherit;color: #0291db}
.rememberMeAndForgot-rememberMe{-webkit-flex-grow: 1;-ms-flex-positive: 1;flex-grow: 1;padding-right: 6px}
.authenticateUser-divider{text-align: center}
.authenticateUser-footer{text-align: center}
.authenticateUser-ssoLabel{display: inline;margin-left: 12px}
.button.Button.Primary.buttonCTA, .button.Button.button-sso{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;background-image: none;box-sizing: border-box;text-decoration: none !important}
.button.Button.button-sso{box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3)}
.button-ssoLabel{margin-left: 12px;margin-right: 12px;font-size: 14px;font-weight: normal;text-shadow: none}
.ssoMethod-icon{width: 24px;height: auto}
.ssoMethod-icon.ssoMethod-iconSpacer{display: block;visibility: hidden;height: 24px}
.button-ssoContents{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: space-between;-ms-flex-pack: justify;justify-content: space-between;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;width: 100%;max-width: 100%}
.ssoMethods{margin-bottom: 18px}
.authenticateUser-paragraph{word-break: break-word}
.authenticateUser-paragraph.isError{color: #ff3933}
.followButton{white-space: nowrap;font-size: 10px;text-transform: uppercase;vertical-align: middle;font-weight: 400;padding: 0 5px;text-decoration: none}
.followButton.isFollowing:not(:hover){opacity: 0.7}
.followButton-icon{width: 14px;height: 14px;margin-right: 5px;vertical-align: sub}
.selectBox{display: inline-block;position: relative;white-space: nowrap;vertical-align: middle}
.PageControls .selectBox{margin-right: 15px;float: left;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start}
.selectBox-label{position: relative;cursor: pointer;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;margin-right: 5px}
.selectBox-main{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;-webkit-align-items: center;-ms-flex-align: center;align-items: center;position: relative;cursor: pointer;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.selectBox-content{display: none;left: 100%;margin-left: -29px;margin-top: 10px}
.selectBox-toggle{position: relative;display: inline-block;vertical-align: inherit;cursor: pointer;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;outline: none;-webkit-appearance: none;-moz-appearance: none;appearance: none;white-space: nowrap;max-height: 100%}
.selectBox-toggle:active{text-decoration: none}
.selectBox-item{position: relative;display: block}
.selectBox-item .dropdown-menu-link.selectBox-link{position: relative;padding-left: 30px}
.selectBox-item.isActive .selectBox-link{pointer-events: none;cursor: default}
.selectBox-link{display: block;box-sizing: border-box;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;text-decoration: none !important;text-align: left}
.selectBox-selectedIcon{position: absolute;left: 5px;top: 0;bottom: 0;margin: auto 0;width: 18px;height: 18px}
.menu-separator{background: none;border-bottom: 1px solid #eeefef;margin: 6px 0}
.menu-separator hr{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
.PageControls{position: relative}
body.Categories.isMobile .PageControls.Top{display: block}
.ButtonGroup.discussion-sort-filter-module{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.inputBlock{display: block;margin-bottom: 24px}
.inputBlock .checkbox{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.inputBlock.inputBlock-tighter{margin-top: -12px}
.inputBlock.hasError .inputText{border-color: #ff3933;background-color: #ffebeb;color: #ff3933}
.inputBlock ::-ms-clear{display: none}
.inputBlock-errors, .inputBlock-labelAndDescription{display: block}
.inputBlock-labelText{display: block;font-weight: 600;margin-bottom: 6px;line-height: 1.428571429}
.InputBox.inputText{width: 100%}
.inputBlock-error{word-break: break-word;display: block;color: #ff3933;line-height: 1.428571429;font-size: 12px;margin-top: 3px}
.inputBlock-error:first-letter{text-transform: capitalize}
.inputBlock-error + .inputBlock-error{margin-top: 6px}
.inputBlock-inputWrap{display: block}
.inputBlock-labelNote{display: block;font-size: 12px;line-height: 1.428571429;opacity: 0.6}
.inputBlock-labelNote + .inputBlock-inputWrap{margin-top: 6px}
.inputBlock-inputText{box-sizing: border-box}
.checkbox-box{display: none}
label.checkbox input.checkbox-input{float: none;margin: 0}
.checkbox-label{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;margin-left: 6px;line-height: inherit}
.button.button-fullWidth{width: 100%;max-width: 100%}
::-moz-focus-inner{border: 0}
.passwordStrength-bar{position: relative;width: 100%}
.StrengthText.passwordStrength-gaugeLabel{margin-right: 0}
.passwordStrength.PasswordStrength{padding: 0}
.pageHeading{display: -webkit-flex;display: -ms-flexbox;display: flex;width: 100%;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap}
.pageHeading .pageHeading-title{display: block;margin-top: 0;margin-bottom: 0}
.pageHeading-main{position: relative;display: block;max-width: 100%;-webkit-flex-grow: 1;-ms-flex-positive: 1;flex-grow: 1}
.pageHeading-actions{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-self: center;-ms-flex-item-align: center;align-self: center;max-width: 100%}
.stickyHeaderWrap{position: relative;display: block;width: 100%}
.stickyHeader{position: relative;width: 100%;left: 0;display: block;z-index: 100}
.stickyHeader.isAtTop{position: relative}
.stickyHeader.isScrollingDown{position: absolute}
.accessibility-jumpTo{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0}
body{visibility: hidden}
.richEditor blockquote{display: block;margin: 0}
.richEditor .richEditorParagraphMenu{left: 0}
.richEditor.isDisabled, .richEditor.isDisabled .richEditor-button{cursor: progress !important}
.richEditor .ReactVirtualized__Grid{min-width: 252px}
.richEditor .richEditor-menuItems{border-bottom: 0}
.richEditor .richEditor-frame{height: initial;min-height: 275px}
.userContent{line-height: 1.5}
.userContent.Message{margin-top: 14px}
.userContent h1, .userContent h2, .userContent h3, .userContent h4, .userContent h5, .userContent h6{line-height: 1.25;color: #555a62}
.userContent > *:not(.emoji):not(:last-child):not(br){margin-bottom: 14px}
.userContent > *:not(.emoji):first-child:not(br){margin-top: -0.25em !important}
.userContent, .userContent h1, .userContent h2, .userContent h3, .userContent h4, .userContent h5, .userContent h6, .userContent span, .userContent div, .userContent td, .userContent th, .userContent a, .userContent p{word-break: break-word;text-overflow: ellipsis}
.userContent .CommentHeader{margin-bottom: 14px}
.userContent li, .userContent li *:first-child{margin-top: 0}
.userContent li, .userContent li *:last-child{margin-bottom: 0}
.userContent .metas{display: block;line-height: 1.5;color: #6f737a;width: calc(100% + 12px);overflow: hidden;text-align: left;margin-left: -6px;margin-right: 6px}
.userContent .metas.isFlexed{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.userContent .meta{display: inline-block;margin: 0 6px;font-size: 12px;color: #6f737a}
.userContent .meta .meta{margin: 0}
.richEditor-menu{box-shadow: 0 1px 3px 0 rgba(85, 90, 98, 0.3);background-color: #fff;border-radius: 6px;border-color: #d6d7d9;border-style: solid;border-width: 1px}
.richEditor-button{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;cursor: pointer}
body.hasRichEditor .richEditor ~ .TextBoxWrapper, body.hasRichEditor .CommentForm .PreviewButton, body.hasRichEditor #Form_Preview{display: none !important}
body.hasRichEditor .richEditor .buttonClose{-webkit-appearance: none;-moz-appearance: none;appearance: none;border: 0}
body.hasRichEditor .richEditor .spoiler .iconButton{-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;display: -webkit-flex;display: -ms-flexbox;display: flex}
.Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}
.Popup.hasRichEditor .richEditor ~ .TextBoxWrapper, .Popup.hasRichEditor .CommentForm .PreviewButton, .Popup.hasRichEditor #Form_Preview{display: none !important}
@media (min-width: 700px){.Popup.hasRichEditor.Section-PostDiscussion #DiscussionForm select, body.hasRichEditor.Section-PostDiscussion #DiscussionForm select{max-width: 100%}
.Popup.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper, body.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper .richEditor, body.hasRichEditor.Section-PostDiscussion #DiscussionForm .FormWrapper .richEditor{padding-left: 0;padding-right: 0}
.Popup.hasRichEditor .CommentForm .CommentFormWrap .Form-HeaderWrap, body.hasRichEditor .CommentForm .CommentFormWrap .Form-HeaderWrap{display: none}
.Popup.hasRichEditor .CommentForm .CommentFormWrap .FormWrapper, body.hasRichEditor .CommentForm .CommentFormWrap .FormWrapper{padding-right: 0;padding-left: 0}
.Popup.hasRichEditor .CommentForm .richEditor, body.hasRichEditor .CommentForm .richEditor{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor .CommentForm .richEditor .richEditor, body.hasRichEditor .CommentForm .richEditor .richEditor{padding-left: 0;padding-right: 0}
.Popup.hasRichEditor .CommentForm .Buttons, body.hasRichEditor .CommentForm .Buttons{padding-right: 36px}
.Popup.hasRichEditor #EventAddEditForm .Form-HeaderWrap, .Popup.hasRichEditor #GroupForm .Form-HeaderWrap, .Popup.hasRichEditor #MessageForm .Form-HeaderWrap, .Popup.hasRichEditor #ConversationForm .Form-HeaderWrap, body.hasRichEditor #EventAddEditForm .Form-HeaderWrap, body.hasRichEditor #GroupForm .Form-HeaderWrap, body.hasRichEditor #MessageForm .Form-HeaderWrap, body.hasRichEditor #ConversationForm .Form-HeaderWrap{display: none}
.Popup.hasRichEditor #EventAddEditForm .FormWrapper, .Popup.hasRichEditor #GroupForm .FormWrapper, .Popup.hasRichEditor #MessageForm .FormWrapper, .Popup.hasRichEditor #ConversationForm .FormWrapper, body.hasRichEditor #EventAddEditForm .FormWrapper, body.hasRichEditor #GroupForm .FormWrapper, body.hasRichEditor #MessageForm .FormWrapper, body.hasRichEditor #ConversationForm .FormWrapper{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor #EventAddEditForm .FormWrapper .richEditor, .Popup.hasRichEditor #GroupForm .FormWrapper .richEditor, .Popup.hasRichEditor #MessageForm .FormWrapper .richEditor, .Popup.hasRichEditor #ConversationForm .FormWrapper .richEditor, body.hasRichEditor #EventAddEditForm .FormWrapper .richEditor, body.hasRichEditor #GroupForm .FormWrapper .richEditor, body.hasRichEditor #MessageForm .FormWrapper .richEditor, body.hasRichEditor #ConversationForm .FormWrapper .richEditor{padding-right: 0;padding-left: 0}
.Popup.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed, body.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed{padding-right: 36px;padding-left: 0}
.Popup.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed .Activity .Buttons, body.hasRichEditor.Profile .FormWrapper.FormWrapper-Condensed .Activity .Buttons{padding-left: 36px}
.Popup.hasRichEditor.Section-Conversation .CommentForm .Buttons, body.hasRichEditor.Section-Conversation .CommentForm .Buttons{padding-right: 0}
.Popup.hasRichEditor .Popup.hasRichEditor .Border, body.hasRichEditor .Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}
.Popup.hasRichEditor .Popup.hasRichEditor .Content > h1, body.hasRichEditor .Popup.hasRichEditor .Content > h1{padding-left: 36px}
.Popup.hasRichEditor .Popup.hasRichEditor .FormWrapper, body.hasRichEditor .Popup.hasRichEditor .FormWrapper{background: none;padding-top: 3px;padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor .Popup.hasRichEditor .richEditor, body.hasRichEditor .Popup.hasRichEditor .richEditor{padding-left: 0}
.Popup.hasRichEditor .NoteForm.FormWrapper, body.hasRichEditor .NoteForm.FormWrapper{padding-left: 36px;padding-right: 36px}
.Popup.hasRichEditor .NoteForm.FormWrapper .richEditor, body.hasRichEditor .NoteForm.FormWrapper .richEditor{padding-left: 0;padding-right: 0}}
.richEditor-text{overflow: visible;min-height: 200px;padding-top: 12px;padding-right: 12px;padding-bottom: 12px;padding-left: 12px;border-radius: 6px;border-bottom-left-radius: 0;border-bottom-right-radius: 0}
.ql-clipboard{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0;position: fixed}
.richEditor-upload{position: absolute;width: 1px;height: 1px;padding: 0;margin: -1px;overflow: hidden;clip: rect(0, 0, 0, 0);border: 0}
body.isMobile .embedDialogue{position: static}
body.isMobile .u-richEditorHiddenOnMobile{display: none !important}
body.isMobile .richEditor{padding-left: 0}
body.isMobile .richEditor-menu.richEditorFlyout{left: 0;width: calc(100% + 4px)}
body.isMobile .richEditor-embedBarMobileBorder{display: block}
body.isMobile .FormWrapper{padding-left: 18px;padding-right: 18px}
body.isMobile .richEditorParagraphMenu{display: none !important}
body.isMobile .Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}
@media (max-width: 700px){.embedDialogue{position: static}
.u-richEditorHiddenOnMobile{display: none !important}
.richEditor{padding-left: 0}
.richEditor-menu.richEditorFlyout{left: 0;width: calc(100% + 4px)}
.richEditor-embedBarMobileBorder{display: block}
.FormWrapper{padding-left: 18px;padding-right: 18px}
.richEditorParagraphMenu{display: none !important}
.Popup.hasRichEditor .Border{width: 100%;box-sizing: border-box}}
.richEditor-menu.richEditorFlyout{bottom: 100%;padding-top: 0;padding-bottom: 0}
.richEditor-textWrap{min-height: 236px}
.richEditor-close.richEditor-close{display: block}
@media screen and (-ms-high-contrast: active), screen and (-ms-high-contrast: none){.richEditorFlyout .richEditorFlyout-header.richEditorFlyout-header{display: table}
.richEditorFlyout .richEditorFlyout-title.richEditorFlyout-title{display: table-cell;vertical-align: middle}}
.embedResponsive{position: relative;text-align: center}
.embedResponsive-initialLink{text-align: start;padding: 14px}
.embedExternal{display: block;margin: 0 auto;max-width: 100%;width: 640px;position: relative;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;-webkit-align-items: center;-ms-flex-align: center;align-items: center;box-sizing: border-box}
.embedExternal-content{position: relative;margin: auto;width: 640px;max-width: 100%;text-align: center;box-sizing: border-box}
.embedExternal-content iframe{display: block;box-sizing: border-box !important}
.embedExternal-content > *{margin: auto !important}
.embedExternal-ratio{position: relative;display: block;margin: 0;width: 100%;box-sizing: border-box;padding-left: 0;padding-right: 0;padding-bottom: 0}
.embedLinkLoader{text-align: left;display: block}
.embedLinkLoader-failIcon{display: inline-block;height: 1em;width: 1em;margin: 0;vertical-align: -0.14em;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.embedLinkLoader-loader{transition-property: opacity;transition-duration: 0.15s;transition-timing-function: ease-out;display: block;width: 1em;height: 1em;border-radius: 50%;border-top: 3px solid #0291db;border-right: 3px solid rgba(2, 145, 219, 0.3);border-bottom: 3px solid rgba(2, 145, 219, 0.3);border-left: 3px solid rgba(2, 145, 219, 0.3);-webkit-transform: translateZ(0);transform: translateZ(0);-webkit-animation: spinnerLoader 0.7s infinite ease-in-out;animation: spinnerLoader 0.7s infinite ease-in-out;display: inline-block;vertical-align: -0.14em}
.embedLinkLoader-loader::after{border-radius: 50%;width: 1em;height: 1em}
.embedLinkLoader-link{position: relative;display: inline-block;white-space: normal;padding: 2px 4px}
.embed-focusableElement.focus-visible{outline: none !important}
.richEditor .embedExternal{-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none}
.richEditor .embedExternal-content, .richEditor .embedLinkLoader-link{cursor: pointer}
.richEditor .embedExternal-content:after, .richEditor .embedLinkLoader-link:after{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%;content: "";transition: 0.2s ease box-shadow}
.richEditor .embedExternal-content:hover:after, .richEditor .embedLinkLoader-link:hover:after{box-shadow: 0 0 0 2px rgba(2, 145, 219, 0.5) inset}
.richEditor .embedExternal-content:focus:after, .richEditor .embedLinkLoader-link:focus:after{box-shadow: 0 0 0 2px #0291db inset}
.richEditor .embedExternal-content > *, .richEditor .embedLinkLoader-link > *{pointer-events: none}
.richEditor .embedExternal-content > .u-excludeFromPointerEvents, .richEditor .embedLinkLoader-link > .u-excludeFromPointerEvents{pointer-events: initial}
.embed-focusableElement{cursor: pointer}
.embedVideo .embedExternal-content{position: relative;display: block;width: 640px;max-width: 100%;margin: auto}
.embedVideo .embedExternal-content:focus .embedVideo-playIcon, .embedVideo .embedExternal-content:hover .embedVideo-playIcon{-webkit-transform: scale(1.1);-ms-transform: scale(1.1);transform: scale(1.1)}
.richEditor .embedVideo .embedExternal-content:focus .embedVideo-playIcon, .richEditor .embedVideo .embedExternal-content:hover .embedVideo-playIcon{-webkit-transform: scale(1);-ms-transform: scale(1);transform: scale(1)}
.embedVideo-iframe, .embedVideo-thumbnail{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%}
.embedVideo-thumbnail{position: absolute;top: 0;right: 0;bottom: 0;left: 0;margin: auto;height: auto;width: 100%;background-color: black}
@supports (object-fit: cover){.embedVideo-thumbnail{object-fit: cover;object-position: center;height: 100%}}
.embedVideo-scrim{content: "";display: block;position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%;background: linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4))}
.embedVideo-ratio{position: relative;display: block;background-color: #000000;margin: 0;width: 100%;padding-left: 0;padding-right: 0;padding-bottom: 0}
.embedVideo-ratio.is21by9{padding-top: 42.8571428571%}
.embedVideo-ratio.is16by9{padding-top: 56.25%}
.embedVideo-ratio.is4by3{padding-top: 75%}
.embedVideo-ratio.is1by1{padding-top: 100%}
.embedVideo-playButton{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%;cursor: pointer;overflow: hidden;border: none}
.embedVideo-playIcon{position: absolute;top: 0;left: 0;right: 0;bottom: 0;margin: auto;width: 80px;height: 80px;color: white}
.embedVideo-playIconPath{stroke: rgba(0, 0, 0, 0.1)}
.embedImage{width: 100%;max-width: 640px;display: inline-block}
.Message img .embedImage-img, .embedImage-img{display: block;position: relative;margin-left: auto;margin-right: auto;max-width: 100%;max-height: 400px}
.richEditor .embedImage-img:hover{box-shadow: 0 0 0 2px rgba(2, 145, 219, 0.5)}
.richEditor .embedImage-img:focus{box-shadow: 0 0 0 2px #0291db}
.embedText-body{display: block;position: relative;overflow: hidden;text-align: left;pointer-events: initial !important}
.embedText-main{padding: 14px;box-sizing: border-box}
.embedText-header{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-flex-wrap: wrap;-ms-flex-wrap: wrap;flex-wrap: wrap;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;font-size: 14px;line-height: 1.25}
.embedText-titleLink{margin: 0;color: inherit}
.embedText .embedText-titleLink, .embedText .embedText-title{margin-top: 0;margin-bottom: 4px;display: block;width: 100%;padding: 0;font-size: 14px;font-weight: 700;line-height: 1.25;color: #555a62;white-space: nowrap;overflow: hidden;text-overflow: ellipsis}
.richEditor .embedText-titleLink{pointer-events: none}
.embedLink-image{position: absolute;display: block;top: 0;left: 0;bottom: 0;margin-top: auto;margin-bottom: auto;width: 225px}
@supports (object-fit: cover){.embedLink-image{height: 100%;object-fit: cover;object-position: center}}
.embedLink-image + .embedText-main{margin-left: auto;width: calc(100% - 225px);border-left-style: solid;border-left-width: 1px;border-left-color: rgba(85, 90, 98, 0.1)}
@media (max-width: 550px){.embedLink-image{position: relative;width: 100%;padding-top: 0}
.embedLink-image + .embedText-main{width: 100%;border-right: none}}
.embedLink-source{font-size: 12px;color: #6f737a;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;margin: 0}
.embedLink-excerpt{color: #555A62;overflow: hidden;text-overflow: ellipsis;word-break: break-word;max-width: 100%;font-size: 14px;margin-top: 4px;line-height: 1.4;max-height: 58.8px;white-space: normal}
.embedQuote{display: block;width: 100%}
.embedQuote-content{display: block;width: 100%}
.embedQuote-header{position: relative}
.embedQuote-userLink{display: -webkit-inline-flex;display: -ms-inline-flexbox;display: inline-flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center}
.embedQuote-userName{padding: 0;color: #6f737a;font-weight: 700;font-size: 12px}
.embedQuote-userPhoto{display: block;width: 24px;height: 24px;border-radius: 6px}
.embedQuote-excerpt{white-space: normal}
.embedQuote-collapseButton{position: absolute;top: 0;right: 8px;display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;-webkit-appearance: none;-moz-appearance: none;appearance: none;background: none;border: none;cursor: pointer;margin-left: auto;height: 36px;width: 36px;opacity: 0.6;padding: 0}
.embedQuote-collapseButton:active{opacity: 1}
.embedQuote-collapseButton:focus{opacity: 1;outline: none}
.embedQuote-collapseButton:hover{opacity: 1;cursor: pointer}
.embedQuote-title{padding-right: 36px}
.embedQuote-chevronUp, .embedQuote-chevronDown{width: 24px;height: 24px;display: inline-block;vertical-align: 0.2em}
.embedQuote-dateTime{font-size: 12px;color: #6f737a;margin-left: 8px}
.embedQuote-header{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: flex-start;-ms-flex-pack: start;justify-content: flex-start;padding-top: 14px;padding-left: 14px;padding-right: 14px;padding-bottom: 0}
.embedQuote-body{display: block;margin: 0;padding: 0}
.embedQuote-body::before, .embedQuote-body::after{content: initial}
.embedQuote-metaLink{display: -webkit-inline-flex;display: -ms-inline-flexbox;display: inline-flex}
.embedLoader-icon{display: inline-block;width: 24px;height: 24px;-webkit-flex-basis: 24px;-ms-flex-preferred-size: 24px;flex-basis: 24px}
.embedLoader{display: block;position: relative}
.embedLoader-box{display: -webkit-flex;display: -ms-flexbox;display: flex;-webkit-align-items: center;-ms-flex-align: center;align-items: center;-webkit-justify-content: center;-ms-flex-pack: center;justify-content: center;background: #FFFFFF;box-shadow: 0 0 2px 0 rgba(0, 0, 0, 0.3);width: 135px;height: 135px;margin: auto;overflow: hidden}
.embedLoader-loader{transition-property: opacity;transition-duration: 0.15s;transition-timing-function: ease-out;display: block;width: 42px;height: 42px;border-radius: 50%;border-top: 3px solid #0291db;border-right: 3px solid rgba(2, 145, 219, 0.3);border-bottom: 3px solid rgba(2, 145, 219, 0.3);border-left: 3px solid rgba(2, 145, 219, 0.3);-webkit-transform: translateZ(0);transform: translateZ(0);-webkit-animation: spinnerLoader 0.7s infinite ease-in-out;animation: spinnerLoader 0.7s infinite ease-in-out}
.embedLoader-loader::after{border-radius: 50%;width: 42px;height: 42px}
.embedLoader-error{box-shadow: 0 1px 3px 0 rgba(85, 90, 98, 0.3);display: -webkit-flex;display: -ms-flexbox;display: flex;overflow: hidden;-webkit-align-items: center;-ms-flex-align: center;align-items: center;list-style: none;margin: 0;padding: 15px;background: #ffebeb;transition: 0.2s ease box-shadow;cursor: pointer}
.embedLoader-error:hover{box-shadow: 0 0 0 2px rgba(2, 145, 219, 0.5) inset}
.embedLoader-error:focus{box-shadow: 0 0 0 2px #0291db inset}
.embedLoader-error + .embedLoader-error{margin-top: 12px}
.embedLoader-error .embedLoader-warningIcon{-webkit-align-self: flex-start;-ms-flex-item-align: start;align-self: flex-start}
.embedLoader-error .closeButton{opacity: 0.7;width: 24px;height: 24px;-webkit-flex-basis: 24px;-ms-flex-preferred-size: 24px;flex-basis: 24px;-webkit-align-self: flex-start;-ms-flex-item-align: start;align-self: flex-start;margin: 0 0 0 auto;cursor: pointer;position: relative}
.embedLoader-error .closeButton, .embedLoader-error .closeButton:hover, .embedLoader-error .closeButton:focus{background: none !important;border: 0 !important;color: inherit !important;line-height: normal;overflow: hidden;padding: 0 !important;-webkit-appearance: button !important;-webkit-user-select: none !important;-moz-user-select: none !important;-ms-user-select: none !important}
.embedLoader-error .closeButton:hover, .embedLoader-error .closeButton:focus{opacity: 1}
.embedLoader-error .closeButton .embedLoader-icon{position: absolute;top: 0;left: 0}
.userContent .embedLoader-errorMessage{max-width: calc(100% - 72px);width: 100%;padding-left: 24px}
.embedGetty{position: relative;display: block;max-width: 100%;margin: auto}
.embedGetty .getty{display: block !important;background-color: white}
.embedGiphy{position: relative;display: block;max-width: 100%;margin: auto}
.embedGiphy .embedGiphy-iframe{position: absolute;display: block;top: 0;left: 0;height: 100%;width: 100%}
.embedInstagram{width: auto}
.instagram-media{margin-bottom: 0 !important;width: 100% !important}
.embedImgur .embedExternal-content{width: auto}
.embedImgur iframe{max-width: 100%}
.embedSoundcloud{position: relative;width: 640px}
.embedInstagram{width: auto}
.instagram-media{margin-bottom: 0 !important;width: 100% !important}
.icon{display: inline-block;vertical-align: middle}
.icon.isSmall{width: 16px;height: 16px}
.icon.isLarge{width: 32px;height: 32px}
.icon-close{display: block;margin: auto;width: 12px;height: 12px}
.icon-triangleDown, .icon-triangleRight{display: block;margin: auto;width: 8px;height: 8px}
.icon-help{width: 16px;height: 16px}
.icon-search{width: 18px;height: 24px}
.icon-notifications{width: 18px;height: 24px}
.icon-messages{width: 20px;height: 20px}
.icon-fake{font-family: arial, sans-serif}
.icon-compose{width: 20px;height: 20px}
.icon-settings{width: 18px;height: 20px}
.icon-user{width: 20px}
.icon-noUserPhoto{width: 100%;height: auto}
.icon-chevronUp{width: 51px;height: 17px}
.icon-folderOpen{width: 18.612px;height: 14px}
.icon-folderClosed{width: 16px;height: 14px}
@-webkit-keyframes fadein{0%{opacity: 0}
100%{opacity: 1}}
@keyframes fadein{0%{opacity: 0}
100%{opacity: 1}}
.collapsableContent{transition: max-height 0.2s ease}
.collapsableContent *:last-child{margin-bottom: 0}
.userContent ul, .userContent ol{margin: 1em 0 1em 2em}
.userContent ol li{list-style: decimal !important}
.userContent ol ol li{list-style: lower-alpha !important}
.userContent ol ol ol li{list-style: lower-roman !important}
.userContent ol ol ol ol li{list-style: decimal !important}
.userContent ol ol ol ol ol li{list-style: lower-alpha !important}
.userContent ol ol ol ol ol ol li{list-style: lower-roman !important}
.userContent ol ol ol ol ol ol ol li{list-style: decimal !important}
.userContent ol ol, .userContent ol ul{margin: 0 0 0 1em}
.userContent ul li{list-style: none !important;position: relative}
.userContent ul li::before{content: "\u2022";font-family: "Arial", serif !important;position: absolute;left: -1em}
.userContent ul ol, .userContent ul ul{margin: 0 0 0 1em}
.userContent li, .userContent.userContent ul li{margin: 5px 0}
`;
    const MOB_OVERRIDE_CSS = `.InlineTags ul, .InlineTags li{display: inline}
.InlineTags li:after{content: ', '}
.InlineTags li:last-child:after{content: ''}
.MessageList .Meta.InlineTags{min-height: 0}
.TagCloud{padding: 0;list-style: none}
.TagCloud li{display: inline-block;background: #F7F7F7;background: rgba(255, 255, 255, .5);padding: 3px;line-height: 100%;-moz-border-radius: 3px;-webkit-border-radius: 3px;border-radius: 3px;border: solid 1px #CCCCCC;border-color: rgba(0, 0, 0, .2);margin: 2px 0}
.AvailableTag{padding: 2px 5px}
body{-webkit-text-size-adjust: 100%}
h1, h2, h3, h4, h5, h6{color: #1C2A47;font-family: 'lucida grande', 'Lucida Sans Unicode', tahoma, sans-serif;font-size: 16px;font-weight: bold}
ul.Conversations .Meta a.Name, a, ul.Conversations .Meta a.Name:hover, a:hover{text-decoration: none;color: #358244}
#Body{padding: 3px;position: relative;width: auto;clear: left}
.BreadcrumbsWrapper{margin: 6px 3px;font-size: 11px;color: #888}
.Breadcrumbs a{color: #555}
#Head{background: #60A96D;padding: 0;margin: 0;text-align: left;position: relative}
#Content{float: none;width: auto;margin: 0;position: relative}
.DraftButton, .PreviewButton, input.DraftButton, input.PreviewButton, .CheckBoxColumn, .HomepageTitle, #Panel{display: none}
a.Close{color: #555}
body.Post a.Close{color: inherit}
.Banner{padding: 0;text-align: left;position: relative}
.Banner ul{background: #60A96D;padding: 0;margin: 0;width: 100%;float: left}
.Banner ul li{display: block;padding: 0;margin: 0;float: left}
.Banner ul li a{font-weight: bold;padding: 3px 6px;font-size: 11px;color: #fff;display: block}
.Banner ul li a:hover{background: #b0f0b0}
.Banner ul li a.NewDiscussion em, .Banner ul li a.NewConversation em{display: none}
.Banner ul li a.NewDiscussion, .Banner ul li a.NewConversation{position: absolute;top: 0;right: 34px;padding: 3px 1px 3px 5px;display: block;border-left: 1px solid #627AAD}
.Banner ul li .Search{position: absolute;top: 0;right: 0;padding: 3px 6px;display: block;border-left: 1px solid #627AAD}
.Banner ul li.Connect, .Banner ul li.SignInItem{float: right}
.Banner ul li.SignInItem a{padding-left: 6px;padding-right: 6px;border-left: 1px solid #627AAD}
.Banner ul li.Connect a{line-height: 1;padding: 3px 2px}
.Banner ul li a.NewDiscussion img, .Banner ul li a.NewConversation img, .Banner ul li a.Search img{vertical-align: middle}
.Banner ul li a span{background: #f00;border-right: 1px solid #a00;border-bottom: 1px solid #a00;color: #fff}
.Preview .Message, ul.MessageList .Message{clear: none}
#Content .BoxProfileFilter{display: block}
.Photo img{display: block}
#Status{line-height: 1.2;color: #555;background: none;padding: 0}
body.Profile #Content{float: none;width: auto;margin: 0}
.MessageForm{padding: 8px 8px 5px}
.MessageForm .Tabs{padding: 0 8px}
form.Activity{background: #fff;padding-bottom: 10px;border-bottom: 1px solid #D8DFEA}
body.Profile ul.Activities{margin: 0;border-top: none}
ul.Activities .ItemContent{max-width: none}
ul.Activities li.Item{padding: 4px 6px}
ul.Activities .Photo{margin: 2px 0 0}
ul.Activities .Excerpt a, ul.Activities .Meta a{color: #60A96D}
body.Profile .Loading{background-color: #fff;border-bottom: 1px solid #BEC8CC}
.DataList .Item{padding: 4px 0}
body.Discussion a.Bookmark{display: none}
.Preview{border: 1px solid #aaa;background: #fff;margin: 0 0 8px;padding: 8px}
.PageControls::after{content: '';clear: both;display: table}
.PageControls .selectBox-following, .PageControls .ButtonGroup{margin-top: 10px;margin-bottom: 10px;margin-right: 10px}
.PagerNub{display: none}
.Pager{float: none;font-size: 120%;text-align: center}
.Pager a, .Pager span{margin: 0 6px}
.MultipleEntryMethods{width: 290px}
body#dashboard_entry_password .Methods, body#dashboard_entry_signin .Methods, .Methods{background: #D3D8E7;border-left: none;position: relative;left: auto;right: auto;top: auto;bottom: auto;font-size: 14px;color: #02475A;font-weight: bold;text-align: left}
.Methods .Method{padding: 10px 3px 0}
.Errors ul, .Popup .Errors ul{border: 1px solid #a00 !important}
.Messages, .Popup .Messages{text-align: left;position: inherit;top: auto;left: auto;z-index: auto;margin: 10px 0 !important}
.Messages{margin: 0 !important}
.Messages ul, .Popup .Messages ul{display: block;box-shadow: none;-moz-box-shadow: none;-webkit-box-shadow: none;border-radius: 0;-moz-border-radius: 0;-webkit-border-radius: 0}
* html .Messages, * html .Popup .Messages{position: inherit;width: auto;top: auto;left: auto;overflow: auto}
.Warning{background: #d00;border: none;border-bottom: 1px solid #b00;color: #fff;text-shadow: 1px 1px 1px #444}
.Warning a{color: #fff;text-decoration: underline}
#Content .Box{color: #000;background: #D3F0FF;border: none;border-bottom: 1px solid #A5D0E7;box-shadow: none;-moz-box-shadow: none;-webkit-box-shadow: none}
ul.Discussions{background: #fff}
ul.Discussions .Meta span.Author{font-weight: bold}
.MItem{margin-left: 4px;margin-right: 4px}
ul.DataList a.Title{display: inline;margin: 0 10px 0 0}
ul.DataList span.Counts, body.Profile ul.DataList .Mine span.Counts{border-radius: 3px;-moz-border-radius: 3px;-webkit-border-radius: 3px;padding: 2px;background: #EDEFF4;color: #60A96D;font-size: 11px;line-height: 1}
ul.DataList .Mine span.Counts{background: #fff}
ul.DataList span.NewCounts, ul.DataList .Mine span.NewCounts{background: #ff0}
ul.Discussions li img{height: 45px;width: 45px;float: left;margin-right: 5px}
ul.Discussions .ItemContent, ul.Drafts .ItemContent{margin: 0 0 0 4px}
li.Editing{background: #EDEFF4}
.MorePager{text-align: center;font-size: 14px;line-height: 2}
td.BigCount.CountDiscussions{width: 80px}
.FootMenu{margin: 10px 0}
.FootMenu span{color: #444;margin: 0 6px}
#Foot a.SignIn{color: #60A96D}
.ac_results{border: 1px solid #d7d8da;color: #000;border-top: 0;background-color: white}
.ac_results li{border-bottom: 1px solid #d7d8da}
.ac_lastitem{border-bottom: 0 !important}
.ac_results strong{background: #dbe1ec}
.ac_over strong{background: #5670a6}
.ac_over{background: #60A96D;color: #fff}
.Tag{background: #EDEFF4;color: #485F8F;border: solid 1px #A1AABC}
.Mine .Tag{background: #F8FAFE}
.Tag a{color: #485F8F}
.Tabs li a span{background: #F8FAFE;color: #485F8F}
.RssButton{display: none}
.DataTable .BlockColumn{display: none}
td.BigCount{width: 70px}
.CategoryDescription{display: none}
.ChildCategories b{display: none}
.PageDescription{display: none}
.CommentFormWrap .Author{display: none}
.CommentForm .FormWrapper{padding: 10px}
.CountItemWrap{width: auto}
.groupToolbar{margin-top: -9px}
.groupSearch{width: 100%}
.Tabs.ProfileTabs span.Aside{margin-left: 5px !important}
@media screen and (max-width: 767px){div.Popup{width: 100vw !important;max-width: 100vw !important;left: 0 !important;box-sizing: border-box !important}
div.Popup .Border{width: calc(100vw - 24px) !important;max-width: calc(100vw - 24px) !important;min-width: 0 !important;margin: 0 auto !important;box-sizing: border-box !important;display: block !important}
div.Popup .Body{width: auto !important;max-width: 100% !important;min-width: 0 !important;box-sizing: border-box !important}
div.Popup input.InputBox, div.Popup input[type="text"], div.Popup input[type="email"], div.Popup input[type="password"]{width: 100% !important;max-width: 100% !important;box-sizing: border-box !important}}
.DataList.Activities > li.Item.HasPhoto > .ItemContent.Activity, .DataList.Activities .ActivityComments > li.Item.HasPhoto > .ItemContent.ActivityComment{max-width: calc(100% - 56px) !important;min-width: 0 !important;box-sizing: border-box !important}
.DataList.Activities .ItemContent .Excerpt, .DataList.ActivityComments .ItemContent .Excerpt{display: flow-root !important;max-width: 100% !important;min-width: 0 !important;max-height: none !important;overflow: visible !important}
.DataList.Activities .ItemContent .Excerpt img:not(.emoji), .DataList.ActivityComments .ItemContent .Excerpt img:not(.emoji){width: auto !important;height: auto !important;max-width: 100% !important;max-width: min(100%, 640px, calc(100vw - 96px)) !important;box-sizing: border-box !important}
.WarningSprite{background-image: url("https://i.vgy.me/Gf9Akg.png");background-repeat: no-repeat;background-position: center;width: 36px;height: 36px}
.Warnings .Warn{padding: 8px;padding-left: 38px;text-transform: uppercase;font-weight: bold;color: #333;background-image: url("https://i.vgy.me/Gf9Akg.png");background-repeat: no-repeat;background-position: 2px center;margin-bottom: 1px}
.Warnings .NoWarning{text-align: center;background-image: none;text-transform: none}
.Warnings .WarningReason{margin-bottom: 1px;padding:2px 5px}
.Warnings .Historical, .Warnings .None{display:none}
.Warnings .Historical.Show{display:block}
.Discussion .WarnLevelMild, .Warnings .Mild{background-color: #FFE957}
.Discussion .WarnLevelMedium, .Warnings .Medium{background-color: #FF7C3B}
.Discussion .WarnLevelSevere, .Warnings .Severe{background-color: #FF0008}
.Warnings .WarningDate{float:right}
.Discussion .WarnLevel{height:24px;background-image: url("https://i.vgy.me/AqDH7K.png");background-repeat: no-repeat;background-position: 2px center;color: #333;text-transform: uppercase;font-weight: bold;padding-left:20px;padding-right: 3px;padding-top: 1px;padding-bottom:1px;margin: 0 2px}
.WarnButton{float:right;cursor: pointer;font-size: 11px;padding: 4px;background: #f8f8f8;background:-webkit-gradient(linear, center bottom, center top, from(#cccccc), to(#ffffff));background:-moz-linear-gradient(top, #ffffff, #cccccc);-pie-background:linear-gradient(top, #ffffff, #cccccc);background:linear-gradient(top, #ffffff, #cccccc);color: #02475A;text-shadow: 0 1px 0 #fff;border: 1px solid #999;border-radius: 3px;-moz-border-radius: 3px;-webkit-border-radius: 3px;box-shadow: 0px 0px 2px #999;-moz-box-shadow: 0px 0px 2px #999;-webkit-box-shadow: 0px 0px 2px #999;white-space: nowrap}
.DP_AnswerForm, .DP_ResultsForm{margin: 10px;padding: 10px;border: 1px solid rgb(190, 200, 204);border-radius: 5px}
.DP_ResultQuestion:not(:first-child), .DP_AnswerQuestion:not(:first-child){border-top: 1px solid rgb(190, 200, 204)}
.DP_ResultOptions{margin-left: 10px;margin-bottom: 10px}
.DP_Bar{display: inline-block;background-color: #000;color: #FFF}
.DP_Bar-0{background-color: #ff7f2a;color: #000}
.DP_Bar-1{background-color: #71c837;color: #000}
.DP_Bar-2{background-color: #8d5fd3;color: #5f1e00}
.DP_Bar-3{background-color: #dfff2a;color: #000}
.DP_Bar-4{background-color: #379ec8;color: #000}
.DP_Bar-5{background-color: #ff2a2a;color: #000}
.DP_Bar-6{background-color: #c8ae37;color: #000}
.DP_Bar-7{background-color: #5f6fd3;color: #000}
.DP_Bar-8{background-color: #ff2af6;color: #000}
.DP_Bar-9{background-color: #37c88c;color: #000}
.DP_VoteCount{display: block;float: right}
.SpIgnoreList, .SpWhosOnline, .SpDelete, .SpBan, .SpWarn, .SpWarnings, .SpActivity, .SpPublicActivities, .SpModeratorActivities, .SpMod, .SpAdminActivities, .SpUnansweredQuestions, .SpQuote, .SpSignatures, .SpThumbnail, .SpPicture, .SpPhoto, .SpPreferences, .SpPassword, .SpEdit, .SpInfraction, .SpActivity, .SpAllCategories, .SpMyDrafts, .SpDashboard, .SpOptions, .SpCog .SpBookmarks, .SpInbox, .SpNotifications, .SpEditProfile, .SpMessage, .SpMyDiscussions, .SpDiscussions, .SpComments{display: inline-block;min-height: 14px;min-width: 14px;background: url("https://i.vgy.me/x6Knuf.png") 0 0 no-repeat transparent;background-position: 14px 14px;vertical-align: top;margin: 4px 0 0 0}
.MenuItems .Sprite, .NavButton > .Sprite{margin: 1px 4px 0 0}
.NavButton.Handle .Sprite{margin: 0}
.NavButton.ButtonGroup .SpDropdownHandle{margin: 0}
.MeBox .Sprite16{margin: 0}
.SpActivity, .SpPublicActivities{background-position: -222px -101px}
.SpModeratorActivities, .SpMod{background-position: -293px -54px}
.SpAdminActivities{background-position: -268px -53px}
.SpUnansweredQuestions{background-position: -102px -278px}
.SpThumbnail{background-position: -246px -101px}
.SpPicture, .SpPhoto{background-position: -269px -29px}
.SpPassword{background-position: -317px -101px}
.SpAllCategories{background-position: -150px -78px}
.SpMyDrafts{background-position: -270px -78px}
.SpEdit{background-position: -149px -52px}
.SpEditProfile{background-position: -245px -29px}
.SpComments{background-position: -174px -78px}
.SpMyDiscussions{background-position: -342px -30px}
.SpDiscussions{background-position: -246px -78px}
.SpMessage{background-position: -99px -101px}
.SpInbox{background-position: -99px -102px}
.SpBookmarks{background-position: -77px -78px}
.SpPreferences, .SpNotifications{background-position: -174px -101px}
.SpQuote{background-position: -317px -6px}
.SpSignatures{background-position: -149px -101px}
.SpDashboard, .SpOptions, .SpCog{background-position: -221px -53px}
.SpInfraction, .SpWarn, .SpWarnings{background-position: -100px -52px}
.SpBan{background-position: -317px -29px}
.SpIgnoreList, .SpDelete{background-position: -341px -5px}
.SpWhosOnline{background-position: -293px -29px}
`;
    const MOB_DARK_CSS = `:root{--neutral-shade-0:black;--neutral-shade-1:#0a0a0e;--neutral-shade-2:#15151b;--neutral-shade-3:#222225;--neutral-shade-6:#373741;--neutral-shade-9:#aaa;--neutral-shade-16:#eee;--highlight-shade-1:rgba(0, 0, 0, 0.9);--highlight-shade-14:rgba(255, 255, 255, 0.2);--highlight-shade-15:rgba(255, 255, 255, 0.1);--highlight-shade-16:rgba(255, 255, 255, 0.06);--primary:#22ad5d;--secondary:orange;--color-info:#1e79a7;--color-warn:#dcb727;--color-alert:#d00;--trans-3:0.7;--trans-4:0.6;--icon-brightness:0.8;--image-opacity:inherit;--image-grayscale:0}
a.PhotoWrap[href="/profile/FAT32"]::before,a[title=FAT32]::before{-webkit-filter:invert(1);filter:invert(1)}
a.PhotoWrap::before,a::before,img{opacity:inherit;opacity:var(--image-opacity);-webkit-filter:grayscale(0);-webkit-filter:grayscale(var(--image-grayscale));filter:grayscale(0);filter:grayscale(var(--image-grayscale))}
body{background:#222225!important;background:var(--neutral-shade-3)!important;border:0}
#Content .BoxFilter .Active a,#Foot,.BreadcrumbsWrapper,.ButtonGroup.Open .NavButton.Handle,.Count,.DismissMessage a.Dismiss,.NavButton,.WarningMessage,.editor-file-preview,.editor-file-preview .file-data .filename,.userContent h1,.userContent h2,.userContent h3,.userContent h4,.userContent h5,.userContent h6,a.Close,body,h1,h2,h3,h4,h5,h6,span.Count{color:#eee;color:var(--neutral-shade-16)}
.Discussion .Author .PhotoWrap{margin:0 4px 0 0;float:none;vertical-align:middle;width:24px;height:24px;overflow:hidden}
.Discussion .Author .PhotoWrap .ProfilePhoto{width:100%;height:100%}
.Discussion .Author .Username,.Discussion .AuthorWrap .AuthorInfo .RoleTitle{vertical-align:middle}
.EmotifyDropdown,.OptionsTitle,.ReactSprite,.Sprite,.Sprite16,.TinyProgress,a.Bookmark:hover{-webkit-filter:invert(.8);-webkit-filter:invert(var(--icon-brightness));filter:invert(.8);filter:invert(var(--icon-brightness))}
#Foot a,.BreadcrumbsWrapper .Breadcrumbs a,.Pager a,a,ul.Activities .Excerpt a,ul.Activities .Meta a{color:#22ad5d;color:var(--primary)}
#Foot a:hover,#Panel .PanelInfo a:hover,.BreadcrumbsWrapper .Breadcrumbs a:hover,.FlyoutMenu a:hover,.atwho-view strong,a.Close:hover,a.TextColor:hover,a:hover,a:hover .TextColor,ul.Activities .Excerpt a:hover,ul.Activities .Meta a:hover{color:orange;color:var(--secondary)}
.Button,a.Button,button{background:#000;background:var(--neutral-shade-0);border:1px solid #373741;border:1px solid var(--neutral-shade-6);-webkit-box-shadow:none;box-shadow:none;color:#eee;color:var(--neutral-shade-16);text-shadow:none;cursor:pointer}
.Button.Active,.Button:active,.Button:focus,.Button:hover,.ButtonGroup.Open .Button.Handle,a.Button:hover,button:active,button:focus,button:hover{background:orange;background:var(--secondary);color:#000;color:var(--neutral-shade-0);border-color:transparent}
@-webkit-keyframes highlight{0%,10%{background-color:#000;background-color:var(--neutral-shade-0)}}
@keyframes highlight{0%,10%{background-color:#000;background-color:var(--neutral-shade-0)}}
.highlight-effect{-webkit-animation:.8s highlight;animation:.8s highlight}
.Count,div.Spoiler,div.Spoiler.SpoilerConfigured,span.Count{background:rgba(255,255,255,.1);background:var(--highlight-shade-15)}
.Banner ul{background:#22ad5d;background:var(--primary)}
.Banner ul li a.MarkAllViewed,.Buttons .Back,.editor .icon.editor-toggle-fullpage-button{display:none}
.Banner ul li a.NewConversation,.Banner ul li a.NewDiscussion,.Banner ul li a.Search{border-left:1px solid #222225;border-left:1px solid var(--neutral-shade-3)}
.Banner ul li a .Alert{line-height:1}
.Banner ul li a.SignIn{border-left:0}
.Banner ul li a.NewConversation,.Banner ul li a.NewDiscussion{right:29px;padding:3px 5px}
.Banner ul li a:hover,.Border{background:rgba(255,255,255,.2);background:var(--highlight-shade-14)}
.Pager .Highlight.Highlight{background:#22ad5d;background:var(--primary);color:#000;color:var(--neutral-shade-0);padding:0 2px}
.Pager a:hover,.Pager span:hover{background:0 0;text-decoration:underline}
.FormWrapper,body.Profile.EditMode #Content form,ul.Discussions{background:0 0}
.Discussions .DataList .Item,.Item{background:#15151b;background:var(--neutral-shade-2);opacity:1}
.Discussions .DataList .Item.Read,.Item.Read{background:0 0;opacity:1}
.Discussions .DataList .Item.Read .ItemContent.Discussion{opacity:.7;opacity:var(--trans-3)}
.Mine .Tag,.Tag{background:orange;background:var(--secondary);color:#000;color:var(--neutral-shade-0);font-weight:700;border:0}
#ConversationForm label,.DataList .Meta,.DiscussionForm label,.Gloss,.ItemDiscussion .Meta,.PopList .Meta,.userContent .meta{color:#aaa;color:var(--neutral-shade-9)}
.HasNew{background:#dcb727;background:var(--color-warn)}
.Options{position:relative;z-index:1}
.DataList .Item,.NarrowList .Item,.PopList .Item{background:0 0;border:0}
.DataList .Item,.NarrowList .Item{border-bottom:1px solid #aaa;border-bottom:1px solid var(--neutral-shade-9)}
.Activities a.CommentLink,.Activities a.CommentLink:hover,.DataList .Item:last-child,.NarrowList .Item:last-child{border:0}
.Signature{border-top:1px solid #aaa;border-top:1px solid var(--neutral-shade-9);line-height:1.3;font-size:75%;opacity:.6;opacity:var(--trans-4)}
div.bsap_1306248 img{background:#eee;background:var(--neutral-shade-16)}
.MenuItems a,.MenuItems a:active,.MenuItems a:link,.MenuItems a:visited,div.bsap_1306248 a,div.bsap_1306248 iframe{color:#eee!important;color:var(--neutral-shade-16)!important}
.MenuItems{background:#15151b;background:var(--neutral-shade-2);border:0}
.MenuItems a:hover{background-color:orange!important;background-color:var(--secondary)!important;color:#000!important;color:var(--neutral-shade-0)!important}
.Flyout:after,.Flyout:before{border-bottom:7px solid #15151b;border-bottom:7px solid var(--neutral-shade-2)}
#quoteButton{background:#000;background:var(--neutral-shade-0);border:1px solid #eee;border:1px solid var(--neutral-shade-16);color:#eee;color:var(--neutral-shade-16)}
#quoteButton:focus,#quoteButton:hover{background:orange;background:var(--secondary);border-color:transparent;color:#000;color:var(--neutral-shade-0)}
.atwho-view,div.token-input-dropdown,div.token-input-dropdown ul li,div.token-input-dropdown ul li.token-input-dropdown-item,div.token-input-dropdown ul li.token-input-dropdown-item2{background:#0a0a0e;background:var(--neutral-shade-1)}
.atwho-view .cur,div.token-input-dropdown ul li.token-input-selected-dropdown-item,li.token-input-selected-token,mark{background:orange;background:var(--secondary);color:#000;color:var(--neutral-shade-0)}
.atwho-view .cur strong{color:#000;color:var(--neutral-shade-0)}
.Activities a.CommentLink,.Activities a.CommentLink:hover,input.DateBox,input.InputBox,input.SmallInput,select,textarea,textarea.InputBox,ul.token-input-list,ul.token-input-list li input{background:#0a0a0e;background:var(--neutral-shade-1);color:#eee;color:var(--neutral-shade-16)}
.PasswordStrength .Background,input.InputBox:focus,input.SmallInput:focus,textarea:focus{background:#000;background:var(--neutral-shade-0)}
.Preview{background:0 0;color:#eee;color:var(--neutral-shade-16)}
.editor .editor-sep{border-left-color:rgba(255,255,255,.2);border-left-color:var(--highlight-shade-14)}
.editor .icon:hover,.editor-dd-emoji+.editor-insert-dialog .emoji-wrap:hover,.editor-dropdown-open>.editor-action,.wysihtml5-action-active,.wysihtml5-command-active,.wysihtml5-command-dialog-opened{background-color:rgba(255,255,255,.2);background-color:var(--highlight-shade-14)}
.EmoticonBox,.EmoticonContainer{background-color:#0a0a0e;background-color:var(--neutral-shade-1)}
.EmoticonBox:hover{border-color:transparent}
.Buttons .PreviewButton{display:inline-block!important}
.editor-file-preview{background-color:#0a0a0e;background-color:var(--neutral-shade-1);border:0;text-shadow:none}
.ButtonGroup.Open .NavButton.Handle,.NavButton,code,pre{background:#000;background:var(--neutral-shade-0);border-color:transparent}
blockquote.Quote,blockquote.UserQuote{background:rgba(255,255,255,.06);background:var(--highlight-shade-16);border-left:4px solid rgba(255,255,255,.1);border-left:4px solid var(--highlight-shade-15)}
dl.About dt{color:#333;-webkit-filter:invert(.8);-webkit-filter:invert(var(--icon-brightness));filter:invert(.8);filter:invert(var(--icon-brightness))}
#Content .FilterMenu li.Active a{border-bottom:1px solid #eee;border-bottom:1px solid var(--neutral-shade-16)}
form.Activity{background:0 0;border-bottom:0}
a.ChangePicture{z-index:10}
.PasswordStrength .Separator,div.Popup .Body{background:#222225;background:var(--neutral-shade-3)}
.Loading{border-bottom:none;-webkit-filter:invert(.8);-webkit-filter:invert(var(--icon-brightness));filter:invert(.8);filter:invert(var(--icon-brightness))}
div.Popup .Border{width:auto;max-width:640px}
.Info,.InfoMessage{background:#aaa;background:var(--neutral-shade-9)}
.CasualMessage,.Info,.InfoMessage{border-color:transparent;color:#eee;color:var(--neutral-shade-16)}
.CasualMessage{background:#1e79a7;background:var(--color-info)}
.WarningMessage,div.Warning,span.Warning{background:#d00;border-color:transparent}
.WarningMessage{background:var(--color-alert)}
.DismissMessage a.Dismiss:hover{background:0 0;color:orange;color:var(--secondary)}
div.Warning,span.Warning{background:var(--color-alert);color:#eee;color:var(--neutral-shade-16);text-shadow:none}
.InformMessages .InformMessage{background:rgba(0,0,0,.9)!important;background:var(--highlight-shade-1)!important}
.TempWarningPeriodWrap select{margin:4px 8px 4px 3px}
`;
    const MOB_POCKET_CSS = `.Banner ul li a.MarkAllViewed{display: none}
.grecaptcha-badge{visibility:hidden}
.PoweredByVanilla{display:none}
.FootMenu{margin:0 0 20px}
.Banner ul li.let-mobile-categories{position: absolute !important;top: 0 !important;right: 87px !important;float: none !important;z-index: 7}
.Banner ul li.let-mobile-categories > a, .Banner ul li.let-mobile-theme-control > a, .Banner ul li.let-mobile-compose-shortcut > a, .Banner ul li.let-mobile-search-shortcut > a, .Banner ul li a.NewDiscussion, .Banner ul li a.NewConversation{position: absolute !important;top: -2px !important;display: flex !important;align-items: center !important;justify-content: center !important;width: 28px !important;height: 30px !important;box-sizing: border-box !important;margin: 0 !important;padding: 0 !important;border: 0 !important;background: transparent !important;color: #fff !important;z-index: 7}
.Banner ul li.let-mobile-categories > a{right: 0 !important}
.Banner ul li.let-mobile-theme-control > a{right: 59px !important;border-left: 1px solid #627AAD !important;cursor: pointer}
.Banner ul li.let-mobile-compose-shortcut > a, .Banner ul li a.NewDiscussion, .Banner ul li a.NewConversation{right: 31px !important;border-left: 1px solid #627AAD !important}
.Banner ul li.let-mobile-search-shortcut > a{right: 3px !important;border-left: 1px solid #627AAD !important}
.Banner ul li.let-mobile-categories > a::after{content: none !important;display: none !important}
.Banner ul li a.NewDiscussion img, .Banner ul li a.NewConversation img, .Banner ul li a.NewDiscussion em, .Banner ul li a.NewConversation em{display: none !important}
.Banner ul .let-mobile-modern-icon{display: block !important;width: 19px !important;height: 19px !important;max-width: none !important;max-height: none !important;flex: 0 0 19px;color: #fff !important;stroke: currentColor;stroke-width: 2px;fill: none;transform: translateY(1px) !important}
.Banner ul li.let-mobile-theme-control .let-mobile-theme-icon{display: flex !important;align-items: center !important;justify-content: center !important;width: 19px !important;height: 19px !important;padding: 0 !important;transform: none !important;color: #fff !important}
.Banner ul li.let-mobile-theme-control > a > span.let-mobile-theme-icon{background: transparent !important;border: 0 !important;box-shadow: none !important}
.Banner ul li.let-mobile-categories > a:focus-visible, .Banner ul li.let-mobile-theme-control > a:focus-visible, .Banner ul li.let-mobile-compose-shortcut > a:focus-visible, .Banner ul li.let-mobile-search-shortcut > a:focus-visible, .Banner ul li a.NewDiscussion:focus-visible, .Banner ul li a.NewConversation:focus-visible{outline: 2px solid #fff;outline-offset: -2px}
.Banner ul.let-mobile-guest > li.SignInItem{position: absolute !important;top: -2px !important;right: 3px !important;width: 56px !important;height: 30px !important;float: none !important;clear: none !important;margin: 0 !important;padding: 0 !important;z-index: 8}
.Banner ul.let-mobile-guest > li.SignInItem > a{position: static !important;display: flex !important;align-items: center !important;justify-content: center !important;width: 100% !important;height: 100% !important;margin: 0 !important;padding: 1px 0 0 !important;border: 0 !important;border-left: 1px solid #627AAD !important;box-sizing: border-box !important;background: transparent !important;color: #fff !important;font-size: 11px !important;font-weight: 700 !important;line-height: 1.2 !important;white-space: nowrap !important;text-decoration: none !important}
.Banner ul.let-mobile-guest > li.SignInItem > a:focus-visible{outline: 2px solid #fff;outline-offset: -2px}
.Banner ul.let-mobile-guest li .Search, .Banner ul.let-mobile-guest li.let-mobile-search-shortcut, .Banner ul.let-mobile-guest li.let-mobile-compose-shortcut, .Banner ul.let-mobile-guest li a.NewDiscussion, .Banner ul.let-mobile-guest li a.NewConversation{display: none !important}
div.bsap_1306248 a, div.bsap_1306248 iframe{display: inline-block !important;float: none !important}
#let-mobile-footer-2026{width: 100%;max-width: 100%;box-sizing: border-box}
#let-mobile-footer-2026 .let-mf-ads{width: 100%;box-sizing: border-box;padding: 0 16px;margin: 12px auto 22px;text-align: center}
#let-mobile-footer-2026 #bsap_1306248{max-width: 100%;margin: 0;padding: 0;font-size: 0;line-height: 0;text-align: center}
#let-mobile-footer-2026 .let-mf-panel{background: #414141;color: #f5f5f5;margin: 0;padding: 16px 16px 17px;border-radius: 10px;box-sizing: border-box;overflow: hidden;text-align: center}
#let-mobile-footer-2026 .let-mf-nav{display: grid;grid-template-columns: repeat(2, minmax(0, 1fr));gap: 0 10px;margin: 0;padding: 0}
#let-mobile-footer-2026 .let-mf-nav a{display: flex;justify-content: center;align-items: center;min-height: 36px;padding: 4px;box-sizing: border-box;color: #f5f5f5 !important;font-size: 14px !important;font-weight: 500;line-height: 1.3;text-align: center;text-decoration: none !important}
#let-mobile-footer-2026 .let-mf-nav a:hover{color: #86dba0 !important}
#let-mobile-footer-2026 .let-mf-up{color: #86dba0;margin-left: 5px;font-size: 16px}
#let-mobile-footer-2026 .let-mf-social{display: flex;justify-content: center;align-items: center;gap: 12px;margin: 8px 0 0;padding: 12px 0 0;border-top: 1px solid rgba(255,255,255,0.15)}
#let-mobile-footer-2026 .let-mf-social a{display: inline-flex;justify-content: center;align-items: center;width: 36px;height: 36px;border-radius: 50%;border: 1px solid rgba(255,255,255,0.18);background: rgba(255,255,255,0.05);text-decoration: none;box-sizing: border-box}
#let-mobile-footer-2026 .let-mf-social img{width: 19px;height: 19px;display: block;object-fit: contain;filter: grayscale(1) brightness(0) invert(1)}
#let-mobile-footer-2026 .let-mf-copyright{margin: 11px 0 0;padding: 0;color: #c5cac5;font-size: 11px !important;font-weight: 400;line-height: 1.55;text-align: center}
#let-mobile-footer-2026 .let-mf-copyright a{color: #c5cac5 !important;font-size: inherit !important;text-decoration: none !important}
#let-mobile-footer-2026 .let-mf-copyright a:hover{color: #86dba0 !important}
#let-mobile-footer-2026 a:focus-visible{outline: 2px solid #86dba0;outline-offset: 3px}
`;
    const MOB_FIX_CSS = `#Head, #Body > .Row, #Panel{display: none !important}
#Content > .ListHeading.let-mobile-crumb, #Content > .Tabs.let-mobile-empty{display: none !important}
#vanilla_discussions_index #Content > .ListHeading{display: none !important}
.Banner ul li a span.Alert{padding: 0 3px;margin-left: 2px}
.Message img:not(.emoji), .userContent img:not(.emoji), .Signature img:not(.emoji){max-width: 100%;height: auto}
.Message, .userContent{overflow-wrap: anywhere}
.let-classic-mobile-switch{text-align: center;margin: 10px 0}
.Banner{position: relative}
.Banner ul li.let-mobile-menu{position: absolute !important;top: 0 !important;right: 115px !important;float: none !important;z-index: 7}
.Banner ul li.let-mobile-menu > a{position: absolute !important;top: -2px !important;right: 0 !important;display: flex !important;align-items: center !important;justify-content: center !important;width: 28px !important;height: 30px !important;box-sizing: border-box !important;margin: 0 !important;padding: 0 !important;border: 0 !important;background: transparent !important;color: #fff !important;z-index: 7}
#Frame > .Banner ul li.let-mobile-categories > a{border-left: 1px solid #627AAD !important}
.let-mobile-menu-panel{position: absolute;top: 28px;right: 0;z-index: 50;min-width: 190px;background: #fff;border: 1px solid #ccc;border-top: 0;box-shadow: 0 3px 8px rgba(0,0,0,.25)}
.Banner ul li.let-mobile-menu > a:focus:not(:focus-visible){outline: none}
.let-mobile-menu-panel[hidden]{display: none}
.let-mobile-menu-panel a{display: block;padding: 10px 14px;border-bottom: 1px solid #e5e5e5;font-size: 14px;font-weight: bold;color: #333 !important;text-decoration: none}
.let-mobile-menu-panel a:last-child{border-bottom: 0}
html.let-dark .let-mobile-menu-panel{background: #262626;border-color: #444}
html.let-dark .let-mobile-menu-panel a{color: #ddd !important;border-bottom-color: #3a3a3a}
`;
    const MOBILE_UA = /Mobi|Android|iPhone|iPod|BlackBerry|Opera Mini|IEMobile|webOS/i;
    const PHONE_BUILD = false;
    let mobile = PHONE_BUILD || MOBILE_UA.test(navigator.userAgent || '');
    const darkStyle = document.createElement('style');
    darkStyle.id = 'let-classic-dark';
    darkStyle.media = 'not all';
    const pocketStyle = document.createElement('style');
    pocketStyle.id = 'let-classic-mobile-pockets';
    pocketStyle.textContent = MOB_POCKET_CSS;
    let newDark = null;
    const darkListeners = [];
    const isDark = () => (newDark ? newDark.media !== 'not all' : pref === 'dark');
    function syncDark() {
        const on = isDark();
        darkStyle.media = on ? 'all' : 'not all';
        if (document.documentElement) document.documentElement.classList.toggle('let-dark', on);
        darkListeners.forEach((f) => f(on));
    }
    function takeOverDark() {
        const s = document.getElementById('LetDarkTheme');
        if (!s) return;
        if (s.textContent) s.textContent = '';
        if (s === newDark) return;
        newDark = s;
        new MutationObserver(syncDark).observe(s, { attributes: true, attributeFilter: ['media'] });
        placeDark();
        syncDark();
    }
    function placeDark() {
        const head = document.head;
        if (!head) return;
        if (mobile) {
            if (head.lastElementChild === pocketStyle) return;
            head.appendChild(darkStyle);
            head.appendChild(pocketStyle);
            return;
        }
        if (head.lastElementChild === darkStyle) return;
        head.appendChild(darkStyle);
        pocketStyle.remove();
    }
    const BLOCKED = [
        /\/applications\/dashboard\/design\/style\.css/,
        /\/applications\/dashboard\/design\/style-compat\.css/,
        /\/themes\/lowendtalk\/design\//,
        /\/applications\/vanilla\/design\/reactions\.css/,
        /\/applications\/vanilla\/design\/tag\.css/,
        /\/plugins\/LowEndModeration\/design\/moderation\.css/,
        /\/plugins\/DiscussionPolls\/design\/discussionpolls\.css/,
    ];
    const BASE_ANCHOR = /\/applications\/dashboard\/design\/style\.css/;
    const OVERRIDE_ANCHOR = /\/themes\/lowendtalk\/design\/custom\.css/;
    const makeStyle = (id, css) => {
        const s = document.createElement('style');
        s.id = id;
        s.textContent = css;
        return s;
    };
    const baseStyle = makeStyle('let-classic-base', '');
    const overrideStyle = makeStyle('let-classic-override', '');
    function applyMode() {
        if (mobile) {
            baseStyle.textContent = MOB_BASE_CSS;
            overrideStyle.textContent = MOB_OVERRIDE_CSS + FIX_CSS + MOB_FIX_CSS;
            darkStyle.textContent = MOB_DARK_CSS;
            return;
        }
        baseStyle.textContent = BASE_CSS;
        overrideStyle.textContent = OVERRIDE_CSS + FIX_CSS + FIX_SMALL_CSS;
        darkStyle.textContent = OLD_DARK_CSS;
    }
    applyMode();
    const isSheet = (n) => n.nodeType === 1 && n.tagName === 'LINK' && /stylesheet/i.test(n.rel || '');
    function handle(node) {
        if (!isSheet(node)) return;
        const href = node.href || node.getAttribute('href') || '';
        if (!BLOCKED.some((r) => r.test(href))) return;
        if (BASE_ANCHOR.test(href) && !baseStyle.isConnected) node.before(baseStyle);
        if (OVERRIDE_ANCHOR.test(href) && !overrideStyle.isConnected) node.before(overrideStyle);
        node.disabled = true;
        node.remove();
    }
    let pref = null;
    try { pref = localStorage.getItem('theme'); } catch (err) {  }
    const ck = /(?:^|;\s*)theme=(dark|light)/.exec(document.cookie);
    if (!pref && ck) pref = ck[1];
    const DARK_BG = mobile ? '#222225' : '#0a0a0e', LIGHT_BG = mobile ? '#fff' : '#cfc';
    const guard = document.createElement('style');
    guard.id = 'let-classic-guard';
    guard.textContent = 'html{background:' + (pref === 'dark' ? DARK_BG : LIGHT_BG) + '!important}' +
        (pref ? '' : '@media (prefers-color-scheme:dark){html{background:' + DARK_BG + '!important}}') +
        'html:not(.let-classic-ready) body{visibility:hidden!important;opacity:0!important}';
    function placeGuard() {
        const root = document.documentElement;
        if (!root || guard.isConnected || root.classList.contains('let-classic-ready')) return;
        (document.head || root).appendChild(guard);
    }
    function release() {
        const root = document.documentElement;
        if (!root) return;
        root.classList.add('let-classic-ready');
        requestAnimationFrame(() => guard.remove());
    }
    placeGuard();
    const fallback = setInterval(() => {
        if (document.readyState !== 'loading') { clearInterval(fallback); setTimeout(release, 500); }
    }, 1000);
    const obs = new MutationObserver((muts) => {
        try {
            placeGuard();
            for (const m of muts) for (const n of m.addedNodes) handle(n);
            takeOverDark();
        } catch (err) { letClassicReport(err); obs.disconnect(); }
    });
    obs.observe(document, { childList: true, subtree: true });
    document.querySelectorAll('link[rel~="stylesheet"]').forEach(handle);
    let started = false;
    function onReady() {
        if (started) return;
        started = true;
        const bodyClass = document.body ? document.body.classList : null;
        const pageSays = bodyClass && bodyClass.contains('isMobile') ? true : bodyClass && bodyClass.contains('isDesktop') ? false : mobile;
        if (!PHONE_BUILD && pageSays !== mobile) { mobile = pageSays; applyMode(); }
        const head = document.head || document.documentElement;
        if (!baseStyle.isConnected) head.prepend(baseStyle);
        if (!overrideStyle.isConnected) head.append(overrideStyle);
        document.querySelectorAll('link[rel~="stylesheet"]').forEach(handle);
        obs.disconnect();
        obs.observe(head, { childList: true });
        takeOverDark();
        placeDark();
        syncDark();
        if (mobile) {
            try { fixMarkup(); } catch (err) { console.error('[LowEndTalk Classic]', err); }
            buildMobile();
            release();
            return;
        }
        addThemeButton();
        fixMenu();
        try { fixMarkup(); } catch (err) { console.error('[LowEndTalk Classic]', err); }
        addMobileSwitch();
        release();
    }
    function fixMenu() {
        const menu = document.querySelector('#Head .SiteMenu');
        if (!menu || menu.dataset.letClassic) return;
        menu.dataset.letClassic = '1';
        const contact = [...menu.querySelectorAll('li.dropdown li')].find((li) => /^Contact Us$/i.test(li.textContent.trim()));
        const link = contact && contact.querySelector('a');
        if (link) {
            const li = document.createElement('li');
            const a = link.cloneNode(false);
            const strong = document.createElement('strong');
            strong.textContent = 'Contact Us';
            a.appendChild(strong);
            li.appendChild(a);
            contact.classList.add('let-classic-hidden');
            contact.closest('li.dropdown').after(li);
        }
        for (const n of [...menu.childNodes]) if (n.nodeType === 3) n.remove();
        for (const li of [...menu.children]) {
            li.before(document.createTextNode(' '));
            const a = li.querySelector(':scope > a');
            const label = a ? a.textContent.trim() : '';
            if (a && !/^Discussions$/i.test(label) && !li.classList.contains('let-classic-hidden') && !li.classList.contains('SiteMenu-phone')) {
                for (const n of [...li.childNodes]) if (n.nodeType === 3 && !n.textContent.trim()) n.remove();
                li.prepend(document.createTextNode(' '));
                li.append(document.createTextNode(' '));
            }
        }
        menu.append(document.createTextNode(' '));
    }
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    function oldDate(text) {
        const m = /^([A-Z][a-z]{2})[a-z]*\.? (\d{1,2}), (\d{4})$/.exec(text.trim());
        if (m) {
            const month = MONTHS.find((x) => x.startsWith(m[1]));
            if (month) return +m[3] === new Date().getFullYear() ? month + ' ' + m[2] : month + ' ' + m[3];
        }
        const t = /^(\d{1,2}:\d{2})\s*([ap])\.?m\.?$/i.exec(text.trim());
        if (t) return t[1] + t[2].toUpperCase() + 'M';
        return null;
    }
    const ABOUT_ORDER = ['Name', 'Email', 'Joined', 'Visits', 'LastActive', 'Roles', 'ProfileExtend', 'Thanked'];
    const ABOUT_KEYS = { 'email': ['Email', 'Email'], 'roles': ['Roles', 'Roles'], 'join date': ['Joined', 'Joined'], 'joined': ['Joined', 'Joined'],
        'visits': ['Visits', 'Visits'], 'last active': ['LastActive', 'Last Active'], 'thanked': ['Thanked', 'Thanked'] };
    const ABOUT_SKIP = /^(posts|points|verified representative of)$/i;
    function buildAbout() {
        const about = document.querySelector('#Content .Profile .User > .About');
        if (!about || about.classList.contains('let-classic-about')) return true;
        const pairs = [];
        for (const tr of about.querySelectorAll('table tr')) {
            const th = tr.querySelector('th'), td = tr.querySelector('td');
            if (th && td) pairs.push([th.textContent.trim(), td]);
        }
        for (const item of about.querySelectorAll('[class*="Stat-styles-statItem"]')) {
            const label = item.querySelector('[class*="Stat-styles-statLabel"]'), data = item.querySelector('[class*="Stat-styles-statData"]');
            if (label && data) pairs.push([label.textContent.trim(), data]);
        }
        if (!pairs.length) return false;
        const name = document.querySelector('#Content .Profile .User h1');
        const entries = [];
        if (name) entries.push(['Name', 'Username', document.createTextNode(name.textContent.trim())]);
        for (const [label, el] of pairs) {
            if (ABOUT_SKIP.test(label)) continue;
            const known = ABOUT_KEYS[label.toLowerCase()];
            const value = document.createDocumentFragment();
            const text = el.textContent.trim();
            const converted = known && (known[0] === 'Joined' || known[0] === 'LastActive') ? oldDate(text) : null;
            if (known && known[0] === 'Roles') {
                const tokens = [...el.querySelectorAll('span > span, li')].map((e) => e.textContent.trim()).filter(Boolean);
                value.append(tokens.length ? tokens.join(', ') : text);
            } else if (known && known[0] === 'Thanked') {
                value.append(text.replace(/\s*\(.*\)\s*$/, '').replace(/[,\s]/g, ''));
            } else if (converted) {
                const time = el.querySelector('time');
                const t = document.createElement('time');
                if (time && time.getAttribute('datetime')) t.setAttribute('datetime', time.getAttribute('datetime'));
                t.title = time ? (time.title || text) : text;
                t.textContent = converted;
                value.append(t);
            } else {
                for (const n of el.childNodes) value.append(n.cloneNode(true));
                for (const e of value.querySelectorAll('*')) {
                    e.removeAttribute('style');
                    for (const c of [...e.classList]) if (/^css-/.test(c)) e.classList.remove(c);
                }
            }
            entries.push(known ? [known[0], known[1], value] : ['ProfileExtend', label, value]);
        }
        entries.forEach((e, i) => { e.push(i); });
        entries.sort((a, b) => (ABOUT_ORDER.indexOf(a[0]) - ABOUT_ORDER.indexOf(b[0])) || (a[3] - b[3]));
        const h2 = document.createElement('h2');
        h2.className = 'H';
        h2.textContent = 'About';
        const dl = document.createElement('dl');
        dl.className = 'About';
        if (about.querySelector('.Tag-Banned') || document.querySelector('#Content .Profile .User > .Photo.Banned')) {
            const dd = document.createElement('dd');
            dd.className = 'Value';
            const tag = document.createElement('span');
            tag.className = 'Tag Tag-Banned';
            tag.textContent = 'Banned';
            dd.append(tag);
            dl.append(dd, document.createTextNode(' '));
        }
        for (const [cls, label, value] of entries) {
            if (!value.childNodes.length && !value.textContent) continue;
            const dt = document.createElement('dt');
            dt.className = cls;
            dt.textContent = label;
            const dd = document.createElement('dd');
            dd.className = cls;
            dd.append(value);
            dl.append(dt, document.createTextNode(' '), dd, document.createTextNode(' '));
        }
        about.classList.add('let-classic-about');
        about.prepend(h2, dl);
        return true;
    }
    function watchAbout() {
        if (buildAbout()) return;
        const about = document.querySelector('#Content .Profile .User > .About');
        const mo = new MutationObserver(() => { if (buildAbout()) mo.disconnect(); });
        mo.observe(about, { childList: true, subtree: true });
        setTimeout(() => mo.disconnect(), 15000);
    }
    function plainVideos(root) {
        for (const wrap of root.querySelectorAll('#Status .VideoWrap, li.Activity .VideoWrap')) {
            const link = wrap.querySelector('.VideoPreview a[href]');
            if (!link) continue;
            const a = document.createElement('a');
            a.href = link.href;
            a.textContent = link.textContent.trim() || link.href;
            a.rel = 'nofollow';
            wrap.replaceWith(a);
        }
    }
    function watchVideos() {
        plainVideos(document);
        const list = document.querySelector('ul.DataList.Activities');
        if (list) new MutationObserver(() => plainVideos(list)).observe(list, { childList: true, subtree: true });
    }
    function fixMarkup() {
        watchAbout();
        watchVideos();
        const hist = document.querySelector('.Warnings .WarningToggleHistory');
        if (hist && !hist.dataset.letClassic) {
            hist.dataset.letClassic = '1';
            const label = () => { if (hist.textContent !== 'Toggle History') hist.textContent = 'Toggle History'; };
            label();
            new MutationObserver(label).observe(hist, { childList: true, characterData: true, subtree: true });
        }
        for (const a of document.querySelectorAll('#Foot .let-footer-links a, #Foot .let-footer-mobile a')) {
            if (a.textContent.trim() !== 'Contact Us') continue;
            const prev = a.previousSibling, next = a.nextSibling;
            if (a.closest('.let-footer-mobile') && prev && prev.nodeType === 3) prev.textContent = prev.textContent.replace(/\s*\|\s*$/, '');
            else if (next && next.nodeType === 3) next.textContent = next.textContent.replace(/^\s+/, '');
            a.remove();
        }
        const select = document.querySelector('div.Tabs .selectBox');
        const controls = document.querySelector('#Content .PageControls.Top') || document.querySelector('.PageControls.Top');
        if (select && controls) controls.prepend(select);
        for (const c of document.querySelectorAll('.Breadcrumbs .Crumb')) {
            const prev = c.previousSibling, next = c.nextSibling;
            if (!(prev && prev.nodeType === 3 && /\s$/.test(prev.textContent))) c.before(document.createTextNode(' '));
            if (!(next && next.nodeType === 3 && /^\s/.test(next.textContent))) c.after(document.createTextNode(' '));
        }
        const box = document.querySelector('.Box.BoxCategories');
        const list = box && box.querySelector('.PanelInfo.PanelCategories');
        if (box && list && !box.dataset.letClassic) {
            box.dataset.letClassic = '1';
            const toggle = box.querySelector('h4 .BoxCategories-Toggle');
            if (toggle) toggle.replaceWith(document.createTextNode(toggle.textContent));
            let open = true;
            const flip = () => {
                open = !open;
                box.classList[open ? 'add' : 'remove']('cat-expand');
                list.style.display = open ? 'block' : 'none';
            };
            box.addEventListener('click', flip);
            flip();
        }
        const guest = document.querySelector('.Box.GuestBox');
        if (guest && !guest.dataset.letClassic) {
            guest.dataset.letClassic = '1';
            const signIn = guest.querySelector('a.SignInPopup');
            const register = guest.querySelector('a.ApplyButton');
            if (signIn && register) {
                const h4 = document.createElement('h4');
                h4.textContent = 'Howdy, Stranger!';
                const p = document.createElement('p');
                p.textContent = "It looks like you're new here. If you want to get involved, click one of these buttons!";
                const buttons = document.createElement('div');
                buttons.className = 'P';
                signIn.className = 'Button Primary SignInPopup';
                register.className = 'Button ApplyButton';
                buttons.append(signIn, document.createTextNode(' '), register);
                guest.replaceChildren(document.createTextNode(' '), h4, document.createTextNode(' '), p, document.createTextNode(' '), document.createElement('p'), document.createTextNode(' '), buttons, document.createTextNode(' '));
            }
        }
        const notice = document.querySelector('.CasualMessage.GuestNotice');
        if (notice) {
            const links = [...notice.querySelectorAll('a')];
            const reg = links.find((a) => /register/i.test(a.href)), rules = links.find((a) => /rules/i.test(a.href));
            const msg = document.createElement('div');
            msg.className = 'DismissMessage CasualMessage';
            const a1 = document.createElement('a'); a1.href = reg ? reg.href : '/entry/register'; a1.textContent = 'Register';
            const a2 = document.createElement('a'); a2.href = rules ? rules.href : '/discussion/137719/lowendtalk-community-rules/p1'; a2.textContent = 'Community Rules';
            msg.append('New on LowEndTalk? Please ', a1, ' and read our ', a2, '. ', document.createElement('br'), document.createElement('br'),
                'All new Registrations are manually reviewed and approved, so a short delay after registration may occur before your account becomes active.');
            notice.replaceWith(msg);
        }
    }
    const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2a10 10 0 0 0-5 1.4 10 10 0 0 1 0 17.2A10 10 0 0 0 20 12 10 10 0 0 0 10 2z"/></svg>';
    const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15l3-3-3-3V4h-5l-3-3-3 3H4v5l-3 3 3 3v5h5l3 3 3-3h5v-5zm-8 3a6 6 0 1 1 0-12 6 6 0 0 1 0 12z"/></svg>';
    function addThemeButton() {
        const menu = document.querySelector('#Panel .MeBox .MeMenu') || document.querySelector('.MeBox .MeMenu');
        if (!menu || menu.querySelector('.let-classic-theme')) return;
        const btn = document.createElement('a');
        btn.className = 'MeButton let-classic-theme';
        btn.href = '#';
        btn.setAttribute('role', 'button');
        const paint = (on) => {
            btn.innerHTML = on ? SUN : MOON;
            btn.title = on ? 'Light mode' : 'Dark mode';
            btn.setAttribute('aria-label', btn.title);
        };
        btn.addEventListener('click', (e) => { e.preventDefault(); toggleTheme(); });
        darkListeners.push(paint);
        paint(isDark());
        menu.appendChild(btn);
    }
    function toggleTheme() {
        const siteToggle = document.querySelector('#Head .SiteShortcut.SiteThemeToggle') || document.querySelector('.SiteThemeToggle');
        if (siteToggle) { siteToggle.click(); return; }
        const next = isDark() ? 'light' : 'dark';
        try { localStorage.setItem('theme', next); } catch (err) {  }
        document.cookie = 'theme=' + next + '; path=/; max-age=31536000; samesite=lax; secure';
        if (newDark) newDark.media = next === 'dark' ? 'all' : 'not all';
        else { pref = next; syncDark(); }
    }
    const ICON_PATHS = {
        folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
        moon: '<path d="M20.985 12.486A9 9 0 0 1 11.514 3.015a9 9 0 1 0 9.47 9.47"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/><path d="m4.93 4.93 1.41 1.41m11.32 11.32 1.41 1.41M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41"/>',
        message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    };
    const mobileIcon = (name) => '<svg class="let-mobile-modern-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="19" height="19"' +
        ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
        ICON_PATHS[name] + '</svg>';
    function makeLink(href, text, cls) {
        const a = document.createElement('a');
        a.href = href;
        if (cls != null) a.className = cls;
        if (text != null) a.textContent = text;
        return a;
    }
    function addCount(a, from) {
        if (!from) return;
        const n = [...from.querySelectorAll('span, b, em, sup')].map((e) => e.textContent.trim()).find((t) => /^\d+\+?$/.test(t) && t !== '0');
        if (!n) return;
        const span = document.createElement('span');
        span.className = 'Alert';
        span.textContent = n;
        a.append(' ', span);
    }
    function addSiteMenu(banner, item) {
        const links = [];
        for (const li of document.querySelectorAll('#SiteMenu > li:not(.SiteMenu-phone)')) {
            const sub = li.querySelectorAll(':scope > ul a[href]');
            for (const a of sub.length ? sub : li.querySelectorAll(':scope > a[href]')) {
                const text = a.textContent.trim();
                if (text && !/^Mark All Viewed$/i.test(text)) links.push(a);
            }
        }
        if (!links.length) return;
        const panel = document.createElement('div');
        panel.className = 'let-mobile-menu-panel';
        panel.hidden = true;
        for (const a of links) {
            const copy = makeLink(a.getAttribute('href'), a.textContent.trim(), null);
            if (a.target) { copy.target = a.target; copy.rel = 'noopener'; }
            panel.appendChild(copy);
        }
        const toggle = makeLink('#', null, null);
        toggle.title = 'Menu';
        toggle.setAttribute('aria-label', 'Menu');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = mobileIcon('menu');
        const show = (open) => { if (open) panel.style.top = ((banner.querySelector('ul') || banner).getBoundingClientRect().height || 28) + 'px'; panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); };
        toggle.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); show(panel.hidden); });
        document.addEventListener('click', (e) => { if (!panel.hidden && !panel.contains(e.target)) show(false); });
        item('let-mobile-menu', toggle);
        banner.appendChild(panel);
    }
    function buildMobile() {
        const frame = document.getElementById('Frame');
        const body = document.getElementById('Body');
        const content = document.getElementById('Content');
        if (!frame || !body || !content || frame.querySelector(':scope > .Banner')) return;
        document.documentElement.classList.add('let-classic-mobile');
        const profile = document.querySelector('#Head .SiteMember-profile');
        const signedIn = !document.body.classList.contains('UserSignedOut') && !!(profile || document.querySelector('#Head .SiteMember'));
        const banner = document.createElement('div');
        banner.className = 'Banner';
        banner.setAttribute('role', 'banner');
        const ul = document.createElement('ul');
        ul.setAttribute('role', 'navigation');
        banner.appendChild(ul);
        const item = (cls, a) => {
            const li = document.createElement('li');
            if (cls) li.className = cls;
            li.appendChild(a);
            ul.append(li, ' ');
            return li;
        };
        item('', makeLink('/', 'LowEndTalk', ''));
        if (signedIn) {
            const label = profile && (profile.querySelector('.SiteMember-label') || profile);
            const name = (label && label.textContent.trim()) || 'Profile';
            const p = makeLink('/profile', name, 'ProfileLink');
            addCount(p, document.querySelector('#Head .SiteMember-notifications'));
            item('', p);
            const inbox = makeLink('/messages/all', 'Inbox', 'InboxLink');
            addCount(inbox, document.querySelector('#Head .SiteMember-inbox'));
            item('', inbox);
        }
        const cats = makeLink('/categories', null, '');
        cats.title = 'Browse Categories';
        cats.setAttribute('aria-label', 'Browse Categories');
        cats.innerHTML = mobileIcon('folder');
        item('let-mobile-categories', cats);
        addSiteMenu(banner, item);
        const shortcut = (cls, href, label, icon) => {
            const a = makeLink(href, null, null);
            a.title = label;
            a.setAttribute('aria-label', label);
            a.innerHTML = mobileIcon(icon);
            item(cls, a);
        };
        if (signedIn) {
            shortcut('let-mobile-search-shortcut', '/search', 'Search', 'search');
            const newDisc = document.querySelector('#Panel .BoxNewDiscussion a, #Panel a.BigButton.NewDiscussion, #Panel .BigButton');
            shortcut('let-mobile-compose-shortcut', (newDisc && newDisc.getAttribute('href')) || '/post/discussion', 'New discussion', 'message');
        } else {
            ul.classList.add('let-mobile-guest');
            const signIn = document.querySelector('#Panel .MeBox a.SignInPopup') || document.querySelector('a.SignInPopup');
            item('SignInItem', makeLink((signIn && signIn.getAttribute('href')) || '/entry/signin', 'Sign In', 'SignIn SignInPopup'));
        }
        const theme = makeLink('#', null, null);
        const themeIcon = document.createElement('span');
        themeIcon.className = 'let-mobile-theme-icon';
        themeIcon.setAttribute('aria-hidden', 'true');
        theme.appendChild(themeIcon);
        theme.addEventListener('click', (e) => { e.preventDefault(); toggleTheme(); });
        const paint = (on) => {
            themeIcon.innerHTML = mobileIcon(on ? 'sun' : 'moon');
            theme.title = on ? 'Switch to light mode' : 'Switch to dark mode';
            theme.setAttribute('aria-label', theme.title);
        };
        darkListeners.push(paint);
        paint(isDark());
        item('let-mobile-theme-control', theme);
        frame.prepend(banner);
        const wrap = document.createElement('div');
        wrap.className = 'BreadcrumbsWrapper';
        const crumbs = content.querySelector('.Breadcrumbs') || document.querySelector('#Body .Breadcrumbs');
        const tabs = crumbs && crumbs.closest('.Tabs');
        if (crumbs) {
            const home = crumbs.querySelector('.HomeCrumb');
            if (home) home.remove();
            const firstLabel = crumbs.querySelector('.CrumbLabel');
            for (const sep of [...crumbs.querySelectorAll('.Crumb')]) {
                if (firstLabel && !(sep.compareDocumentPosition(firstLabel) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
                for (const n of [sep.previousSibling, sep.nextSibling]) if (n && n.nodeType === 3 && !n.textContent.trim()) n.remove();
                sep.remove();
            }
            wrap.appendChild(crumbs);
        }
        if (!wrap.querySelector('.CrumbLabel')) {
            const heading = content.querySelector(':scope > .ListHeading') || content.querySelector('h1');
            const text = heading && heading.textContent.trim();
            if (text) {
                const out = crumbs || document.createElement('span');
                out.className = 'Breadcrumbs';
                const label = document.createElement('span');
                label.className = 'CrumbLabel  Last';
                const a = makeLink(location.pathname === '/' ? '/discussions' : location.pathname, text, null);
                label.appendChild(a);
                out.replaceChildren(label);
                if (!out.isConnected) wrap.appendChild(out);
                if (heading.matches('.ListHeading')) heading.classList.add('let-mobile-crumb');
            }
        }
        if (tabs && !tabs.querySelector('*')) tabs.classList.add('let-mobile-empty');
        body.prepend(wrap);
        wrap.after(content);
        const foot = document.getElementById('Foot');
        if (foot) {
            const menu = document.createElement('div');
            menu.className = 'FootMenu';
            const span = (a) => { const s = document.createElement('span'); s.appendChild(a); menu.append(s, ' '); };
            if (!PHONE_BUILD) span(makeLink('/profile/nomobile', 'Full Site', 'js-hijack'));
            if (signedIn) {
                const mav = document.querySelector('a.MarkAllViewed');
                span(makeLink((mav && mav.getAttribute('href')) || '/discussions/markallviewed', 'Mark All Viewed', 'MarkAllViewed Hijack'));
                const out = document.querySelector('a[href*="/entry/signout"]');
                if (out) span(makeLink(out.getAttribute('href'), 'Sign Out', ''));
            } else {
                const a = makeLink('/entry/signin', 'Sign In', 'SignInPopup');
                a.rel = 'nofollow';
                span(a);
            }
            foot.prepend(menu);
        }
    }
    function addMobileSwitch() {
        if (!MOBILE_UA.test(navigator.userAgent || '') || document.querySelector('.let-classic-mobile-switch')) return;
        const foot = document.getElementById('Foot');
        if (!foot) return;
        const div = document.createElement('div');
        div.className = 'let-classic-mobile-switch';
        div.appendChild(makeLink('/profile/nomobile/unset', 'Mobile Site', 'js-hijack'));
        foot.appendChild(div);
    }
    const safeReady = () => { try { onReady(); } catch (err) { letClassicReport(err); } };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', safeReady);
    else safeReady();
})(); } catch (err) { letClassicReport(err); }
