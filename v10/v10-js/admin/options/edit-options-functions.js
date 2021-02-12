cgJsClassAdmin.options = cgJsClassAdmin.options || {};
cgJsClassAdmin.options.vars = cgJsClassAdmin.options.vars || {};
cgJsClassAdmin.options.functions = cgJsClassAdmin.options.functions || {};

cgJsClassAdmin.options.vars = {
    $cgGoTopOptions: null,
    $cg_main_options_tab: null,
    $cg_main_options_content: null,
    $cg_view_select_objects: null,
    $wpadminbar: null,
    windowHeight: null,
    lastScrollTop: null,
    clickTime: null,
    currentCgShortcodeMultiplePicsActiveClass: 'cg_gallery'
};

cgJsClassAdmin.options.functions = {
    setVars: function($,$formLinkObject,$response){

        cgJsClassAdmin.options.vars.$cgGoTopOptions = $('#cgGoTopOptions');
        cgJsClassAdmin.options.vars.$cg_main_options_tab = $('#cg_main_options_tab');
        cgJsClassAdmin.options.vars.$cg_main_options = $('#cg_main_options');
        cgJsClassAdmin.options.vars.$cg_main_options_content = $('#cg_main_options_content');
        cgJsClassAdmin.options.vars.$cg_view_select_objects = cgJsClassAdmin.options.vars.$cg_main_options_tab.find('.cg_view_select');
        cgJsClassAdmin.options.vars.$wpadminbar = $('#wpadminbar');
        cgJsClassAdmin.options.vars.windowHeight = $(window).height();
        cgJsClassAdmin.options.vars.lastScrollTop = 0;
        cgJsClassAdmin.options.vars.clickTime = 0;

    },
    loadOptionsArea: function ($,$formLinkObject,$response) {

        setTimeout(function () {
            $('#ui-datepicker-div').hide();// needs to be done for some WordPress instances, dont know why
        },50);

        this.setVars($);

        cgJsClassAdmin.index.functions.setEditors($,$response.find('#cg_main_options_content .cg-wp-editor-template'));

        // show hash
      //  setTimeout(function () {// timeout because of 500 options load
            if(location.hash=='#cgTranslationOtherHashLink'){
                location.href = '#cgTranslationOtherHashLink';
                $('#cgTranslationOther').addClass('cg_mark_green');
            }else if(location.search.indexOf('cgTranslationOtherHashLink') >= 0){
                jQuery('html, body').animate({
                    scrollTop: jQuery('#cgTranslationOtherHashLink').offset().top - 70+'px'
                }, 0, function () {
                });
                $('#cgTranslationOther').addClass('cg_mark_green');
            }
        //},200);

        // Only numbers allowed --- END

        // $('#cgScrollSpyContainer').scrollspy({ target: '#navbar-example2' }); <<< without bootstrap.js integrated it breaks the functionallaty!

      //  setTimeout(function () {
            $("#cgOptionsLoader").addClass('cg_hide');
            //$("#cg_main_options").addClass('cg_fade_in_0_2');
            $("#cg_main_options").removeClass('cg_hidden');
            $("#cg_save_all_options").removeClass('cg_hidden');
       // },500);

        if($formLinkObject.attr('data-cg-go-to')){

            var $elementToGo = $('#'+$formLinkObject.attr('data-cg-go-to'));

            setTimeout(function () {
                $("html, body").animate({
                    scrollTop: $elementToGo.offset().top
                }, 0);
                $('#cgTranslationOther').addClass('cg_mark_green');
            },100);

        }

        // cg_datepicker_start init here!!!!!

        var dateValue = $( "#cg_datepicker_start_value_to_set" ).attr("value");

        $("#cg_datepicker_start").datepicker({
            beforeShow: function(input, inst) {
                $('#ui-datepicker-div').addClass('cg_admin_images_area_form');
                //$('#ui-datepicker-div').addClass($('#cg_fe_controls_style_user_upload_form_shortcode').val()); no style check in the moment
                $('#ui-datepicker-div.cg_upload_form_container .ui-datepicker-next').attr('title','');
            },
            changeMonth: true,
            changeYear: true,
            monthNames: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            monthNamesShort: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            yearRange: "-100:+100",
            setDate: dateValue,
            dateFormat: "yy-mm-dd"
            //   option: {dateFormat:"dd.mm.yy"}
        });

        /*        $( "#cg_datepicker_start" ).each(function () {

                    var cgDateFormat =  $(this).closest('.cg_image_title_container').find('.cg_date_format').val().toLowerCase().replace('yyyy','yy');
                    var value = $( this ).val();
                    // have to be done in extra row here
                    $( this ).datepicker("option", "dateFormat", cgDateFormat);
                    $( this ).val(value);// value has to be set again after format is set!

                });*/

        $( "#ui-datepicker-div" ).hide();

        // cg_datepicker_start init here!!!!! --- END

        // cg_datepicker init here!!!!!

        var dateValue = $( "#cg_datepicker_value_to_set" ).attr("value");

        $("#cg_datepicker").datepicker({
            beforeShow: function(input, inst) {
                $('#ui-datepicker-div').addClass('cg_admin_images_area_form');
                //$('#ui-datepicker-div').addClass($('#cg_fe_controls_style_user_upload_form_shortcode').val()); no style check in the moment
                $('#ui-datepicker-div.cg_upload_form_container .ui-datepicker-next').attr('title','');
            },
            changeMonth: true,
            changeYear: true,
            monthNames: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            monthNamesShort: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            yearRange: "-100:+100",
            setDate: dateValue,
            dateFormat: "yy-mm-dd"
            //   option: {dateFormat:"dd.mm.yy"}
        });

        /*        $( "#cg_datepicker" ).each(function () {

                    var cgDateFormat =  $(this).closest('.cg_image_title_container').find('.cg_date_format').val().toLowerCase().replace('yyyy','yy');
                    var value = $( this ).val();
                    // have to be done in extra row here
                    $( this ).datepicker("option", "dateFormat", cgDateFormat);
                    $( this ).val(value);// value has to be set again after format is set!

                });*/

        $( "#ui-datepicker-div" ).hide();


        // cg_datepicker init here!!!!! --- END


        //cgJsClassAdmin.options.functions.cg_shortcode_multiple_pics_checkboxes($);
        cgJsClassAdmin.options.functions.cg_shortcode_multiple_pics_checkboxes_uncheck_checked_0($);

        cgJsClassAdmin.options.functions.cg_ContestStart($);

        cgJsClassAdmin.options.functions.cg_ContestEnd($);

        cgJsClassAdmin.options.functions.cg_ContestEndInstant($);

        cgJsClassAdmin.options.functions.cg_AllowRating($);

        cgJsClassAdmin.options.functions.cg_FbLike($);

        cgJsClassAdmin.options.functions.cg_AllowComments($);

        cgJsClassAdmin.options.functions.cgCheckPreselect($);

        cgJsClassAdmin.options.functions.cg_SliderLookOnLoad($);

        cgJsClassAdmin.options.functions.cg_AllowGalleryScriptOnLoad($);

        cgJsClassAdmin.options.functions.cg_SliderFullWindowOnLoad($);

        cgJsClassAdmin.options.functions.cg_BlogLookFullWindowOnLoad($);

        cgJsClassAdmin.options.functions.cg_FullSizeImageOutGalleryOnLoad($);

        cgJsClassAdmin.options.functions.cg_OnlyGalleryViewOnLoad($);

        cgJsClassAdmin.options.functions.cg_VotesInTime($);

        cgJsClassAdmin.options.functions.cg_MaxResCheckOnLoad($);

        cgJsClassAdmin.options.functions.modifyUnmodifyImageNamePath($);

        // Check gallery

        if($("#ScaleSizesGalery").is( ":checked" )){

//$( "#ScaleWidthGalery" ).attr("disabled",true);

            if($("#SinglePicView").is( ":checked" )){$("#ScaleWidthGalery").prop("disabled",false);}
            else{}

        }
        else{
            $( "#ScaleSizesGalery1" ).attr("disabled",true);
            $( "#ScaleSizesGalery2" ).attr("disabled",true);
            $( "#ScaleSizesGalery1" ).css({ 'background': '#e0e0e0' });
            $( "#ScaleSizesGalery2" ).css({ 'background': '#e0e0e0' });

        }

        if($("#ScaleWidthGalery").is( ":checked" )){
//$( "#ScaleSizesGalery" ).attr("disabled",true);
            $( "#ScaleSizesGalery2" ).attr("disabled",true);
            $( "#ScaleSizesGalery2" ).css({ 'background': '#e0e0e0' });

        }

        if($("#ScaleWidthGalery").is( ":checked" )){

            if($("#SinglePicView").is( ":checked" )){
                $( "#ScaleSizesGalery1" ).attr("disabled",false);
                $( "#ScaleSizesGalery1" ).css({ 'background': '#ffffff' });
            }

            else{}

        }


        // Check gallery END

        // set inputs to disabled if unchecked
        $('.cg-allow-sort-option').each(function () {

            if($(this).hasClass('cg_unchecked')){
                $(this).closest('.cg_view').find('.cg-allow-sort-input[value="'+$(this).attr('data-cg-target')+'"]').prop('disabled',true);
            }

        });


        cgJsClassAdmin.options.functions.cg_ActivatePostMaxMB($);

        cgJsClassAdmin.options.functions.cg_ActivateBulkUpload($);

        cgJsClassAdmin.options.functions.cg_allowRESjpg($);

        cgJsClassAdmin.options.functions.cg_allowRESpng($);

        cgJsClassAdmin.options.functions.cg_allowRESgif($);

        cgJsClassAdmin.options.functions.cg_HeightLookOnLoad($);

        cgJsClassAdmin.options.functions.cg_ThumbLookOnLoad($);

        cgJsClassAdmin.options.functions.cg_RowLookOnLoad($);

       // cgJsClassAdmin.options.functions.checkInGalleryUpload($);

        cgJsClassAdmin.options.functions.cg_confirm_after_upload($);

        cgJsClassAdmin.options.functions.cg_forward_after_upload($);

        cgJsClassAdmin.options.functions.cg_inform_admin_after_upload($);

        cgJsClassAdmin.options.functions.cg_after_login($);

        cgJsClassAdmin.options.functions.cg_after_confirm_text($);


        cgJsClassAdmin.options.functions.cg_mail_confirm_email($);


        cgJsClassAdmin.options.functions.cg_image_activation_email($);

        cgJsClassAdmin.options.functions.cgRegUserTextShowCheck($);

        cgJsClassAdmin.options.functions.cgUploadRequiresCookieMessageCheck($);

        cgJsClassAdmin.options.functions.cgRegUserGalleryOnly($);

        cgJsClassAdmin.options.functions.cg_pro_version_wp_editor_check($);

        cgJsClassAdmin.options.functions.cg_user_reocgnising_method($);

        cgJsClassAdmin.options.functions.cg_set_wpnonce($);

        cgJsClassAdmin.options.functions.cg_HideRegFormAfterLogin($);

        cgJsClassAdmin.options.functions.cg_HideRegFormAfterLoginShowTextInstead($);

        // replace reset votes

        var reloadUrl = window.location.href;

        if (reloadUrl.indexOf("reset_votes") >= 0){
            reloadUrl = reloadUrl.replace(/reset_votes/gi,'reset_votes_done');
        }

        if (reloadUrl.indexOf("reset_users_votes") >= 0){
            reloadUrl = reloadUrl.replace(/reset_users_votes/gi,'reset_users_votes_done');
        }

        if (reloadUrl.indexOf("reset_votes2") >= 0){
            reloadUrl = reloadUrl.replace(/reset_votes2/gi,'reset_votes2_done');
        }

        if (reloadUrl.indexOf("reset_users_votes2") >= 0){
            reloadUrl = reloadUrl.replace(/reset_users_votes2/gi,'reset_users_votes2_done');
        }

        if (reloadUrl.indexOf("reset_admin_votes") >= 0){
            reloadUrl = reloadUrl.replace(/reset_admin_votes/gi,'reset_admin_votes_done');
        }

        if (reloadUrl.indexOf("reset_admin_votes2") >= 0){
            reloadUrl = reloadUrl.replace(/reset_admin_votes2/gi,'reset_admin_votes2_done');
        }

        history.replaceState(null,null,reloadUrl);

        // replace reset votes --- ENDE

        setTimeout(function () {
            // change iframe body css
            $('.cg-small-textarea-container iframe').contents().find('body').css({
                'margin':'10px',
                'width':'auto'
            });
        },1000);

        cgJsClassAdmin.options.functions.cgAllowSortCheckOnLoad($);


    },
    cg_shortcode_multiple_pics_checkboxes_uncheck_checked_0: function ($) {

        $("#cg_main_options_content .cg_shortcode_checkbox[checked='0']").each(function () {

            var $element = $(this);

            $element.removeAttr('checked');

            var $clone = $element.clone();
            $clone.attr('type','hidden').val('0');
            $clone.insertAfter($element);

        });

    },
/*    cg_shortcode_multiple_pics_checkboxes: function ($) {

        $("#cg_main_options_content .cg_short_code_multiple_pics_configuration_container .cg_shortcode_checkbox[type='checkbox']").each(function () {


        });

    },*/
    cg_VotesInTime: function ($) {

        if($("#VotesInTime").is( ":checked" )){
            $("#VotesInTimeQuantity").removeClass("cg_disabled");
            $("#cg_date_hours_vote_interval").removeClass("cg_disabled");
            $("#cg_date_mins_vote_interval").removeClass("cg_disabled");
            $("#VotesInTimeIntervalAlertMessage").removeClass("cg_disabled");
        }
        else{
            $("#VotesInTimeQuantity").addClass("cg_disabled");
            $("#cg_date_hours_vote_interval").addClass("cg_disabled");
            $("#cg_date_mins_vote_interval").addClass("cg_disabled");
            $("#VotesInTimeIntervalAlertMessage").addClass("cg_disabled");
        }

    },
    cg_ContestStart: function ($) {

        if($("#ContestStart").is( ":checked" )){

            $("#cg_datepicker_start").removeClass("cg_disabled");
            $("#cg_date_hours_contest_start").removeClass("cg_disabled");
            $("#cg_date_mins_contest_start").removeClass("cg_disabled");

        }
        else{

            $("#cg_datepicker_start").addClass("cg_disabled");
            $("#cg_date_hours_contest_start").addClass("cg_disabled");
            $("#cg_date_mins_contest_start").addClass("cg_disabled");

        }

    },
    cg_ContestEnd: function ($) {

        if($("#ContestEnd").is( ":checked" )){

            $("#cg_datepicker").removeClass("cg_disabled");
            $("#cg_date_hours_contest_end").removeClass("cg_disabled");
            $("#cg_date_mins_contest_end").removeClass("cg_disabled");
            $("#ContestEndInstant").prop("checked",false);

        }
        else{

            $("#cg_datepicker").addClass("cg_disabled");
            $("#cg_date_hours_contest_end").addClass("cg_disabled");
            $("#cg_date_mins_contest_end").addClass("cg_disabled");

        }

    },
    cg_ContestEndInstant: function ($) {

        if($("#ContestEndInstant").is( ":checked" )){

            $("#ContestEnd").prop("checked",false);
            $("#cg_datepicker").addClass("cg_disabled");
            $("#cg_date_hours_contest_end").addClass("cg_disabled");
            $("#cg_date_mins_contest_end").addClass("cg_disabled");
        }
        else{

        }

    },
    cg_AllowRating: function($){

        if($("#AllowRating").is( ":checked" ) || $("#AllowRating2").is( ":checked" )){

            $("#RatingOutGallery").removeClass("cg_disabled");
            $(".RatingPositionGallery").removeClass("cg_disabled");
            $("#HideUntilVote").removeClass("cg_disabled");
            $("#VotesPerUser").removeClass("cg_disabled");
            $("#VoteNotOwnImage").removeClass("cg_disabled");
            $("#ShowOnlyUsersVotes").removeClass("cg_disabled");
            $("#IpBlock").removeClass("cg_disabled");

        }
        else{

            $("#RatingOutGallery").addClass("cg_disabled");
            $(".RatingPositionGallery").addClass("cg_disabled");
            $("#HideUntilVote").addClass("cg_disabled");
            $("#VotesPerUser").addClass("cg_disabled");
            $("#VoteNotOwnImage").addClass("cg_disabled");
            $("#ShowOnlyUsersVotes").addClass("cg_disabled");
            $("#IpBlock").addClass("cg_disabled");

        }


    },
    cg_FbLike: function ($) {

        if($("#FbLike").is( ":checked" )){

            $("#FbLikeGallery").removeClass("cg_disabled");
            $("#FbLikeGalleryVote").removeClass("cg_disabled");
            $("#FbLikeGoToGalleryLink").removeClass("cg_disabled");
            $("#FbLikeNoShare").removeClass("cg_disabled");
            $("#FbLikeOnlyShare").removeClass("cg_disabled");

        }
        else{

            $("#FbLikeGallery").addClass("cg_disabled");
            $("#FbLikeGalleryVote").addClass("cg_disabled");
            $("#FbLikeGoToGalleryLink").addClass("cg_disabled");
            $("#FbLikeNoShare").addClass("cg_disabled");
            $("#FbLikeOnlyShare").addClass("cg_disabled");

        }

    },
    cg_FbLikeNoShare: function ($,$element) {

        if($("#FbLikeOnlyShare").is( ":checked" ) && $element.prop('checked')){

            $("#FbLikeOnlyShare").prop("checked",false);

        }

    },
    cg_FbLikeOnlyShare: function ($,$element) {

        if($("#FbLikeNoShare").is( ":checked" ) && $element.prop('checked')){

            $("#FbLikeNoShare").prop("checked",false);

        }

    },
    cg_AllowComments: function ($) {

        if($("#AllowComments").is( ":checked" )){

            $(".CommentPositionGallery").removeClass("cg_disabled");

        }
        else{

            $(".CommentPositionGallery").addClass("cg_disabled");

        }

    },
    cgCheckPreselect: function ($) {


        $('.RandomSort:not(.cg_shortcode_checkbox_clone)').each(function () {

            var $element = $(this);

            if($element.is( ":checked" )){
                $element.closest('.cg_view').find(".PreselectSort").addClass("cg_disabled");
                $element.closest('.cg_view').find(".cgPreselectSortMessage").removeClass("cg_hide");
            }
            else{
                $element.closest('.cg_view').find(".PreselectSort").removeClass("cg_disabled");
                $element.closest('.cg_view').find(".cgPreselectSortMessage").addClass("cg_hide");
            }

        });

    },
    cg_AllowGalleryScriptOnLoad: function ($) {

        $('#cg_main_options .AllowGalleryScript').each(function () {
            cgJsClassAdmin.options.functions.cg_AllowGalleryScript(false,$,$(this));
        });

    },
    cg_AllowGalleryScript: function (click,$,$element) {

        var $cg_view = $element.closest('.cg_view');

        if($cg_view.find(".AllowGalleryScript").is( ":checked" ) || $cg_view.find(".SliderFullWindow").is( ":checked" )  || $cg_view.find(".BlogLookFullWindow").is( ":checked" ) ){

            $cg_view.find(".OriginalSourceLinkInSlider").removeClass('cg_disabled');
            $cg_view.find(".ShowNickname").removeClass('cg_disabled');
            $cg_view.find(".ImageViewFullWindow").removeClass('cg_disabled');
            $cg_view.find(".ImageViewFullScreen").removeClass('cg_disabled');
            $cg_view.find(".SlideVertical").removeClass('cg_disabled');
            $cg_view.find(".ShowExif").removeClass('cg_disabled');
            $cg_view.find(".SlideHorizontal").removeClass('cg_disabled');
            $cg_view.find(".FullSizeSlideOutStart").removeClass('cg_disabled');
            $cg_view.find(".FullSizeImageOutGallery").prop('checked',false);
            $cg_view.find(".OnlyGalleryView").prop('checked',false);
            if(click && !$cg_view.find(".SliderFullWindow").is( ":checked" )){
                $cg_view.find(".SliderFullWindow").prop('checked',false);
            }
            if(click && !$cg_view.find(".BlogLookFullWindow").is( ":checked" )){
                $cg_view.find(".BlogLookFullWindow").prop('checked',false);
            }
            if($cg_view.find(".AllowGalleryScript").is( ":checked" )){
                $cg_view.find(".SliderFullWindow").prop('checked',false);
                $cg_view.find(".BlogLookFullWindow").prop('checked',false);
            }
            if($cg_view.find(".SliderFullWindow").is( ":checked" ) ){
                $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');
            }
            if($cg_view.find(".BlogLookFullWindow").is( ":checked" ) ){
                $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');
            }

        }else if(!$cg_view.find(".AllowGalleryScript").is( ":checked" ) && click){

            if(click){
                $cg_view.find(".AllowGalleryScript").prop('checked',true);
            }
        }
        else{

            $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');
            $cg_view.find(".OriginalSourceLinkInSlider").addClass('cg_disabled');
            $cg_view.find(".ShowNickname").addClass('cg_disabled');
            $cg_view.find(".ImageViewFullWindow").addClass('cg_disabled');
            $cg_view.find(".ImageViewFullScreen").addClass('cg_disabled');
            $cg_view.find(".ShowExif").addClass('cg_disabled');
            $cg_view.find(".SlideVertical").addClass('cg_disabled');
            $cg_view.find(".SlideHorizontal").addClass('cg_disabled');

            if(click){
                $cg_view.find(".AllowGalleryScript").prop('checked',true);
            }

        }
    },
    cg_SliderFullWindowOnLoad: function ($) {

        $('#cg_main_options .SliderFullWindow').each(function () {
            cgJsClassAdmin.options.functions.cg_SliderFullWindow(false,$,$(this));
        });

    },
    cg_SliderFullWindow: function (click,$,$element) {

        cgJsClassAdmin.options.functions.cg_AllowGalleryScript(false,$,$element);

        var $cg_view = $element.closest('.cg_view');

        if($cg_view.find(".SliderFullWindow").is( ":checked" )){

            $cg_view.find(".AllowGalleryScript").prop('checked',false);
            $cg_view.find(".BlogLookFullWindow").prop('checked',false);
            $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');

        }else{

            if(click){
                $cg_view.find(".AllowGalleryScript").prop('checked',false);
                $cg_view.find(".BlogLookFullWindow").prop('checked',false);
                $cg_view.find(".SliderFullWindow").prop('checked',true);
                $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');
            }

        }

    },
    cg_BlogLookFullWindowOnLoad: function ($) {

        $('#cg_main_options .BlogLookFullWindow').each(function () {
            cgJsClassAdmin.options.functions.cg_BlogLookFullWindow(false,$,$(this));
        });

    },
    cg_BlogLookFullWindow: function (click,$,$element) {

        cgJsClassAdmin.options.functions.cg_AllowGalleryScript(false,$,$element);

        var $cg_view = $element.closest('.cg_view');

        if($cg_view.find(".BlogLookFullWindow").is( ":checked" )){

            $cg_view.find(".AllowGalleryScript").prop('checked',false);
            $cg_view.find(".SliderFullWindow").prop('checked',false);
            $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');

        }else{

            if(click){
                $cg_view.find(".AllowGalleryScript").prop('checked',false);
                $cg_view.find(".SliderFullWindow").prop('checked',false);
                $cg_view.find(".BlogLookFullWindow").prop('checked',true);
                $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');
            }

        }

    },
    cg_FullSizeImageOutGalleryOnLoad: function ($) {

        $('#cg_main_options .FullSizeImageOutGallery').each(function () {
            cgJsClassAdmin.options.functions.cg_FullSizeImageOutGallery(false,$,$(this));
        });

    },
    cg_FullSizeImageOutGallery: function (click,$,$element) {

        var $cg_view = $element.closest('.cg_view');

        if($cg_view.find(".FullSizeImageOutGallery").is( ":checked" ) || $cg_view.find(".FullSizeImageOutGallery").get(0).getAttribute('checked') == '1'){

            $cg_view.find(".AllowGalleryScript").prop('checked',false);
            $cg_view.find(".OnlyGalleryView").prop('checked',false);
            $cg_view.find(".SliderFullWindow").prop('checked',false);
            $cg_view.find(".BlogLookFullWindow").prop('checked',false);

            $cg_view.find(".OriginalSourceLinkInSlider").addClass('cg_disabled');
            $cg_view.find(".ShowNickname").addClass('cg_disabled');
            $cg_view.find(".ImageViewFullWindow").addClass('cg_disabled');
            $cg_view.find(".ImageViewFullScreen").addClass('cg_disabled');
            $cg_view.find(".SlideVertical").addClass('cg_disabled');
            $cg_view.find(".ShowExif").addClass('cg_disabled');
            $cg_view.find(".SlideHorizontal").addClass('cg_disabled');
            $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');

            // have to be set extra by javascript otherwise visually not set
            $cg_view.find(".FullSizeImageOutGallery").prop('checked',true);

        }else{

            if(click){
                $cg_view.find(".FullSizeImageOutGallery").prop('checked',true);
            }

        }

    },
/*    cg_CheckFullSizeOnLoad: function ($) {

        $('#cg_main_options .FullSizeGallery').each(function () {
            cgJsClassAdmin.options.functions.cg_CheckFullSize($,$(this));
        });

    },
    cg_CheckFullSize: function ($,$element) {

        var $cg_view = $element.closest('.cg_view');

        if($cg_view.find(".FullSizeGallery").is( ":checked" )){
            $cg_view.find(".FullSize").removeClass("cg_disabled");
        }
        else{
            $cg_view.find(".FullSize").addClass("cg_disabled");
        }

    },*/
    cg_MaxResCheckOnLoad: function ($) {

        $('#cg_main_options .cg-allow-res-checkbox').each(function () {
            cgJsClassAdmin.options.functions.cg_MaxResCheck($,$(this));
        });

    },
    cg_MaxResCheck: function ($,$element) {

        if($element.prop('checked')){
            $element.closest('tr').find('.cg-allow-res-note').addClass('cg_hide');
        }else{
            $element.closest('tr').find('.cg-allow-res-note').removeClass('cg_hide');
        }

    },
    cg_OnlyGalleryViewOnLoad: function ($) {

        $('#cg_main_options .OnlyGalleryView').each(function () {
            cgJsClassAdmin.options.functions.cg_OnlyGalleryView(false,$,$(this));
        });

    },
    cg_OnlyGalleryView: function (click,$,$element) {

        var $cg_view = $element.closest('.cg_view');

        if($cg_view.find(".OnlyGalleryView").is( ":checked" ) ||  $cg_view.find(".OnlyGalleryView").get(0).getAttribute('checked') == '1'){

            $cg_view.find(".AllowGalleryScript").prop('checked',false);
            $cg_view.find(".FullSizeImageOutGallery").prop('checked',false);
            $cg_view.find(".SliderFullWindow").prop('checked',false);
            $cg_view.find(".BlogLookFullWindow").prop('checked',false);
            //$("#FullSizeSlideOutStart").addClass('cg_disabled');
            //    cg_FullSizeGallery(); // Beeinflusst FullSizeSlideOutStart

            $cg_view.find(".OriginalSourceLinkInSlider").addClass('cg_disabled');
            $cg_view.find(".ShowNickname").addClass('cg_disabled');
            $cg_view.find(".ImageViewFullWindow").addClass('cg_disabled');
            $cg_view.find(".ImageViewFullScreen").addClass('cg_disabled');
            $cg_view.find(".ShowExif").addClass('cg_disabled');
            $cg_view.find(".SlideVertical").addClass('cg_disabled');
            $cg_view.find(".SlideHorizontal").addClass('cg_disabled');
            $cg_view.find(".FullSizeSlideOutStart").addClass('cg_disabled');

            // have to be set extra by javascript otherwise visually not set
            $cg_view.find(".OnlyGalleryView").prop('checked',true);

        }else{
            if(click){
                $cg_view.find(".OnlyGalleryView").prop('checked',true);
            }
        }

    },
    cg_ActivatePostMaxMB: function ($) {

        if($("#ActivatePostMaxMB").is( ":checked" )){
            $("#PostMaxMB").removeClass("cg_disabled");
        }
        else{
            $("#PostMaxMB").addClass("cg_disabled");
        }

    },
    cg_ActivateBulkUpload: function ($) {


        if($("#ActivateBulkUpload").is( ":checked" )){

            $("#BulkUploadQuantity").removeClass("cg_disabled");
            $("#BulkUploadMinQuantity").removeClass("cg_disabled");

        }
        else{

            $("#BulkUploadQuantity").addClass("cg_disabled");
            $("#BulkUploadMinQuantity").addClass("cg_disabled");

        }

    },
    cg_allowRESjpg: function ($) {

        if($("#allowRESjpg").is( ":checked" )){

            $("#MaxResJPGwidth").removeClass("cg_disabled");
            $("#MaxResJPGheight").removeClass("cg_disabled");

        }
        else{

            $("#MaxResJPGwidth").addClass("cg_disabled");
            $("#MaxResJPGheight").addClass("cg_disabled");

        }

    },
    cg_allowRESpng: function ($) {

        if($("#allowRESpng").is( ":checked" )){

            $("#MaxResPNGwidth").removeClass("cg_disabled");
            $("#MaxResPNGheight").removeClass("cg_disabled");

        }
        else{

            $("#MaxResPNGwidth").addClass("cg_disabled");
            $("#MaxResPNGheight").addClass("cg_disabled");

        }

    },
    cg_allowRESgif: function ($) {

        if($("#allowRESgif").is( ":checked" )){

            $("#MaxResGIFwidth").removeClass("cg_disabled");
            $("#MaxResGIFheight").removeClass("cg_disabled");

        }
        else{

            $("#MaxResGIFwidth").addClass("cg_disabled");
            $("#MaxResGIFheight").addClass("cg_disabled");

        }

    },
    cg_HeightLookOnLoad: function ($) {

        $('.cg_options_sortable .HeightLook').each(function () {
            cgJsClassAdmin.options.functions.cg_HeightLook(false,$,$(this));
        });

    },
    cg_HeightLook: function (click,$,$element) {

        var $cg_options_sortable = $element.closest('.cg_options_sortable');

        if($cg_options_sortable.find(".HeightLook").is(':checked')){

            $cg_options_sortable.find(".HeightLookHeight").removeClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewSpaceWidth").removeClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewSpaceHeight").removeClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewBorderWidth").removeClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewBorderColor").removeClass("cg_disabled");

        }else if(!$cg_options_sortable.find(".HeightLook").is( ":checked" ) && click && (!$cg_options_sortable.find(".RowLook").is(':checked') && !$cg_options_sortable.find(".ThumbLook").is(':checked')
            && !$cg_options_sortable.find(".SliderLook").is(':checked') && !$cg_options_sortable.find(".BlogLook").is(':checked'))){

            $cg_options_sortable.find(".HeightLook").prop('checked',true);

        }else{

            $cg_options_sortable.find(".HeightLookHeight").addClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewSpaceWidth").addClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewSpaceHeight").addClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewBorderWidth").addClass("cg_disabled");
            $cg_options_sortable.find(".HeightViewBorderColor").addClass("cg_disabled");

        }

    },
    cg_ThumbLookOnLoad: function ($) {

        $('.cg_options_sortable .ThumbLook').each(function () {
            cgJsClassAdmin.options.functions.cg_ThumbLook(false,$,$(this));
        });

    },
    cg_ThumbLook: function (click,$,$element) {

        var $cg_options_sortable = $element.closest('.cg_options_sortable');

        if($cg_options_sortable.find(".ThumbLook").is(':checked')){

            $cg_options_sortable.find(".WidthThumb").removeClass("cg_disabled");
            $cg_options_sortable.find(".HeightThumb").removeClass("cg_disabled");
            $cg_options_sortable.find(".DistancePics").removeClass("cg_disabled");
            $cg_options_sortable.find(".DistancePicsV").removeClass("cg_disabled");
            $cg_options_sortable.find(".ThumbViewBorderWidth").removeClass("cg_disabled");
            $cg_options_sortable.find(".ThumbViewBorderColor").removeClass("cg_disabled");

        }else if(!$cg_options_sortable.find(".ThumbLook").is( ":checked" ) && click && (!$cg_options_sortable.find(".RowLook").is(':checked') && !$cg_options_sortable.find(".HeightLook").is(':checked')
            && !$cg_options_sortable.find(".SliderLook").is(':checked') && !$cg_options_sortable.find(".BlogLook").is(':checked'))){

            $cg_options_sortable.find(".ThumbLook").prop('checked',true);

        }
        else{

            $cg_options_sortable.find(".WidthThumb").addClass("cg_disabled");
            $cg_options_sortable.find(".HeightThumb").addClass("cg_disabled");
            $cg_options_sortable.find(".DistancePics").addClass("cg_disabled");
            $cg_options_sortable.find(".DistancePicsV").addClass("cg_disabled");
            $cg_options_sortable.find(".ThumbViewBorderWidth").addClass("cg_disabled");
            $cg_options_sortable.find(".ThumbViewBorderColor").addClass("cg_disabled");

        }

    },
    cg_RowLookOnLoad: function ($) {

        $('.cg_options_sortable .RowLook').each(function () {
            cgJsClassAdmin.options.functions.cg_RowLook(false,$,$(this));
        });

    },
    cg_RowLook: function (click,$,$element) {

        var $cg_options_sortable = $element.closest('.cg_options_sortable');

        if($cg_options_sortable.find(".RowLook").is(':checked')){

            $cg_options_sortable.find(".PicsInRow").removeClass("cg_disabled");
            $cg_options_sortable.find(".RowViewSpaceWidth").removeClass("cg_disabled");
            $cg_options_sortable.find(".RowViewSpaceHeight").removeClass("cg_disabled");
            $cg_options_sortable.find(".RowViewBorderWidth").removeClass("cg_disabled");
            $cg_options_sortable.find(".RowViewBorderColor").removeClass("cg_disabled");

        }else if(!$cg_options_sortable.find(".RowLook").is( ":checked" ) && click && (!$cg_options_sortable.find(".ThumbLook").is(':checked') && !$cg_options_sortable.find(".HeightLook").is(':checked')
            && !$cg_options_sortable.find(".SliderLook").is(':checked') && !$cg_options_sortable.find(".BlogLook").is(':checked'))
        ){

            $cg_options_sortable.find(".RowLook").prop('checked',true);

        }
        else{

            $cg_options_sortable.find(".PicsInRow").addClass("cg_disabled");
            $cg_options_sortable.find(".RowViewSpaceWidth").addClass("cg_disabled");
            $cg_options_sortable.find(".RowViewSpaceHeight").addClass("cg_disabled");
            $cg_options_sortable.find(".RowViewBorderWidth").addClass("cg_disabled");
            $cg_options_sortable.find(".RowViewBorderColor").addClass("cg_disabled");

        }

    },
    cg_SliderLookOnLoad: function ($) {

        $('#cg_main_options .SliderLook').each(function () {
            cgJsClassAdmin.options.functions.cg_SliderLook(false,$,$(this));
        });

    },
    cg_SliderLook: function (click,$,$element) {

        var $cg_options_sortable = $element.closest('.cg_options_sortable');

        if(!$cg_options_sortable.find(".SliderLook").is( ":checked" ) && click && (!$cg_options_sortable.find(".RowLook").is(':checked') && !$cg_options_sortable.find(".HeightLook").is(':checked')
            && !$cg_options_sortable.find(".ThumbLook").is(':checked') && !$cg_options_sortable.find(".BlogLook").is(':checked'))){

            $cg_options_sortable.find(".SliderLook").prop('checked',true);
            $cg_options_sortable.find(".SliderThumbNav").addClass("cg_disabled");

        }

        if($element.prop('checked')){
            $cg_options_sortable.find(".SliderThumbNav").removeClass("cg_disabled");
        }else{
            $cg_options_sortable.find(".SliderThumbNav").addClass("cg_disabled");
        }

    },
    cg_BlogLook: function (click,$,$element) {

        var $cg_options_sortable = $element.closest('.cg_options_sortable');

        if(!$cg_options_sortable.find(".BlogLook").is( ":checked" ) && click && (!$cg_options_sortable.find(".RowLook").is(':checked') && !$cg_options_sortable.find(".HeightLook").is(':checked')
            && !$cg_options_sortable.find(".ThumbLook").is(':checked') && !$cg_options_sortable.find(".SliderLook").is(':checked'))){

            $cg_options_sortable.find(".BlogLook").prop('checked',true);

        }

    },
