cgJsClass.gallery.upload.functions.init =  function ($,gid){
    if( typeof cgRecaptchaCallbackUploadFormRendered == 'undefined' || !cgRecaptchaCallbackUploadFormRendered){
        // remove so empty not visible input not there and will be not validated
        $(".cg_recaptcha_not_a_robot_field").remove();
    }
}
cgJsClass.gallery.upload.functions.initForGallery =  function (gid){

    cgJsData[gid].options.pro.AllowUploadIMG = true;
    cgJsData[gid].options.pro.AllowUploadPDF = false;
    cgJsData[gid].options.pro.AllowUploadZIP = false;
    cgJsData[gid].options.pro.AllowUploadTXT = false;
    cgJsData[gid].options.pro.AllowUploadDOC = false;
    cgJsData[gid].options.pro.AllowUploadDOCX = false;
    cgJsData[gid].options.pro.AllowUploadXLS = false;
    cgJsData[gid].options.pro.AllowUploadXLSX = false;
    cgJsData[gid].options.pro.AllowUploadCSV = false;
    cgJsData[gid].options.pro.AllowUploadMP3 = false;
    cgJsData[gid].options.pro.AllowUploadM4A = false;
    cgJsData[gid].options.pro.AllowUploadOGG = false;
    cgJsData[gid].options.pro.AllowUploadWAV = false;
    cgJsData[gid].options.pro.AllowUploadMP4 = false;
    cgJsData[gid].options.pro.AllowUploadMOV = false;
    cgJsData[gid].options.pro.AllowUploadWEBM = false;
    cgJsData[gid].options.pro.AllowUploadPPT = false;
    cgJsData[gid].options.pro.AllowUploadPPTX = false;

    if(cgJsData[gid].forms.upload){
        for(var fieldId in cgJsData[gid].forms.upload){
            if(!cgJsData[gid].forms.upload.hasOwnProperty(fieldId)){
                break;
            }
            var Field_Type = cgJsData[gid].forms.upload[fieldId]['Field_Type'];

            if(Field_Type=='image-f' && cgJsData[gid].forms.upload[fieldId]['Field_Content']){

                var Field_Content = cgJsData[gid].forms.upload[fieldId]['Field_Content'];

                if(typeof Field_Content['file-type-img'] != 'undefined' && Field_Content['file-type-img']!='img'){
                    cgJsData[gid].options.pro.AllowUploadIMG = false;
                }

                if(typeof Field_Content['alternative-file-type-pdf'] != 'undefined' && Field_Content['alternative-file-type-pdf']=='pdf'){
                    cgJsData[gid].options.pro.AllowUploadPDF = true;
                }else if(typeof Field_Content['alternative-file-type-pdf'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadPDF = true;
                }

                if(typeof Field_Content['alternative-file-type-zip'] != 'undefined' && Field_Content['alternative-file-type-zip']=='zip'){
                    cgJsData[gid].options.pro.AllowUploadZIP = true;
                }else if(typeof Field_Content['alternative-file-type-zip'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadZIP = true;
                }

                if(typeof Field_Content['alternative-file-type-txt'] != 'undefined' && Field_Content['alternative-file-type-txt']=='txt'){
                    cgJsData[gid].options.pro.AllowUploadTXT = true;
                }else if(typeof Field_Content['alternative-file-type-txt'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadTXT = true;
                }

                if(typeof Field_Content['alternative-file-type-doc'] != 'undefined' && Field_Content['alternative-file-type-doc']=='doc'){
                    cgJsData[gid].options.pro.AllowUploadDOC = true;
                }else if(typeof Field_Content['alternative-file-type-doc'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadDOC = true;
                }

                if(typeof Field_Content['alternative-file-type-docx'] != 'undefined' && Field_Content['alternative-file-type-docx']=='docx'){
                    cgJsData[gid].options.pro.AllowUploadDOCX = true;
                }else if(typeof Field_Content['alternative-file-type-docx'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadDOCX = true;
                }

                if(typeof Field_Content['alternative-file-type-xls'] != 'undefined' && Field_Content['alternative-file-type-xls']=='xls'){
                    cgJsData[gid].options.pro.AllowUploadXLS = true;
                }else if(typeof Field_Content['alternative-file-type-xls'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadXLS = true;
                }

                if(typeof Field_Content['alternative-file-type-xlsx'] != 'undefined' && Field_Content['alternative-file-type-xlsx']=='xlsx'){
                    cgJsData[gid].options.pro.AllowUploadXLSX = true;
                }else if(typeof Field_Content['alternative-file-type-xlsx'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadXLSX = true;
                }

                if(typeof Field_Content['alternative-file-type-csv'] != 'undefined' && Field_Content['alternative-file-type-csv']=='csv'){
                    cgJsData[gid].options.pro.AllowUploadCSV = true;
                }else if(typeof Field_Content['alternative-file-type-csv'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadCSV = true;
                }

                if(typeof Field_Content['alternative-file-type-mp3'] != 'undefined' && Field_Content['alternative-file-type-mp3']=='mp3'){
                    cgJsData[gid].options.pro.AllowUploadMP3 = true;
                }else if(typeof Field_Content['alternative-file-type-mp3'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadMP3 = true;
                }

                if(typeof Field_Content['alternative-file-type-m4a'] != 'undefined' && Field_Content['alternative-file-type-m4a']=='m4a'){
                    cgJsData[gid].options.pro.AllowUploadM4A = true;
                }else if(typeof Field_Content['alternative-file-type-m4a'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadM4A = true;
                }

                if(typeof Field_Content['alternative-file-type-ogg'] != 'undefined' && Field_Content['alternative-file-type-ogg']=='ogg'){
                    cgJsData[gid].options.pro.AllowUploadOGG = true;
                }else if(typeof Field_Content['alternative-file-type-ogg'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadOGG = true;
                }

                if(typeof Field_Content['alternative-file-type-wav'] != 'undefined' && Field_Content['alternative-file-type-wav']=='wav'){
                    cgJsData[gid].options.pro.AllowUploadWAV = true;
                }else if(typeof Field_Content['alternative-file-type-wav'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadWAV = true;
                }

                if(typeof Field_Content['alternative-file-type-mp4'] != 'undefined' && Field_Content['alternative-file-type-mp4']=='mp4'){
                    cgJsData[gid].options.pro.AllowUploadMP4 = true;
                }else if(typeof Field_Content['alternative-file-type-mp4'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadMP4 = true;
                }

                if(typeof Field_Content['alternative-file-type-mov'] != 'undefined' && Field_Content['alternative-file-type-mov']=='mov'){
                    cgJsData[gid].options.pro.AllowUploadMOV = true;
                }else if(typeof Field_Content['alternative-file-type-mov'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadMOV = true;
                }

                if(typeof Field_Content['alternative-file-type-webm'] != 'undefined' && Field_Content['alternative-file-type-webm']=='webm'){
                    cgJsData[gid].options.pro.AllowUploadWEBM = true;
                }else if(typeof Field_Content['alternative-file-type-webm'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadWEBM = true;
                }

                if(typeof Field_Content['alternative-file-type-ppt'] != 'undefined' && Field_Content['alternative-file-type-ppt']=='ppt'){
                    cgJsData[gid].options.pro.AllowUploadPPT = true;
                }else if(typeof Field_Content['alternative-file-type-ppt'] == 'undefined' && cgJsData[gid].options.general.Version>=17){
                    // since version 17.0.3 no auto set for PRO version of new file types, will be set when creating gallery
                    //cgJsData[gid].options.pro.AllowUploadPPT = true;
                }

                if(typeof Field_Content['alternative-file-type-pptx'] != 'undefined' && Field_Content['alternative-file-type-pptx']=='pptx'){
                    cgJsData[gid].options.pro.AllowUploadPPTX = true;
                }else if(typeof Field_Content['alternative-file-type-pptx'] == 'undefined' && cgJsData[gid].options.general.Version>=17){
                    // since version 17.0.3 no auto set for PRO version of new file types, will be set when creating gallery
                    //cgJsData[gid].options.pro.AllowUploadPPTX = true;
                }

            }

        }
    }

    if(!cgJsClass.gallery.vars.isProVersion){
        cgJsData[gid].options.pro.AllowUploadIMG = true; // in normal version always true for sure
        cgJsData[gid].options.pro.AllowUploadPDF = false;
        cgJsData[gid].options.pro.AllowUploadZIP = false;
        //cgJsData[gid].options.pro.AllowUploadTXT = false;
        //cgJsData[gid].options.pro.AllowUploadDOC = false;
        cgJsData[gid].options.pro.AllowUploadDOCX = false;
        //cgJsData[gid].options.pro.AllowUploadXLS = false;
        cgJsData[gid].options.pro.AllowUploadXLSX = false;
        //cgJsData[gid].options.pro.AllowUploadCSV = false;
        cgJsData[gid].options.pro.AllowUploadMP3 = false;
        cgJsData[gid].options.pro.AllowUploadM4A = false;
        cgJsData[gid].options.pro.AllowUploadOGG = false;
        cgJsData[gid].options.pro.AllowUploadWAV = false;
        cgJsData[gid].options.pro.AllowUploadMP4 = false;
        cgJsData[gid].options.pro.AllowUploadMOV = false;
        cgJsData[gid].options.pro.AllowUploadWEBM = false;
        //cgJsData[gid].options.pro.AllowUploadPPT = false;
        cgJsData[gid].options.pro.AllowUploadPPTX = false;
    }

}
cgJsClass.gallery.upload.functions.initInputDate = function ($,inputSelector,valueToSet,cgCenterDivClasses,isFromBulkUploadNewImageAdded){// if inputSelector then must be from user gallery edit
        var inputSelectorToCheck = '.cg_input_date_class';
        if(inputSelector){
            inputSelectorToCheck=inputSelector;
            // has to be done, because a clone might be forwarded, and origin datepicker data in clone has to be removed
            $(inputSelectorToCheck).removeClass('hasDatepicker').removeData('datepicker').unbind();
            // has to be real random the id
            $(inputSelectorToCheck).attr('id',$(inputSelectorToCheck).attr('id')+(new Date).getTime()+Math.random().toString(16).slice(2));
        }
        $(inputSelectorToCheck).datepicker({
            beforeShow: function(input, inst) {

                var $uiDatepickerDiv = $('#ui-datepicker-div');

                $uiDatepickerDiv.addClass('cg_upload_form_container');

                if(cgCenterDivClasses){
                    $uiDatepickerDiv.addClass(cgCenterDivClasses);
                }else{
                    $uiDatepickerDiv.removeClass('cg_center_div_image_edit cg_center_white');
                }

                $uiDatepickerDiv.find('.ui-datepicker-next').attr('title','');

                var $cg_form_div_inputs_container = $(inst.input).parent();// has to be done so jump as minimum as possible, because when append jump in container
                $cg_form_div_inputs_container.addClass('cg_overflow_hidden');

                setTimeout(function (){// set timeout is required to overwrite jquery top
                    $uiDatepickerDiv.css('top',$(inst.input).parent().outerHeight()+'px');
                    $cg_form_div_inputs_container.removeClass('cg_overflow_hidden');// has to be done so jump as minimum as possible
                },10);

                $cg_form_div_inputs_container.append($uiDatepickerDiv); // when append jump in container

            },
            changeMonth: true,
            changeYear: true,
            monthNames: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            monthNamesShort: ["01","02","03","04","05","06","07","08","09","10","11","12"],
            yearRange: "-100:+100"
        });
        if(inputSelector && !isFromBulkUploadNewImageAdded){// then is for user gallery
            var cgDateFormat =  $(inputSelectorToCheck).attr('data-cg-date-format').toLowerCase().replace('yyyy','yy');
            $( inputSelectorToCheck ).datepicker("option", "dateFormat", cgDateFormat);
            $( inputSelectorToCheck ).val(valueToSet);// value has to be set again after format is set!
        }else{// then is for upload forms
            if(isFromBulkUploadNewImageAdded && inputSelectorToCheck){
                var cgDateFormat =  $(inputSelectorToCheck).closest('.cg_form_div').find('.cg_date_format').val().toLowerCase().replace('yyyy','yy');
                $( inputSelectorToCheck ).datepicker("option", "dateFormat", cgDateFormat);
             }else{
                $(inputSelectorToCheck).each(function () {
                    var cgDateFormat =  $(this).closest('.cg_form_div').find('.cg_date_format').val().toLowerCase().replace('yyyy','yy');
                    // have to be done in extra row here
                    $( this ).datepicker("option", "dateFormat", cgDateFormat);
                });
            }
        }
    };
cgJsClass.gallery.upload.functions.ondragover =  function (e){
    //    console.log(e);
     //   console.log('ondragover');
        // optionally
/*        if(cgJsClass.gallery.vars.isInternetExplorer){
            e.preventDefault();
            return;
        }*/
    };
cgJsClass.gallery.upload.functions.ondrop =  function (e){
        console.log(e);
        console.log('ondrop');
        // optionally
/*        if(cgJsClass.gallery.vars.isInternetExplorer){
            e.preventDefault();
            return;
        }*/
    };
cgJsClass.gallery.upload.functions.minimizeUploadForm =  function($mainCGdivUploadForm){

        cgJsClass.gallery.function.general.tools.replaceStateOnCloseOrMinimize();

        //$mainCGdivUploadForm.find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');
        $mainCGdivUploadForm.addClass('cg_upload_in_progress').removeClass('cg_disabled');

        // for better look. Otherwise loader appears from right with latency.
        // transition takes 200(0.2s) miliseconds!
        // looks with timeout of 50 best in the moment
        /*        setTimeout(function () {
                    $mainCGdivUploadForm.find('.cg-lds-dual-ring-div-gallery-hide').removeClass('cg_hide');
                },150);*/

        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');

        //   cgJsClass.gallery.views.fullscreen.goBackToFullscreen();

    }
cgJsClass.gallery.upload.functions.addCloseUploadFrameOnBodyClick =  function($){


    }
cgJsClass.gallery.upload.functions.close =  function(gid,isFromHashChange){

    if(location.href.indexOf('#!gallery') > -1 && cgJsClass.gallery.vars.fullwindow && isFromHashChange){
        // do nothing
    }else{
        cgJsClass.gallery.function.general.tools.replaceStateOnCloseOrMinimize();
    }

    cgJsClass.gallery.function.general.tools.backdropHide();

    if(!cgJsClass.gallery.vars.dom.body.hasClass('cg_upload_in_progress')){
        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');
        cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_modal_opened');

        var mainCGdivUploadForm = jQuery('#mainCGdivUploadForm'+gid);
        mainCGdivUploadForm.addClass('cg_hide').prependTo('#cgGalleryViewSortControl'+gid);

        cgJsClass.gallery.vars.openedUploadFormGalleryId = null;
        //   cgJsClass.gallery.views.fullscreen.goBackToFullscreen();
    }

}
cgJsClass.gallery.upload.functions.resizeAllForms =  function (){

        jQuery('.mainCGdivUploadFormAjax.mainCGdivUploadForm:not(.mainCGdivUploadFormOnly):visible').each(function () {
            var $element = jQuery(this);
            cgJsClass.gallery.upload.functions.resize($element);
            cgJsClass.gallery.upload.functions.resizeVertical($element);
        });

};
cgJsClass.gallery.upload.functions.resize =  function ($mainCGdivUploadForm){

    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
        return;
    }

    // Berechnung Abstand horizontal
    var windowWidth = jQuery(window).width();

    if(windowWidth <= 600){
        var widthUploadForm = windowWidth-50;
        $mainCGdivUploadForm.css({
            'left':-2+'px'
        });
    }else{
        var widthUploadForm = windowWidth/100*75;
        if(windowWidth <= 600){
            widthUploadForm = 600;
        }
        if(windowWidth > 1000){
            var widthUploadForm = windowWidth/100*50;
        }
        if(windowWidth > 1200){
            var widthUploadForm = windowWidth/100*40;
        }
        var left = (windowWidth-widthUploadForm)/2-30;

        if(cgJsClass.gallery.vars.isMobile && left < 1){
            left = -2;// so border is not visible on the left side
        }

        $mainCGdivUploadForm.css('left',left+'px');

    }


    $mainCGdivUploadForm.width(widthUploadForm);

};
cgJsClass.gallery.upload.functions.resizeVertical =  function ($mainCGdivUploadForm){

    if($mainCGdivUploadForm.hasClass('mainCGdivUploadFormOnly')){
        return;
    }

    // Berechnung Abstand vertical
    var windowHeight = jQuery(window).height();
    var mainCGdivUploadFormHeight = $mainCGdivUploadForm.addClass('cg_hidden').removeClass('cg_hide').height();
    if(mainCGdivUploadFormHeight < windowHeight){
        var distanceTop = (windowHeight-mainCGdivUploadFormHeight)/2-10;
        //$mainCGdivUploadForm.css('top',distanceTop+'px');
    }
    $mainCGdivUploadForm.removeClass('cg_hidden');

    $mainCGdivUploadForm.css('height','unset');
    $mainCGdivUploadForm.removeClass('cg_is_mobile_upload_form');

    if(cgJsClass.gallery.vars.isMobile){
        $mainCGdivUploadForm.css('height',screen.height+4);// +4 px because of -2px for top of border and bottom border also not visible, this why +4px
        $mainCGdivUploadForm.addClass('cg_is_mobile_upload_form');
    }else{
        $mainCGdivUploadForm.css('height','unset');
        $mainCGdivUploadForm.removeClass('cg_is_mobile_upload_form');
    }

};
cgJsClass.gallery.upload.functions.failFunction =  function ($,gid,uploadFormHeight,message) {

        cgJsClass.gallery.vars.dom.body.removeClass('cg_upload_in_progress');

        var $mainCGdivUploadForm = $('#mainCGdivUploadForm'+gid);

        $mainCGdivUploadForm.removeClass('cg_disabled').css('height','unset').find('.cg-lds-dual-ring-div-gallery-hide').addClass('cg_hide');

        var $mainCGdivUploadFormContainer = $('#mainCGdivUploadFormContainer'+gid);
        $mainCGdivUploadFormContainer.addClass('cg_hide');
        $mainCGdivUploadFormContainer.find('.cg_input_image_upload_id_in_gallery, .cg_input_text_class, .cg_textarea_class, .cg_input_url_class').val('');
        $mainCGdivUploadFormContainer.find('input[type="checkbox"]').prop('checked',false);
        $mainCGdivUploadFormContainer.find('option:selected').prop('selected',false);

        var $mainCGdivUploadFormResultFailed = $('#mainCGdivUploadFormResultFailed'+gid);

        if(message){
            $mainCGdivUploadFormResultFailed.html('<p>'+message+'</p>');
        }else{
            $mainCGdivUploadFormResultFailed.html('<p>In gallery image upload failed. Please contact administrator.</p>');
        }

        $mainCGdivUploadFormResultFailed.removeClass('cg_hide');

        cgJsClass.gallery.upload.functions.resizeVertical($mainCGdivUploadForm);

    };
cgJsClass.gallery.upload.functions.slowPercentageUpFunction =  function (gid) {
        if(cgJsClass.gallery.upload.vars.slowPercentageUpStart>=99){
            cgJsClass.gallery.upload.vars.slowPercentageUpStart = 99;
        }
        jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text(cgJsClass.gallery.upload.vars.slowPercentageUpStart +'%');
        if(cgJsClass.gallery.upload.vars.slowPercentageUpStart<99){
            cgJsClass.gallery.upload.vars.slowPercentageUpStart = cgJsClass.gallery.upload.vars.slowPercentageUpStart+1;
        }
    };
cgJsClass.gallery.upload.functions.preventDefault =  function(e,gid,$cg_form_div_image_step,submit){
        //console.trace();
        cgJsData[gid].vars.upload.cg_upload_form_e_prevent_default = 1;
        e.preventDefault();
        cgJsData[gid].vars.upload.validationResult = false;
        if($cg_form_div_image_step){// then must be pic validation error
            cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.push($cg_form_div_image_step.attr('data-cg-clone-index'));
            $cg_form_div_image_step.find('.cg_form_div_image_remove').removeClass('cg_hide');
            if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
                $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');// will be used for orientation when submit
                cgJsData[gid].vars.upload.all_files_length--;
            }
            $cg_form_div_image_step.find('.cg_input_image_upload_input').val('');
            delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];
        }
        if(submit){
            cgJsData[gid].vars.mainCGdivUploadForm.find('.cg_input_error:not(.cg_hide)').first().parent().get(0).scrollIntoView();
        }
    };
cgJsClass.gallery.upload.functions.previewOnload = function (fileReaderBase64,index,$mainCGdivUploadForm,$cg_form_div_image_step,gid,file,fileType) {

        var BulkUploadQuantity = cgJsData[gid].options.general.BulkUploadQuantity;
        var BulkUploadMinQuantity = cgJsData[gid].options.general.BulkUploadMinQuantity;

        // Wenn Null dann sozusagen unlimited
        if(BulkUploadQuantity==0){BulkUploadQuantity=1000;}
        if(BulkUploadMinQuantity==0){BulkUploadMinQuantity=1;}

        $cg_form_div_image_step.find('.cg_input_image_upload_label').addClass('cg_opacity_0');
        fileReaderBase64.onload = function () {

            var base64url = this.result;

            setTimeout(function () {
                // then fail!!!!
                if(
                    ( $cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_cloned') && cgJsData[gid].vars.upload.file_upload_failed_clonesIndexArray.indexOf($cg_form_div_image_step.attr('data-cg-clone-index'))>-1 )// bulk variant first check
                    ||
                    (!$cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_cloned') && cgJsData[gid].vars.upload.file_upload_failed )
                 )
                {

                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
                    $cg_form_div_image_step.find('.cg_input_image_upload_label').removeClass('cg_opacity_0');

                }else{

                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').removeClass('cg_hide');
                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').find('#cg_form_div_image_upload_preview_div_container' + index).removeClass('cg_form_div_skeleton_box');

                    if(!$cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
                        cgJsData[gid].vars.upload.all_files_length++;
                    }

                    $cg_form_div_image_step.find('.cg_form_div_image_upload').addClass('cg_form_div_image_upload_added');

                    if(fileType=='application/pdf'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_pdf');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/x-zip-compressed'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_zip');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='text/plain'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_txt');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/msword'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_doc');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/vnd.openxmlformats-officedocument.wordprocessingml.document'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_docx');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/vnd.ms-excel'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_xls');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_xlsx');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='text/csv'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_csv');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='audio/mpeg'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_mp3');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='audio/x-m4a'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_m4a');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='audio/ogg'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_ogg');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='audio/wav'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_wav');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='video/mp4'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_mp4');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='video/quicktime'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_mov');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='video/webm'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_webm');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/vnd.ms-powerpoint'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_ppt');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else if(fileType=='application/vnd.openxmlformats-officedocument.presentationml.presentation'){
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).addClass('cg_form_div_alternative_file_upload_preview_div_container_pptx');
                        $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).find('.cg_form_div_image_upload_preview_div_container_file_name').text(file.name);
                    }else{
                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).append(
                        jQuery('<div class="cg_form_div_image_upload_preview_img" />').css({
                            'background': 'url("' + base64url + '") no-repeat center center',
                            'display': 'none'
                        })
                    );
                    }

                    var $cg_input_image_upload_label = $cg_form_div_image_step.find('.cg_input_image_upload_label').clone();
                    $cg_input_image_upload_label.removeClass('cg_hide cg_input_image_upload_label').addClass('cg_input_image_upload_label_preview').text('');
                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview #cg_form_div_image_upload_preview_div_container' + index).prepend(
                        $cg_input_image_upload_label
                    );
                    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview .cg_form_div_image_upload_preview_img').fadeIn();

                    $cg_form_div_image_step.find('.cg_form_div_inputs_container').slideDown(function (){
                        $mainCGdivUploadForm.find('.cg_form_upload_submit_div').removeClass('cg_hide');
                        $cg_form_div_image_step.find('.cg_form_div_image_remove').removeClass('cg_hide');
                    });

                    // delete index before first
                    delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];
                    cgJsData[gid].vars.upload.filesIndex++;
                    cgJsData[gid].vars.upload.files[cgJsData[gid].vars.upload.filesIndex] = file;
                    $cg_form_div_image_step.attr('data-cg-files-index',cgJsData[gid].vars.upload.filesIndex);

                    if(!(cgJsData[gid].vars.upload.all_files_length<BulkUploadMinQuantity) && !(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity)){
                        $mainCGdivUploadForm.find('.cg_form_upload_submit_div .cg_input_error').addClass('cg_hide');
                    }

                    $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk_captcha').removeClass('cg_hide');

                    var $cg_input_date_class = $cg_form_div_image_step.find('.cg_input_date_class');
                    if($cg_input_date_class.length){
                        cgJsClass.gallery.upload.functions.initInputDate(jQuery,$cg_input_date_class,undefined,undefined,true);
                    }

                }
            }, 1000);
            // this.result.split('data:application/pdf;base64,')[1];
        };

    };
cgJsClass.gallery.upload.functions.cgImageRemove =  function ($,$cg_form_div_image_remove,$mainCGdivUploadForm,$cg_form_div_image_step,gid) {

        var BulkUploadQuantity = cgJsData[gid].options.general.BulkUploadQuantity;

        if(cgJsData[gid].vars.upload.all_files_length>BulkUploadQuantity){
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div .cg_input_error').addClass('cg_hide');
            $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk .cg_form_div').removeClass('cg_form_div_error');
        }

        if($cg_form_div_image_step.find('.cg_form_div_image_upload').hasClass('cg_form_div_image_upload_added')){
            $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_image_upload_added');
            cgJsData[gid].vars.upload.all_files_length--;
        }
        delete cgJsData[gid].vars.upload.files[$cg_form_div_image_step.attr('data-cg-files-index')];

        cgJsClass.gallery.upload.functions.removeStandard($cg_form_div_image_remove,$cg_form_div_image_step);

        if($cg_form_div_image_step.hasClass('cg_form_div_image_step_single_image_multiple')){
            $cg_form_div_image_step.remove();

/*            $cg_form_div_image_step.find('.cg_form_div_image_remove').addClass('cg_hide');
            $cg_form_div_image_step.addClass('cg_hide');*/
            if(cgJsData[gid].vars.upload.all_files_length==0){
                $mainCGdivUploadForm.find('.cg_form_upload_submit_div').addClass('cg_hide');
                $mainCGdivUploadForm.find('.cg_form_div_image_step_upload_bulk_captcha').addClass('cg_hide');
            }
        }else{
            $cg_form_div_image_step.find('.cg_form_div_image_remove').addClass('cg_hide');
            if(cgJsData[gid].vars.upload.all_files_length==0){
                $mainCGdivUploadForm.find('.cg_form_upload_submit_div').addClass('cg_hide');
            }
            $cg_form_div_image_step.find('.cg_form_div_inputs_container').slideUp(function (){

            });
        }
};
cgJsClass.gallery.upload.functions.removeStandard =  function ($cg_form_div_image_remove,$cg_form_div_image_step) {
    $cg_form_div_image_remove.addClass('cg_hide');
    $cg_form_div_image_step.find('.cg_input_image_upload_label').removeClass('cg_opacity_0');
    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview').addClass('cg_hide');
    $cg_form_div_image_step.find('.cg_input_error').addClass('cg_hide');
    $cg_form_div_image_step.find('.cg_form_div_image_upload').removeClass('cg_form_div_error');
    $cg_form_div_image_step.find('.cg_input_image_upload_input').val('');
    $cg_form_div_image_step.find('.cg_form_div_image_upload_preview_img').remove();
};
cgJsClass.gallery.upload.functions.setNewUploadedUserFilesAmountToAllGalleriesWithSameGidRealOnPage =  function ($,gid,gidReal) {
        cgJsClass.gallery.vars.$cgRealIds.each(function () {
            var oneOfGalleryIdsOnPage = $(this).val();
            var gidAsStringForSure = ''+oneOfGalleryIdsOnPage;
            if(gidAsStringForSure.indexOf(''+gidReal)==0 && gid!=gidAsStringForSure){
                if(cgJsData[oneOfGalleryIdsOnPage].vars.upload){
                    cgJsData[oneOfGalleryIdsOnPage].vars.upload.UploadedUserFilesAmount = cgJsData[gid].vars.upload.UploadedUserFilesAmount;
                }
            }
        });
    };
cgJsClass.gallery.upload.functions.getIsShowTotalAmountOfUserImagesMessage = function (gid) {

        var isShowTotalAmountOfUserImagesMessage = false;

        // here this condition is done with equal in another processing steps without equal
        if(cgJsData[gid].vars.upload.all_files_length>=BulkUploadQuantity){
            isShowBulkUploadMessage = true;
            if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
                isShowTotalAmountOfUserImagesMessage = true;
            }
        }
        if(cgJsData[gid].options.pro.RegUserUploadOnly>=1 && cgJsData[gid].options.pro.RegUserMaxUpload>=1){
            var filesCountUser = parseInt(cgJsData[gid].vars.upload.UploadedUserFilesAmount);
            // var filesCountUser = 3;
            if (filesCountUser+cgJsData[gid].vars.upload.all_files_length >= cgJsData[gid].options.pro.RegUserMaxUpload) {
                isShowTotalAmountOfUserImagesMessage = true;
            }
        }

        return isShowTotalAmountOfUserImagesMessage;
    };

