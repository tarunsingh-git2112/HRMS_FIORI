sap.ui.define(["sap/ui/core/format/DateFormat"], function (DateFormat) {
	"use strict";
	return {
		
		fnClaimStatus: function (oValue) {
            if(oValue){
             if(oValue ==="P"){
                return "PENDING"; 
             }
             else if(oValue ==="A"){
                return "APPROVED";
             }else if(oValue ==="R"){
                return "REJECTED";
             }
            }
        },
        fnEditable:function(oValue){
            if(oValue === ""){
                return true;
            }else{
                return false;
            }
        },
         fnDate: function (t) {
            debugger;
            var e, r ="DD-MM-YYYY",
                a = t;
            switch (r || (r = "MM/dd/YYYY"),
            r = r.toUpperCase()) {
                case "DD.MM.YYYY":
                    e = /(\d{2})\.(\d{2})\.(\d{4})/;
                    a = t.replace(e, "$3-$2-$1");
                    break;
                case "MM.DD.YYYY":
                    e = /(\d{2})\.(\d{2})\.(\d{4})/;
                    a = t.replace(e, "$3-$1-$2");
                    break;
                case "YYYY.MM.DD":
                    e = /(\d{4})\.(\d{2})\.(\d{2})/;
                    a = t.replace(e, "$1-$2-$3");
                    break;
                case "DD-MM-YYYY":
                    e = /(\d{2})\-(\d{2})\-(\d{4})/;
                    a = t.replace(e, "$3-$2-$1");
                    break;
                case "MM/DD/YYYY":
                    e = /(\d{2})\/(\d{2})\/(\d{4})/;
                    a = t.replace(e, "$3-$1-$2");
                    break;
                case "YYYY/MM/DD":
                    e = /(\d{4})\/(\d{2})\/(\d{2})/;
                    a = t.replace(e, "$1-$2-$3");
            }
            return new Date(a);
        },
        
    dateFormat: function (oDate) {
        var formattedDate;
        if ((oDate === "0000-00-00") || (oDate === "    -  -  ") || (oDate === undefined)) {
          formattedDate = "";
        } else {
          var oFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "dd/MM/yyyy"
          });
          formattedDate = oFormat.format(oDate);
        }
        return formattedDate;
    },
    zeroFormat: function (oValue) {
      if (Number(oValue).toString() !== "0") {
        return Number(oValue).toString();
      } else {
        return "";
      }
    }
	};

});