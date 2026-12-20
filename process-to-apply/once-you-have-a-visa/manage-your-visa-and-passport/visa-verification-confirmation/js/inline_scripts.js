(function (w, d, s, l, i) {
            w[l] = w[l] || []; w[l].push({
                'gtm.start':
                    new Date().getTime(), event: 'gtm.js'
            }); var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                    'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', 'GTM-KVWTHRKH');
    


        function setStyle(x) {
            document.getElementById(x).style.borderWidth = "1px";
            document.getElementById(x).style.borderColor = "#dedede";
            document.getElementById(x).style.borderStyle = "solid";
        }

        function unsetStyle(x) { document.getElementById(x).style.borderWidth = "0"; }    
    


//<![CDATA[
var theForm = document.forms['MainForm'];
if (!theForm) {
    theForm = document.MainForm;
}
function __doPostBack(eventTarget, eventArgument) {
    if (!theForm.onsubmit || (theForm.onsubmit() != false)) {
        theForm.__EVENTTARGET.value = eventTarget;
        theForm.__EVENTARGUMENT.value = eventArgument;
        theForm.submit();
    }
}
//]]>



//<![CDATA[
if (typeof(Sys) === 'undefined') throw new Error('ASP.NET Ajax client-side framework failed to load.');
//]]>



        var formElement = document.getElementById("MainForm");
        formElement.setAttribute('autocomplete', 'off');
    


//<![CDATA[
Sys.WebForms.PageRequestManager._initialize('ctl00$ctl00$innerContainer$mainContent$ScriptManager1', 'MainForm', [], [], [], 90, 'ctl00$ctl00');
	//]]>



        //Show spinner when user click the check button
        function showProgress() {
            var pb = document.getElementById("progressBar");
            pb.innerHTML = '<img src="../images/loading3.gif" style="margin-top:-5px;"/>';
            pb.style.display = '';
        }
        document.getElementById("innerContainer_mainContent_CheckButton").onclick = showProgress;

        //Disable the button when user click the check button
        window.onbeforeunload = DisableButton;
        function DisableButton() {
            var btn = document.getElementById("innerContainer_mainContent_CheckButton");
            btn.style.opacity = 0.5;
            btn.disabled = true;

            var FamilyNameControl = document.getElementById("innerContainer_mainContent_FamilyNameControl");
            FamilyNameControl.style.opacity = 0.5;
            FamilyNameControl.disabled = true;

            var NationalityControl = document.getElementById("innerContainer_mainContent_NationalityControl");
            NationalityControl.style.opacity = 0.5;
            NationalityControl.disabled = true;

            var PassportNumberControl = document.getElementById("innerContainer_mainContent_PassportNumberControl");
            PassportNumberControl.style.opacity = 0.5;
            PassportNumberControl.disabled = true;

            var VisaStartDateControl = document.getElementById("innerContainer_mainContent_VisaStartDateControl");
            VisaStartDateControl.style.opacity = 0.5;
            VisaStartDateControl.disabled = true;

            var DateOfBirthControl = document.getElementById("innerContainer_mainContent_DateOfBirthControl");
            DateOfBirthControl.style.opacity = 0.5;
            DateOfBirthControl.disabled = true;

            var GenderControl = document.getElementById("innerContainer_mainContent_GenderControl");
            GenderControl.style.opacity = 0.5;
            GenderControl.disabled = true;

            var chkVisaConsent = document.getElementById("innerContainer_mainContent_chkVisaConsent");
            chkVisaConsent.style.opacity = 0.5;
            chkVisaConsent.disabled = true;

            

        }
    


//<![CDATA[
var Page_ValidationSummaries =  new Array(document.getElementById("innerContainer_mainContent_Summary"));
//]]>



//<![CDATA[

(function(id) {
    var e = document.getElementById(id);
    if (e) {
        e.dispose = function() {
            Array.remove(Page_ValidationSummaries, document.getElementById(id));
        }
        e = null;
    }
})('innerContainer_mainContent_Summary');
Sys.Application.add_init(function() {
    $create(AjaxControlToolkit.CalendarBehavior, {"button":$get("innerContainer_mainContent_DatePickerControl1"),"firstDayOfWeek":1,"format":"dd/MM/yy","id":"innerContainer_mainContent_CalendarExtender1"}, null, null, $get("innerContainer_mainContent_DateOfBirthControl"));
});
Sys.Application.add_init(function() {
    $create(AjaxControlToolkit.CalendarBehavior, {"button":$get("innerContainer_mainContent_DatePickerControl2"),"firstDayOfWeek":1,"format":"dd/MM/yy","id":"innerContainer_mainContent_CalendarExtender2"}, null, null, $get("innerContainer_mainContent_VisaStartDateControl"));
});
//]]>