function cg_progress(e){

    try{

        if(e.lengthComputable){

            var gid = cgJsClass.gallery.upload.vars.activeGalleryId;
            var max = e.total;
            var current = e.loaded;

            var percentage = (current * 100)/max;

            //     if(percentage<=80){
            //         var percentageToShow = percentage+10;
            //     if(percentage>90){
            //          percentage = 90;
            //       jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text(percentage+'%');
            //   }
            //  if(percentage>=100){
            //         var percentageToShow = percentage-10;
            //     cgJsClass.gallery.upload.activeGalleryId = 0;
            //     jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text('99%');

            //  }else{
            //percentage = Math.round(percentage * 100) / 100;
            if(percentage<=90){
                percentage = Math.floor(percentage);
                jQuery('#mainCGdivUploadProgress'+gid).removeClass('cg_hide').text(percentage+'%');
            }else{
                if(!cgJsClass.gallery.upload.vars.slowPercentageUpStartInitiated){
                    cgJsClass.gallery.upload.vars.slowPercentageUpStartInitiated = true;
                    cgJsClass.gallery.upload.vars.slowPercentageUpStart = 90;
                    cgJsClass.gallery.upload.vars.slowPercentageUpInterval = setInterval(function () {
                        cgJsClass.gallery.upload.functions.slowPercentageUpFunction(gid);
                    },3000);
                }
            }

            //   }

        }

    }catch(error){


    }

}