$(function () {

    // Lets be professional, shall we?
    "use strict";

    // Some variables for later
    var dictionary, set_lang;

    // Object literal behaving as multi-dictionary
    dictionary = {
        "english": {
            "_log": "Log",
            "_edit":"Edit",
            "_save": "Save",
            "_delete": "Delete",
            "_new": "New",
            "_close": "Close",
            "_reflesh": "Reflesh",
            "_upload": "Upload",
            "_createdon": "Created On",
            "_modifiedon": "Modified On",
            "_createdby": "Created By",
            "_modifiedby": "Modified By",
            "_search": "Search",
            "_Listing": "Listing",
            
        },
    };

    // Function for swapping dictionaries
    set_lang = function (dictionary) {
        $("[data-translate]").text(function () {
            var key = $(this).data("translate");
            if (dictionary.hasOwnProperty(key)) {
                return dictionary[key];
            }
        });
    };

    // Swap languages when menu changes
    //$("#lang").on("change", function () {
    //    var language = $(this).val().toLowerCase();
    //    if (dictionary.hasOwnProperty(language)) {
    //        set_lang(dictionary[language]);
    //        $.cookie('language', language, { expires: 1000, path: '/' });
    //    }
    //});

    //if ($.cookie('language') != "") {
    //    $("#lang").val($.cookie('language'));
    //    set_lang(dictionary[$.cookie('language')]);
    //} 
});