/*    checkInGalleryUpload: function ($) {

        if($('#GalleryUpload').is(":checked")){

            $( "#GalleryUploadOnlyUser" ).removeClass("cg_disabled");
            $( "#wp-GalleryUploadTextBefore-wrap" ).removeClass("cg_disabled");
            $( "#wp-GalleryUploadTextAfter-wrap" ).removeClass("cg_disabled");
            $( "#wp-GalleryUploadConfirmationText-wrap" ).removeClass("cg_disabled");

        }
        else{

            $( "#GalleryUploadOnlyUser" ).addClass("cg_disabled");
            $( "#wp-GalleryUploadTextBefore-wrap" ).addClass("cg_disabled");
            $( "#wp-GalleryUploadTextAfter-wrap" ).addClass("cg_disabled");
            $( "#wp-GalleryUploadConfirmationText-wrap" ).addClass("cg_disabled");

        }

    },*/
    cg_confirm_after_upload: function ($) {

        if($('#cg_confirm_text').is(":checked")){

            $( "#forward_url" ).addClass('cg_disabled');
            $( "#wp-confirmation_text-wrap" ).removeClass('cg_disabled');
            $( "#forward" ).prop('checked',false);
            $( "#ShowFormAfterUpload" ).removeClass('cg_disabled');

        }
        else{

            $( "#forward_url" ).removeClass('cg_disabled');
            $( "#wp-confirmation_text-wrap" ).addClass('cg_disabled');
            $( "#forward" ).prop('checked',true);
            $( "#ShowFormAfterUpload" ).addClass('cg_disabled');

        }

    },
    cg_forward_after_upload: function ($) {

        if($('#forward').is(":checked")){

            $( "#forward_url" ).removeClass('cg_disabled');
            $( "#wp-confirmation_text-wrap" ).addClass('cg_disabled');
            $( "#cg_confirm_text" ).prop('checked',false);
            $( "#ShowFormAfterUpload" ).addClass('cg_disabled');

        }
        else{

            $( "#forward_url" ).addClass('cg_disabled');
            $( "#wp-confirmation_text-wrap" ).removeClass('cg_disabled');
            $( "#cg_confirm_text" ).prop('checked',true);
            $( "#ShowFormAfterUpload" ).removeClass('cg_disabled');


        }

    },
    cg_inform_admin_after_upload: function ($) {

        if($('#InformAdmin').is(":checked")){

            $( "#cgInformAdminFrom" ).removeClass('cg_disabled');
            $( "#cgInformAdminAdminMail" ).removeClass('cg_disabled');
            $( "#cgInformAdminReply" ).removeClass('cg_disabled');
            $( "#cgInformAdminCc" ).removeClass('cg_disabled');
            $( "#cgInformAdminBcc" ).removeClass('cg_disabled');
            $( "#cgInformAdminHeader" ).removeClass('cg_disabled');
            $( "#wp-InformAdminText-wrap" ).removeClass('cg_disabled');

        }
        else{

            $( "#cgInformAdminFrom" ).addClass('cg_disabled');
            $( "#cgInformAdminAdminMail" ).addClass('cg_disabled');
            $( "#cgInformAdminReply" ).addClass('cg_disabled');
            $( "#cgInformAdminCc" ).addClass('cg_disabled');
            $( "#cgInformAdminBcc" ).addClass('cg_disabled');
            $( "#cgInformAdminHeader" ).addClass('cg_disabled');
            $( "#wp-InformAdminText-wrap" ).addClass('cg_disabled');

        }

    },
    cg_after_login: function ($) {


        if($("#ForwardAfterLoginUrlCheck").is(":checked")){

            $( "#ForwardAfterLoginUrl" ).removeClass("cg_disabled");
            $( "#wp-ForwardAfterLoginText-wrap" ).addClass("cg_disabled");
            $( "#ForwardAfterLoginTextCheck" ).prop("checked",false);

        }

        else{

            $( "#ForwardAfterLoginUrl" ).addClass("cg_disabled");
            $( "#wp-ForwardAfterLoginText-wrap" ).removeClass("cg_disabled");
            $( "#ForwardAfterLoginTextCheck" ).prop("checked",true);

        }

    },
    cg_after_confirm_text: function ($) {

        if($("#ForwardAfterLoginTextCheck").is(":checked")){

            $( "#wp-ForwardAfterLoginText-wrap" ).removeClass("cg_disabled");
            $( "#ForwardAfterLoginUrl" ).addClass("cg_disabled");
            $( "#ForwardAfterLoginUrlCheck" ).prop("checked",false);

        }

        else{

            $( "#wp-ForwardAfterLoginText-wrap" ).addClass("cg_disabled");
            $( "#ForwardAfterLoginUrl" ).removeClass("cg_disabled");
            $( "#ForwardAfterLoginUrlCheck" ).prop("checked",true);

        }

    },
    cg_mail_confirm_email: function ($) {

        if($("#mConfirmSendConfirm").is(":checked")){

            $( "#mConfirmAdmin" ).removeClass("cg_disabled");
            $( "#mConfirmReply" ).removeClass("cg_disabled");
            $( "#mConfirmCC" ).removeClass("cg_disabled");
            $( "#mConfirmBCC" ).removeClass("cg_disabled");
            $( "#mConfirmHeader" ).removeClass("cg_disabled");
            $( "#mConfirmURL" ).removeClass("cg_disabled");
            $( "#wp-mConfirmContent-wrap" ).removeClass("cg_disabled");
            $( "#wp-mConfirmConfirmationText-wrap" ).removeClass("cg_disabled");


        }

        else{

            $( "#mConfirmAdmin" ).addClass("cg_disabled");
            $( "#mConfirmReply" ).addClass("cg_disabled");
            $( "#mConfirmCC" ).addClass("cg_disabled");
            $( "#mConfirmBCC" ).addClass("cg_disabled");
            $( "#mConfirmHeader" ).addClass("cg_disabled");
            $( "#mConfirmURL" ).addClass("cg_disabled");
            $( "#wp-mConfirmContent-wrap" ).addClass("cg_disabled");
            $( "#wp-mConfirmConfirmationText-wrap" ).addClass("cg_disabled");

        }

    },
    cg_image_activation_email: function ($) {

        if($("#InformUsers").is(":checked")){

            $( "#from_user_mail" ).removeClass("cg_disabled");
            $( "#reply_user_mail" ).removeClass("cg_disabled");
            $( "#cc_user_mail" ).removeClass("cg_disabled");
            $( "#bcc_user_mail" ).removeClass("cg_disabled");
            $( "#header_user_mail" ).removeClass("cg_disabled");
            $( "#url_user_mail" ).removeClass("cg_disabled");
            $( "#wp-cgEmailImageActivating-wrap" ).removeClass("cg_disabled");

        }

        else{

            $( "#from_user_mail" ).addClass("cg_disabled");
            $( "#reply_user_mail" ).addClass("cg_disabled");
            $( "#cc_user_mail" ).addClass("cg_disabled");
            $( "#bcc_user_mail" ).addClass("cg_disabled");
            $( "#header_user_mail" ).addClass("cg_disabled");
            $( "#url_user_mail" ).addClass("cg_disabled");
            $( "#wp-cgEmailImageActivating-wrap" ).addClass("cg_disabled");

        }

    },
    cgRegUserTextShowCheck: function ($) {

        if($('#CheckLoginUpload').is(":checked") ){

            $( "#wp-RegUserUploadOnlyText-wrap" ).removeClass("cg_disabled");

        }
        else{

            $( "#wp-RegUserUploadOnlyText-wrap" ).addClass("cg_disabled");

        }

    },
    cgUploadRequiresCookieMessageCheck: function ($) {

        if($('#CheckCookieUpload').is(":checked") ){

            $( "#UploadRequiresCookieMessage" ).removeClass("cg_disabled");

        }
        else{

            $( "#UploadRequiresCookieMessage" ).addClass("cg_disabled");

        }

    },
    cgRegUserGalleryOnly: function ($) {

        if($('#RegUserGalleryOnly').is(":checked")){

            $( "#wp-RegUserGalleryOnlyText-wrap" ).removeClass("cg_disabled");

        }
        else{

            $( "#wp-RegUserGalleryOnlyText-wrap" ).addClass("cg_disabled");

        }

    },
    cg_pro_version_wp_editor_check: function ($) {


        $('.cg-pro-false-container').find('.wp-switch-editor:first-child').click();
        $('.cg-pro-false-container').find('.wp-core-ui.wp-editor-wrap').addClass('cg_disabled');

    },
    cg_user_reocgnising_method: function ($) {

        if($('.CheckMethod:checked').val()=='cookie'){
            $('#CheckCookieAlertMessage').removeClass('cg_disabled');
        }else{
            $('#CheckCookieAlertMessage').addClass('cg_disabled');
        }

    },
    cg_set_wpnonce: function ($) {

        $('.cg-rating-reset').each(function () {

            $(this).attr('href',$(this).attr('href')+'&_wpnonce='+$('#_wpnonce').val());

        });

    },
    cg_HideRegFormAfterLogin: function ($) {

        if($('#HideRegFormAfterLogin').prop('checked')){
            $('#HideRegFormAfterLoginShowTextInstead').removeClass('cg_disabled');
            //   $('#wp-HideRegFormAfterLoginTextToShow-wrap').removeClass('cg_disabled');
        }else{
            $('#HideRegFormAfterLoginShowTextInstead').addClass('cg_disabled');
            $('#wp-HideRegFormAfterLoginTextToShow-wrap').addClass('cg_disabled');
        }

    },
    cg_HideRegFormAfterLoginShowTextInstead: function ($) {

        if($('#HideRegFormAfterLoginShowTextInstead').prop('checked') && $('#HideRegFormAfterLogin').prop('checked')){
            $('#wp-HideRegFormAfterLoginTextToShow-wrap').removeClass('cg_disabled');
        }else{
            $('#wp-HideRegFormAfterLoginTextToShow-wrap').addClass('cg_disabled');
        }

    },
    cgAllowSortCheckOnLoad: function ($) {

        $('.AllowSort').each(function () {

            if($(this).prop('checked')){
                $(this).closest('.cg_view').find('.cgAllowSortOptionsContainer .cg-allow-sort-option').removeClass('cg_disabled');
                $(this).closest('.cg_view').find('.cgAllowSortDependsOnMessage').addClass('cg_hide');
            }else{
                $(this).closest('.cg_view').find('.cgAllowSortOptionsContainer .cg-allow-sort-option').addClass('cg_disabled');
                $(this).closest('.cg_view').find('.cgAllowSortDependsOnMessage').addClass('cg_hide');
            }

        });

    },
    cgAllowSortCheck: function ($,$element) {

            if($element.prop('checked')){
                $element.closest('.cg_view').find('.cgAllowSortOptionsContainer .cg-allow-sort-option').removeClass('cg_disabled');
                $element.closest('.cg_view').find('.cgAllowSortDependsOnMessage').addClass('cg_hide');
            }else{
                $element.closest('.cg_view').find('.cgAllowSortOptionsContainer .cg-allow-sort-option').addClass('cg_disabled');
                $element.closest('.cg_view').find('.cgAllowSortDependsOnMessage').addClass('cg_hide');
            }

    },
    modifyUnmodifyImageNamePath: function ($,$element) {

        $element = ($element) ? $element : $('#CustomImageName');

        if($element.prop('checked')){
            $('#CustomImageNamePath').removeClass('cg_disabled');
        }else{
            $('#CustomImageNamePath').addClass('cg_disabled');
        }

    }
};
